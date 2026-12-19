# n8n automation portfolio

**Azhar · [@azhar-data](https://github.com/azhar-data)**  
I build reporting and operations workflows for small businesses. Each featured project includes an importable n8n workflow and a way to test it with fictional data.

## Featured project · Meta Ads daily report

A store owner wants to see which campaigns drove purchases yesterday without exporting spreadsheets. This workflow reads campaign insights, calculates account totals and sends a daily HTML email. It never edits ads or budgets.

[**Explore the project**](Projects/Meta_Ads_Reporting) · [Try the offline demo](Projects/Meta_Ads_Reporting/demo.json) · [View the sample report](Projects/Meta_Ads_Reporting/sample-report.html)

| Sample campaign | Spend | Purchases | Purchase value | ROAS |
|:--|--:|--:|--:|--:|
| Prospecting | $60 | 3 | $180 | 3.00× |
| Returning visitors | $30 | 4 | $240 | 8.00× |
| New creative | $10 | 0 | $0 | 0.00× |
| **Account total** | **$100** | **7** | **$420** | **4.20×** |

*Illustrative USD data. The demo runs locally without a Meta account or an email service.*

## Project directory

| Project | Trigger | Output |
|---|---|---|
| [Meta Ads reporting](Projects/Meta_Ads_Reporting) | Manual demo or daily schedule | Campaign breakdown and email report |
| [Lead capture and scoring](Projects/Lead_Capture_API) | Webhook | Validated lead and score |
| [Support ticket routing](Projects/Support_Ticket_Router) | Webhook | Assigned team and priority |

## Workflow library

| Collection | Count | Description |
|---|---:|---|
| Project workflows | 4 | Three projects including two reporting workflows |
| Working examples | 10 | Demonstrations of workflow logic using sample data |
| Starter templates | 90 | Trigger and sample-payload foundations for building custom automations |
| Community workflows | 80 | Third-party workflows retained with source attribution |
| **Total** | **184** | **Workflow assets across the repository** |

> **Important:** The examples and starter templates are learning foundations, not a guarantee that every workflow is production-ready. Review, configure, and test each workflow before using it in a live environment.

## Featured working examples

A selection of examples from the category folders:

| ID | Workflow | Purpose |
|---:|---|---|
| 001 | [AI support ticket classifier](AI_ML/001-ai-support-ticket-classifier.json) | Categorizes support tickets and assigns priority using keyword rules |
| 013 | [Lead scoring payload](Lead_Generation/013-lead-scoring-payload.json) | Scores leads from 0–100 and labels them hot, warm, or cold |
| 027 | [Support issue categorizer](Email_Automation/027-support-issue-categorizer.json) | Categorizes support issues for team routing |
| 034 | [Hashtag suggestion brief](Social_Media/034-hashtag-suggestion-brief.json) | Generates a structured hashtag brief from topic keywords |
| 041 | [CSV row cleaner](Data_Extraction/041-csv-row-cleaner.json) | Normalizes names and email addresses and removes duplicate rows |
| 052 | [Low stock alert payload](E_Commerce_Retail/052-low-stock-alert-payload.json) | Identifies products that may need restocking |
| 061 | [Daily task digest](Productivity/061-daily-task-digest.json) | Summarizes open tasks by priority |
| 077 | [Incoming form normalizer](Webhooks_API/077-incoming-form-normalizer.json) | Validates and standardizes form submissions |
| 081 | [KPI snapshot](Data_Analytics/081-kpi-snapshot.json) | Calculates conversion rate and average order value |
| 095 | [File naming standardizer](Files_Documents/095-file-naming-standardizer.json) | Converts inconsistent file names into a standard format |

The featured examples use sample data and demonstrate workflow logic. The classification and routing examples listed above use keyword-based rules; they do not require or imply a trained AI model.

## Workflow categories

Explore the collection by use case:

| Category | Folder | Workflows |
|---|---|---:|
| AI agents and text processing | [AI_ML](AI_ML) | 10 |
| Lead generation | [Lead_Generation](Lead_Generation) | 10 |
| Email and support automation | [Email_Automation](Email_Automation) | 10 |
| Social media and content | [Social_Media](Social_Media) | 10 |
| Data extraction and cleaning | [Data_Extraction](Data_Extraction) | 10 |
| E-commerce and retail | [E_Commerce_Retail](E_Commerce_Retail) | 10 |
| Productivity | [Productivity](Productivity) | 10 |
| Webhooks and APIs | [Webhooks_API](Webhooks_API) | 10 |
| Data analytics and reporting | [Data_Analytics](Data_Analytics) | 10 |
| Files and documents | [Files_Documents](Files_Documents) | 10 |

## Community workflows and attribution

This repository also includes **80 workflows created by other authors**. They are grouped by source in the [Community](Community) directory.

These third-party workflows are **not original work by this repository's maintainer** and have not been independently tested as part of this collection. Please review each source repository's license, attribution requirements, dependencies, and usage terms before redistribution or commercial use.

| Source collection | Original repository | Included |
|---|---|---:|
| MaxLangsam | [My-AI-Agent-Collection](https://github.com/MaxLangsam/My-AI-Agent-Collection) | 5 |
| apache2op | [n8n-agents](https://github.com/apache2op/n8n-agents) | 1 |
| gustavoylc | [n8n-workflow-templates](https://github.com/gustavoylc/n8n-workflow-templates) | 6 |
| inagasai | [n8n-ai-workflow-templates](https://github.com/inagasai/n8n-ai-workflow-templates) | 13 |
| infranodus | [n8n-infranodus-workflow-templates](https://github.com/infranodus/n8n-infranodus-workflow-templates) | 17 |
| jr-nunez-dev | [n8n-automation-workflows-aiAgents](https://github.com/jr-nunez-dev/n8n-automation-workflows-aiAgents) | 14 |
| operantsolo-com | [n8n-free-workflow-templates](https://github.com/operantsolo-com/n8n-free-workflow-templates) | 13 |
| stevenjoker09 | [n8n-business-automation-workflows](https://github.com/stevenjoker09/n8n-business-automation-workflows) | 1 |
| studiomeyer-io | [n8n-templates](https://github.com/studiomeyer-io/n8n-templates) | 9 |
| thenguyenvn90 | [n8n-workflows](https://github.com/thenguyenvn90/n8n-workflows) | 1 |

## Tech stack and workflow building blocks

| Area | Technologies / nodes |
|---|---|
| Automation platform | n8n |
| Triggers | Webhook, Manual Trigger |
| Data processing | Code (JavaScript), Set |
| HTTP responses | Respond to Webhook |
| Workflow format | n8n JSON export |
| Validation utility | Python |

## Quick start

### 1. Requirements

- An n8n instance (local, self-hosted, or n8n Cloud).
- A workflow JSON file from this repository.
- Any credentials required by the workflow you choose.

### 2. Import a workflow

1. Clone or download this repository.
   ```bash
   git clone https://github.com/azhar-data/n8n-project.git
   cd n8n-project
   ```
2. Open your n8n workspace.
3. Open the workflow menu and select **Import from File**.
4. Choose a `.json` workflow from a category folder or the `Projects/` directory.
5. Review the nodes and connections, configure any required credentials, and select **Test workflow**.

### 3. Customize before use

- Replace sample payloads with your own test data.
- Configure credentials and environment-specific settings where required.
- Check trigger configuration, node connections, and error paths.
- Test with non-sensitive sample data before connecting real services.
- For complete projects, read the README inside the relevant project folder.

## Repository structure

```text
n8n-project/
├── LICENSE                 # MIT license for maintainer-created materials only
├── Projects/               # Reporting and webhook projects
├── AI_ML/                  # AI and text-processing workflows
├── Lead_Generation/        # Lead capture and scoring examples
├── Email_Automation/       # Email and support workflows
├── Social_Media/           # Social media and content workflows
├── Data_Extraction/        # Data extraction and cleaning
├── E_Commerce_Retail/      # E-commerce and retail workflows
├── Productivity/           # Productivity automations
├── Webhooks_API/           # Webhook and API examples
├── Data_Analytics/         # Analytics and reporting
├── Files_Documents/        # File and document workflows
├── Community/              # Attributed third-party workflows
├── scripts/
│   └── validate.py         # Repository validation script
├── workflow-index.json     # Workflow catalogue and levels
└── SOURCES.md              # External resources and references
```

## Validation

Run the repository validation script from the project root:

```bash
python scripts/validate.py
```

The script checks workflow JSON files, node links, and the workflow index.

## Security and responsible use

- Never commit API keys, access tokens, passwords, private URLs, or personal data.
- Use environment variables or n8n credentials for secrets.
- Review imported community workflows before enabling them.
- Test with fictional or sanitized data first.
- Apply least-privilege access when connecting external services.
- Check third-party licensing and attribution requirements before reuse.

## License

The original materials authored by the repository maintainer are released under the **MIT License**. See the [LICENSE](LICENSE) file for the license text and its scope.

**Third-party/community workflows are excluded from this MIT license.** They remain subject to their respective authors' licenses, copyright notices, attribution requirements, and terms. Check the original source before copying, modifying, redistributing, or using any community workflow commercially. The presence of a workflow in this repository does not grant additional rights to it.

## Contributing

Contributions that improve documentation, reliability, and learning value are welcome.

1. Fork the repository.
2. Create a focused feature branch.
3. Add or update the workflow and its documentation.
4. Validate JSON structure and node connections.
5. Submit a pull request describing the change, setup requirements, and test results.

For new workflows, include a clear name, purpose, trigger details, required credentials, sample input/output, and any important limitations. Do not include secrets or real personal data.

## Maintainer

Maintained by **[azhar-data](https://github.com/azhar-data)**.
