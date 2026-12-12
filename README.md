# 🚀 n8n Automation Workflow Library

![Workflows](https://img.shields.io/badge/Workflows-182-6A5ACD?style=for-the-badge)
![Categories](https://img.shields.io/badge/Categories-10-008080?style=for-the-badge)
![n8n](https://img.shields.io/badge/n8n-Importable-FF69B4?style=for-the-badge)

**182 importable n8n workflows**: complete webhook projects, working examples, starter templates and a credited community collection.

[Projects](#-projects) • [Examples](#-featured-working-examples) • [Categories](#-categories) • [Community](#-community-workflows) • [Quick start](#-quick-start)

## 📊 At a glance

| Collection | Count | What you get | Credentials |
|---|---|---|---|
| Complete projects | 2 | Webhook in, processing, JSON response | Not needed |
| Working examples | 10 | Real logic on sample data | Not needed |
| Starter templates | 90 | Trigger and sample payload to build on | Not needed |
| Community workflows | 80 | Work by other authors (MIT) | Often needed |

## 🚀 Projects

| Project | What it does |
|---|---|
| [Lead Capture and Scoring API](Projects/Lead_Capture_API) | Webhook that validates and scores incoming leads |
| [Support Ticket Router](Projects/Support_Ticket_Router) | Webhook that assigns a team and priority to support messages |

## 🔀 How the projects work

```mermaid
flowchart LR
    A[HTTP POST request] --> B[Webhook]
    B --> C[Code: validate and process]
    C --> D[JSON response]
```

## 🔧 Tech stack

| Layer | Used |
|-------|------|
| Platform | n8n |
| Triggers | Webhook (projects), Manual Trigger (examples) |
| Processing | Code (JavaScript), Set, Respond to Webhook |
| Validation | Python |

## ⭐ Featured working examples

| # | Workflow | What it does |
|---|----------|--------------|
| 001 | [AI support ticket classifier](AI_ML/001-ai-support-ticket-classifier.json) | Sorts support tickets by category and priority using keyword rules |
| 013 | [Lead scoring payload](Lead_Generation/013-lead-scoring-payload.json) | Scores leads from 0 to 100 and labels them hot, warm or cold |
| 027 | [Support issue categorizer](Email_Automation/027-support-issue-categorizer.json) | Routes support issues to the right team |
| 034 | [Hashtag suggestion brief](Social_Media/034-hashtag-suggestion-brief.json) | Builds clean hashtags from topic keywords |
| 041 | [CSV row cleaner](Data_Extraction/041-csv-row-cleaner.json) | Cleans names and emails and removes duplicate rows |
| 052 | [Low stock alert payload](E_Commerce_Retail/052-low-stock-alert-payload.json) | Lists products that need restocking |
| 061 | [Daily task digest](Productivity/061-daily-task-digest.json) | Creates a daily digest of open tasks, highest priority first |
| 077 | [Incoming form normalizer](Webhooks_API/077-incoming-form-normalizer.json) | Validates and standardizes incoming form submissions |
| 081 | [KPI snapshot](Data_Analytics/081-kpi-snapshot.json) | Calculates conversion rate and average order value |
| 095 | [File naming standardizer](Files_Documents/095-file-naming-standardizer.json) | Converts messy file names into a consistent format |

Each one runs as **Manual Trigger → Sample data → Process data**. The classification and routing examples use keyword rules, not an AI model.

## 📂 Categories

| Category | Workflows |
|--------|-----------|
| [AI Agents and Text Processing](AI_ML) | 10 |
| [Lead Generation](Lead_Generation) | 10 |
| [Email and Support](Email_Automation) | 10 |
| [Social Media and Content](Social_Media) | 10 |
| [Data Extraction and Cleaning](Data_Extraction) | 10 |
| [E-commerce](E_Commerce_Retail) | 10 |
| [Productivity](Productivity) | 10 |
| [Webhooks and APIs](Webhooks_API) | 10 |
| [Analytics and Reporting](Data_Analytics) | 10 |
| [Files and Documents](Files_Documents) | 10 |

## 🌍 Community workflows

80 workflows by other authors, shared under the MIT License. They are not my own work and have not been tested here.

| Folder | Source | Workflows |
|---|---|---|
| [MaxLangsam](Community/MaxLangsam) | [MaxLangsam/My-AI-Agent-Collection](https://github.com/MaxLangsam/My-AI-Agent-Collection) | 5 |
| [apache2op](Community/apache2op) | [apache2op/n8n-agents](https://github.com/apache2op/n8n-agents) | 1 |
| [gustavoylc](Community/gustavoylc) | [gustavoylc/n8n-workflow-templates](https://github.com/gustavoylc/n8n-workflow-templates) | 6 |
| [inagasai](Community/inagasai) | [inagasai/n8n-ai-workflow-templates](https://github.com/inagasai/n8n-ai-workflow-templates) | 13 |
| [infranodus](Community/infranodus) | [infranodus/n8n-infranodus-workflow-templates](https://github.com/infranodus/n8n-infranodus-workflow-templates) | 17 |
| [jr-nunez-dev](Community/jr-nunez-dev) | [jr-nunez-dev/n8n-automation-workflows-aiAgents](https://github.com/jr-nunez-dev/n8n-automation-workflows-aiAgents) | 14 |
| [operantsolo-com](Community/operantsolo-com) | [operantsolo-com/n8n-free-workflow-templates](https://github.com/operantsolo-com/n8n-free-workflow-templates) | 13 |
| [stevenjoker09](Community/stevenjoker09) | [stevenjoker09/n8n-business-automation-workflows](https://github.com/stevenjoker09/n8n-business-automation-workflows) | 1 |
| [studiomeyer-io](Community/studiomeyer-io) | [studiomeyer-io/n8n-templates](https://github.com/studiomeyer-io/n8n-templates) | 9 |
| [thenguyenvn90](Community/thenguyenvn90) | [thenguyenvn90/n8n-workflows](https://github.com/thenguyenvn90/n8n-workflows) | 1 |

## ⚡ Quick start

1. In n8n, open the workflow menu and choose **Import from File**.
2. Select a `.json` file from a category folder or `Projects/`.
3. Click **Test workflow** and check the output of each node.
4. In the examples, replace **Sample data** with your own trigger or data source. For projects, follow the README in the project folder.

## 🗂 Project structure

```
Projects/             Complete webhook projects
<category>/           Examples and starter templates
Community/            Workflows by other authors, with licenses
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
