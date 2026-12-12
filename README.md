# n8n Automation Workflow Library

A curated learning and portfolio repository containing **100 original, importable n8n starter workflows**. Each file is a small, credential-free example designed to demonstrate a practical automation pattern. They are intentionally inactive and use sample data only.

## Repository structure

- `workflows/` — 100 workflow JSON files grouped by use case.
- `SOURCES.md` — external n8n workflow repositories and discovery resources for further study.
- `workflow-index.json` — machine-readable catalogue of the included examples.

## Import a workflow

1. Open your n8n editor.
2. Choose **Workflow menu → Import from File**.
3. Select any `.json` file from `workflows/`.
4. Review the nodes and replace sample values with your own data.
5. Add credentials only when you connect a real service, then test before activation.

## Important notes

- These 100 starter workflows are newly authored examples for this repository; they are **not copied from third-party workflow collections**.
- They demonstrate workflow structure and data handling. They do not claim to be production-ready integrations or fully tested against every n8n release.
- No API keys, passwords, tokens, personal data, or credentials are included.
- Review each workflow and test it in a safe environment before enabling it.
- Third-party repositories are listed as learning/discovery references in [SOURCES.md](SOURCES.md). Their individual licenses and attribution requirements remain with their respective owners; do not assume that a collection-level license applies to every workflow inside it.

## Categories

AI & text processing · Lead generation & CRM · Email & support · Social media & content · Data extraction & cleaning · E-commerce & operations · Productivity & notifications · Webhooks & API patterns · Reporting & analytics · File & document handling

## n8n JSON format

n8n supports exporting and importing workflows as JSON files. See the [official import/export guide](https://docs.n8n.io/workflows/export-import/).

---
Created as a practical learning and portfolio resource.
