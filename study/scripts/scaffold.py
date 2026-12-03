#!/usr/bin/env python3
"""Crea las carpetas y archivos de un plan, una ruta o sus piezas a partir de las plantillas de assets/.

Uso:
  scaffold.py plan    <dir> --title "Árboles binarios de búsqueda" [--route <ruta>]
  scaffold.py route   <dir> --title "Machine learning" --plans 01-linear-algebra 02-probability ...
  scaffold.py units   <plan-dir> 01-concept-a 02-concept-b ...
  scaffold.py source  <plan-dir> <name> --title "Título de la fuente"
  scaffold.py feynman <plan-dir> --title "<tema>"
  scaffold.py exam    <plan-dir> --title "<tema>"

Nunca sobrescribe un archivo existente.
"""
import argparse
import datetime
import re
import sys
from pathlib import Path

ASSETS = Path(__file__).resolve().parent.parent / "assets"
TODAY = datetime.date.today().isoformat()


def render(template: str, values: dict) -> str:
    text = (ASSETS / template).read_text(encoding="utf-8")
    for key, value in values.items():
        text = text.replace("{{" + key + "}}", value)
    return text


def write(path: Path, content: str) -> None:
    if path.exists():
        print(f"existe, sin cambios: {path}")
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")
    print(f"creado: {path}")


def keep(path: Path) -> None:
    path.mkdir(parents=True, exist_ok=True)
    marker = path / ".gitkeep"
    if not any(p for p in path.iterdir() if p.name != ".gitkeep"):
        marker.touch()


def next_number(folder: Path, pattern: str) -> int:
    numbers = [int(m.group(1)) for p in folder.glob("*") if (m := re.match(pattern, p.name))]
    return max(numbers, default=0) + 1


def make_plan(directory: Path, title: str, route: str) -> None:
    values = {"title": title, "slug": directory.name, "date": TODAY, "route": route}
    write(directory / "PLAN.md", render("PLAN.md", values))
    write(directory / "glossary.md", render("glossary.md", values))
    write(directory / "diagnostic" / "diagnostic.md", render("diagnostic.md", values))
    write(directory / "sources" / "INDEX.md", render("sources-INDEX.md", values))
    write(directory / "map" / "map.md", render("map.md", values))
    write(directory / "map" / "map.mmd", "flowchart LR\n")
    write(directory / "mistakes" / "mistakes.md", render("mistakes.md", values))
    write(directory / "review" / "cards.md", render("review-cards.md", values))
    write(directory / "review" / "calendar.md", render("review-calendar.md", values))
    for empty in ("units", "feynman", "exams"):
        keep(directory / empty)


def cmd_plan(args) -> None:
    make_plan(Path(args.dir), args.title, args.route or "—")


def cmd_route(args) -> None:
    directory = Path(args.dir)
    nodes = "\n".join(f"  p{p.split('-', 1)[0]}[{p}]" for p in args.plans)
    rows = "\n".join(
        f"| {p} | | | | {'activo' if i == 0 else 'bloqueado'} | |" for i, p in enumerate(args.plans)
    )
    values = {
        "title": args.title,
        "slug": directory.name,
        "date": TODAY,
        "first_plan": args.plans[0],
        "mermaid_nodes": nodes,
        "plan_rows": rows,
    }
    write(directory / "ROUTE.md", render("ROUTE.md", values))
    for plan in args.plans:
        make_plan(directory / plan, plan, directory.name)
    keep(directory / "final" / "feynman")
    keep(directory / "final" / "exams")


def cmd_units(args) -> None:
    plan = Path(args.dir)
    for unit in args.units:
        values = {"title": unit, "date": TODAY}
        write(plan / "units" / unit / "explanation.md", render("unit-explanation.md", values))
        write(plan / "units" / unit / "dialogue.md", render("unit-dialogue.md", values))
    gitkeep = plan / "units" / ".gitkeep"
    if gitkeep.exists():
        gitkeep.unlink()


def cmd_source(args) -> None:
    sources = Path(args.dir) / "sources"
    number = next_number(sources, r"S(\d+)-")
    source_id = f"S{number:02d}"
    values = {"id": source_id, "title": args.title, "date": TODAY}
    write(sources / f"{source_id}-{args.name}" / "card.md", render("source-card.md", values))


def cmd_feynman(args) -> None:
    folder = Path(args.dir) / "feynman"
    version = f"v{next_number(folder, r'v(\d+)$')}"
    values = {"title": args.title, "version": version, "date": TODAY}
    write(folder / version / "explanation.md", render("feynman-explanation.md", values))
    write(folder / version / "gaps.md", render("feynman-gaps.md", values))
    gitkeep = folder / ".gitkeep"
    if gitkeep.exists():
        gitkeep.unlink()


def cmd_exam(args) -> None:
    folder = Path(args.dir) / "exams"
    number = f"{next_number(folder, r'(\d+)-'):02d}"
    values = {"title": args.title, "number": number, "date": TODAY}
    exam = folder / f"{number}-{TODAY}"
    write(exam / "questions.md", render("exam-questions.md", values))
    write(exam / "answers.md", render("exam-answers.md", values))
    write(exam / "grading.md", render("exam-grading.md", values))
    gitkeep = folder / ".gitkeep"
    if gitkeep.exists():
        gitkeep.unlink()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="command", required=True)

    p = sub.add_parser("plan")
    p.add_argument("dir")
    p.add_argument("--title", required=True)
    p.add_argument("--route")
    p.set_defaults(func=cmd_plan)

    p = sub.add_parser("route")
    p.add_argument("dir")
    p.add_argument("--title", required=True)
    p.add_argument("--plans", nargs="+", required=True)
    p.set_defaults(func=cmd_route)

    p = sub.add_parser("units")
    p.add_argument("dir")
    p.add_argument("units", nargs="+")
    p.set_defaults(func=cmd_units)

    p = sub.add_parser("source")
    p.add_argument("dir")
    p.add_argument("name")
    p.add_argument("--title", required=True)
    p.set_defaults(func=cmd_source)

    for name, func in (("feynman", cmd_feynman), ("exam", cmd_exam)):
        p = sub.add_parser(name)
        p.add_argument("dir")
        p.add_argument("--title", required=True)
        p.set_defaults(func=func)

    args = parser.parse_args()
    args.func(args)
    return 0


if __name__ == "__main__":
    sys.exit(main())
