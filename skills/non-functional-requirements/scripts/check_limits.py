"""Check agreed bounds against a measurement report."""
import argparse
import json
from decimal import Decimal, InvalidOperation
from pathlib import Path
import sys


def unique_fields(pairs):
    fields = dict(pairs)
    if len(fields) != len(pairs):
        raise ValueError("duplicate field")
    return fields


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"), parse_float=Decimal,
                      parse_int=Decimal, object_pairs_hook=unique_fields)


def number(value):
    if not isinstance(value, Decimal) or not value.is_finite():
        raise ValueError("expected a finite number")
    if value.copy_abs() > Decimal.from_float(sys.float_info.max):
        raise ValueError("number exceeds supported magnitude")
    return value


def compare(limits, report):
    if not isinstance(limits, dict) or not limits or not isinstance(report, dict):
        raise ValueError("expected two nonempty objects")
    if limits.keys() != report.keys():
        raise ValueError("measurement names must match exactly")
    failures = []
    for key, rule in limits.items():
        if not key.strip() or not isinstance(rule, dict) or len(rule) != 1:
            raise ValueError("provide one bound per named measurement")
        direction, limit = next(iter(rule.items()))
        if direction not in ("min", "max"):
            raise ValueError("use min or max")
        value = number(report[key])
        bound = number(limit)
        if (direction == "min" and value < bound) or (direction == "max" and value > bound):
            failures.append(f"{key!r} observed {value}, required {direction} {bound}")
    return failures


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("limits", type=Path)
    parser.add_argument("report", type=Path)
    args = parser.parse_args()
    try:
        failures = compare(read_json(args.limits), read_json(args.report))
    except (OSError, ValueError, RecursionError, InvalidOperation) as error:
        parser.error(f"invalid input — {error}")
    for message in failures:
        print(message, file=sys.stderr)
    return int(bool(failures))


if __name__ == "__main__":
    sys.exit(main())
