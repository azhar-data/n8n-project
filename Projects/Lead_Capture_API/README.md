# Lead Capture and Scoring API

Receives a lead through a webhook, validates it, scores it from 0 to 100 and returns the result as JSON. No credentials are needed.

**Flow:** Receive lead (Webhook) → Validate and score (Code) → Send response

## Run it
1. In n8n, choose **Import from File** and select [`workflow.json`](workflow.json).
2. Click the Webhook node, then **Listen for test event**, and copy the test URL.
3. Send a request (replace `TEST_URL`):

```bash
curl -X POST "TEST_URL" -H "Content-Type: application/json" \
  -d '{"name":"Ali","email":"ali@example.com","budget":5000,"message":"Need it urgent"}'
```

Expected response:

```json
{"success":true,"lead":{"name":"Ali","email":"ali@example.com","budget":5000,"score":100,"grade":"hot"}}
```

## Scoring rules
| Condition | Points |
|---|---|
| Valid name and email | 20 |
| Budget 3000 or more | 50 |
| Budget above 0 but below 3000 | 20 |
| Message says urgent, ASAP or this week | 30 |

Grades: **hot** 70+, **warm** 40 to 69, **cold** below 40. Missing name or invalid email returns status 400.

## Possible improvements
Save leads to Google Sheets, or send a Slack alert for hot leads.
