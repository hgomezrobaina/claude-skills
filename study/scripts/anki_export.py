#!/usr/bin/env python3
"""Genera review/anki.csv a partir de review/cards.md para importarlo en Anki.

Uso: anki_export.py <plan>/review/cards.md [--deck learn::tema] [--root ~/Desktop/project/learn]

Formato de cada tarjeta en cards.md:

    ### C001
    - Pregunta: ...
    - Respuesta: ...
    - Origen: units/01-x
    - Tags: a b

El CSV lleva encabezados de Anki (2.1.55+): separador tab, HTML, tipo Basic, mazo, columna de guid
y de tags. El guid es estable (learn::<mazo>::C001), así que reimportar actualiza en vez de duplicar.
"""
import argparse
import html
import re
import sys
from pathlib import Path

CARD = re.compile(r"^###\s+(C\d+)\s*$(.*?)(?=^###\s+C\d+\s*$|\Z)", re.MULTILINE | re.DOTALL)
FIELD = re.compile(r"^-\s*(Pregunta|Respuesta|Origen|Tags):\s*(.*?)(?=^-\s*(?:Pregunta|Respuesta|Origen|Tags):|\Z)",
                   re.MULTILINE | re.DOTALL)


def clean(text: str) -> str:
    text = text.strip()
    text = html.escape(text)
    text = text.replace("\t", " ").replace("\n", "<br>")
    return text


def default_deck(cards: Path, root: Path) -> str:
    plan = cards.resolve().parent.parent
    try:
        parts = plan.relative_to(root.resolve()).parts
    except ValueError:
        parts = (plan.name,)
    return "::".join(("learn",) + parts)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("cards")
    parser.add_argument("--deck")
    parser.add_argument("--root", default=str(Path.home() / "Desktop/project/learn"))
    args = parser.parse_args()

    cards_path = Path(args.cards).expanduser()
    source = re.sub(r"<!--.*?-->", "", cards_path.read_text(encoding="utf-8"), flags=re.DOTALL)
    deck = args.deck or default_deck(cards_path, Path(args.root).expanduser())

    rows, problems = [], []
    for match in CARD.finditer(source):
        card_id, body = match.group(1), match.group(2)
        fields = {name: value.strip() for name, value in FIELD.findall(body)}
        if not fields.get("Pregunta") or not fields.get("Respuesta"):
            problems.append(card_id)
            continue
        origin = fields.get("Origen", "")
        back = clean(fields["Respuesta"]) + (f"<br><small>{clean(origin)}</small>" if origin else "")
        tags = " ".join(t.replace(" ", "_") for t in fields.get("Tags", "").split())
        rows.append("\t".join([f"{deck}::{card_id}", clean(fields["Pregunta"]), back, tags]))

    header = [
        "#separator:tab",
        "#html:true",
        "#notetype:Basic",
        f"#deck:{deck}",
        "#columns:guid\tFront\tBack\tTags",
        "#guid column:1",
        "#tags column:4",
    ]
    out = cards_path.parent / "anki.csv"
    out.write_text("\n".join(header + rows) + "\n", encoding="utf-8")
    print(f"{len(rows)} tarjetas → {out} (mazo {deck})")
    if problems:
        print(f"sin pregunta o respuesta, omitidas: {', '.join(problems)}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
