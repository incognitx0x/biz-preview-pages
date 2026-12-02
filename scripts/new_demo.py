#!/usr/bin/env python3
"""Create a new JSON preset under demos/ for any prospect."""

import argparse
import json
import os
import re


def slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def create_preset(name: str, category: str, city: str, wa: str, phone: str, out_dir: str) -> str:
    base_path = os.path.join(out_dir, f"{category}.json")
    with open(base_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    data["name"] = name
    data["address"] = city
    data["badge"] = f"Trusted Local Service • {city}"
    data["wa"] = re.sub(r"\D", "", wa)
    data["phone"] = phone
    slug = slugify(name)
    target = os.path.join(out_dir, f"{slug}.json")
    with open(target, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)
    return slug


def main() -> None:
    p = argparse.ArgumentParser()
    p.add_argument("--name", required=True)
    p.add_argument("--category", choices=["clinic", "coaching", "gym", "agency"], default="clinic")
    p.add_argument("--city", required=True)
    p.add_argument("--wa", required=True)
    p.add_argument("--phone", default="")
    args = p.parse_args()
    demos_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "demos")
    slug = create_preset(args.name, args.category, args.city, args.wa, args.phone or args.wa, demos_dir)
    print(f"Created demos/{slug}.json -> ?demo={slug}")


if __name__ == "__main__":
    main()
