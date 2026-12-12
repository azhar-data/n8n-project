"""Validate every workflow file and the catalogue."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def check_workflow(path):
    """Return a list of problems found in one workflow file."""
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as error:
        return [f"invalid JSON: {error}"]
    names = {node["name"] for node in data.get("nodes", [])}
    problems = [] if names else ["no nodes"]
    for source, outputs in data.get("connections", {}).items():
        targets = [link["node"] for kind in outputs.values() for group in kind for link in (group or [])]
        for name in [source, *targets]:
            if name not in names:
                problems.append(f"broken link: {name}")
    return problems


def main():
    errors = []
    files = sorted(ROOT.glob("*/*.json"))
    for path in files:
        errors += [f"{path.name}: {p}" for p in check_workflow(path)]
    community = sorted(ROOT.glob("Community/*/*.json")) + sorted(ROOT.glob("Projects/*/*.json"))
    for path in community:
        errors += [f"{path.name}: {p}" for p in check_workflow(path)]
    index = json.loads((ROOT / "workflow-index.json").read_text(encoding="utf-8"))
    listed = {entry["path"] for entry in index}
    actual = {path.relative_to(ROOT).as_posix() for path in files}
    errors += [f"index mismatch: {p}" for p in sorted(listed ^ actual)]
    print("\n".join(errors) or f"OK: {len(files) + len(community)} workflows are valid")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
