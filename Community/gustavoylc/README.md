# Workflows by gustavoylc

Copied from [gustavoylc/n8n-workflow-templates](https://github.com/gustavoylc/n8n-workflow-templates) (commit `0114bb1`) under the MIT License; see [LICENSE](LICENSE). Credit belongs to the original author. Saved credentials and pinned data were removed. Not tested here.

| Workflow | Nodes used | Source |
|---|---|---|
| [backup-git](backup-git.json) | executeCommand, if, manualTrigger, noOp, set | [original](https://github.com/gustavoylc/n8n-workflow-templates/blob/0114bb1/create-backups-on-github/backup-with-git-commands/backup-git.json) |
| [backup](backup.json) | executeWorkflow, n8n, scheduleTrigger, splitInBatches | [original](https://github.com/gustavoylc/n8n-workflow-templates/blob/0114bb1/create-backups-on-github/backup-with-n8n-api/backup.json) |
| [process-backup](process-backup.json) | code, executeWorkflowTrigger, github, httpRequest, if, merge, noOp, set, switch | [original](https://github.com/gustavoylc/n8n-workflow-templates/blob/0114bb1/create-backups-on-github/backup-with-n8n-api/process-backup.json) |
| [humanized-telegram-bot](humanized-telegram-bot.json) | agent, code, editImage, httpRequest, if, lmChatGoogleGemini, openAi, redis, set, splitInBatches, switch, telegram, teleg | [original](https://github.com/gustavoylc/n8n-workflow-templates/blob/0114bb1/humanized-telegram-bot/humanized-telegram-bot.json) |
| [server-migration](server-migration.json) | code, filter, httpRequest, if, manualTrigger, n8n, noOp, set, splitInBatches, splitOut | [original](https://github.com/gustavoylc/n8n-workflow-templates/blob/0114bb1/server-migration/server-migration.json) |
| [Whatsap Evolution API V2.2.3](whatsap-evolution-api-v2-2-3.json) | agent, code, convertToFile, googleGemini, httpRequest, if, lmChatGoogleGemini, redis, set, splitInBatches, switch, toolC | [original](https://github.com/gustavoylc/n8n-workflow-templates/blob/0114bb1/whatsapp-human-handoff/whatsap-evolution-api-v2.2.3.json) |
