# n8n Automation Workflow Library

A learning and portfolio collection of **100 importable n8n workflows** in 10 categories: **10 working examples** with real processing logic and **90 starter templates** to build on. No credentials are needed.

## Featured working examples

| # | Workflow | What it does |
|---|----------|--------------|
| 001 | [AI support ticket classifier](workflows/ai-agents/001-ai-support-ticket-classifier.json) | Sorts support tickets by category and priority using keyword rules |
| 013 | [Lead scoring payload](workflows/lead-generation/013-lead-scoring-payload.json) | Scores leads from 0 to 100 and labels them hot, warm or cold |
| 027 | [Support issue categorizer](workflows/email-support/027-support-issue-categorizer.json) | Routes support issues to the right team |
| 034 | [Hashtag suggestion brief](workflows/social-content/034-hashtag-suggestion-brief.json) | Builds clean hashtags from topic keywords |
| 041 | [CSV row cleaner](workflows/data-extraction/041-csv-row-cleaner.json) | Cleans names and emails and removes duplicate rows |
| 052 | [Low stock alert payload](workflows/ecommerce/052-low-stock-alert-payload.json) | Lists products that need restocking |
| 061 | [Daily task digest](workflows/productivity/061-daily-task-digest.json) | Creates a daily digest of open tasks, highest priority first |
| 077 | [Incoming form normalizer](workflows/webhooks-api/077-incoming-form-normalizer.json) | Validates and standardizes incoming form submissions |
| 081 | [KPI snapshot](workflows/analytics-reporting/081-kpi-snapshot.json) | Calculates conversion rate and average order value |
| 095 | [File naming standardizer](workflows/files-documents/095-file-naming-standardizer.json) | Converts messy file names into a consistent format |

Each one runs as **Manual Trigger → Sample data → Process data**. The classification and routing examples use keyword rules, not an AI model.

## Categories

| Category | Workflows |
|--------|-----------|
| [AI Agents and Text Processing](workflows/ai-agents) | 10 |
| [Lead Generation](workflows/lead-generation) | 10 |
| [Email and Support](workflows/email-support) | 10 |
| [Social Media and Content](workflows/social-content) | 10 |
| [Data Extraction and Cleaning](workflows/data-extraction) | 10 |
| [E-commerce](workflows/ecommerce) | 10 |
| [Productivity](workflows/productivity) | 10 |
| [Webhooks and APIs](workflows/webhooks-api) | 10 |
| [Analytics and Reporting](workflows/analytics-reporting) | 10 |
| [Files and Documents](workflows/files-documents) | 10 |

## Quick start

1. In n8n, open the workflow menu and choose **Import from File**.
2. Select a `.json` file from `workflows/`.
3. Click **Test workflow** and check the output of each node.
4. Replace **Sample data** with your own trigger or data source.

## Project structure

```
workflows/            Workflow JSON files, grouped by category
scripts/validate.py   Checks JSON files, node links and the index
workflow-index.json   Catalogue with the level of each workflow
SOURCES.md            External resources for further study
```

## Validate

```bash
python scripts/validate.py
```

## Notes

- Starter templates contain a manual trigger and a sample payload only.
- Test every workflow with safe data before connecting real services.
- No API keys, passwords or personal data are included; sample values are fictional.

## Author

Maintained by [azhar-data](https://github.com/azhar-data).
