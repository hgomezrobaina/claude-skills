#!/usr/bin/env python3
"""Lista los repasos vencidos y próximos de todos los planes del repo learn.

Uso: due.py [~/Desktop/project/learn] [--days 7]

Lee la línea `Próximo repaso: YYYY-MM-DD` de cada review/calendar.md.
"""
import argparse
import datetime
import re
import sys
from pathlib import Path

PATTERN = re.compile(r"^Próximo repaso:\s*(\d{4}-\d{2}-\d{2})", re.MULTILINE)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("root", nargs="?", default=str(Path.home() / "Desktop/project/learn"))
    parser.add_argument("--days", type=int, default=7, help="ventana de próximos repasos")
    args = parser.parse_args()

    root = Path(args.root).expanduser()
    if not root.is_dir():
        print(f"no existe: {root}")
        return 1

    today = datetime.date.today()
    horizon = today + datetime.timedelta(days=args.days)
    due, upcoming = [], []
    for calendar in sorted(root.glob("**/review/calendar.md")):
        match = PATTERN.search(calendar.read_text(encoding="utf-8"))
        if not match:
            continue
        date = datetime.date.fromisoformat(match.group(1))
        plan = calendar.parent.parent.relative_to(root).as_posix()
        if date <= today:
            due.append((date, plan))
        elif date <= horizon:
            upcoming.append((date, plan))

    if due:
        print("VENCIDOS (repasar antes de seguir):")
        for date, plan in sorted(due):
            print(f"  {plan}  — desde {date} ({(today - date).days} días)")
    else:
        print("Sin repasos vencidos.")
    if upcoming:
        print(f"Próximos {args.days} días:")
        for date, plan in sorted(upcoming):
            print(f"  {plan}  — {date}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
