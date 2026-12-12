# Support Ticket Router

Receives a support message through a webhook, picks the right team and priority, and returns the result as JSON. It uses keyword rules, not an AI model. No credentials are needed.

**Flow:** Receive ticket (Webhook) → Route ticket (Code) → Send response

## Run it
1. In n8n, choose **Import from File** and select [`workflow.json`](workflow.json).
2. Click the Webhook node, then **Listen for test event**, and copy the test URL.
3. Send a request (replace `TEST_URL`):

```bash
curl -X POST "TEST_URL" -H "Content-Type: application/json" \
  -d '{"message":"Urgent: I need a refund"}'
```

Expected response:

```json
{"success":true,"team":"billing","priority":"high"}
```

## Routing rules
| Keywords | Team |
|---|---|
| refund, payment, invoice, charge | billing |
| error, bug, crash, login, password | technical |
| price, pricing, quote, demo | sales |
| anything else | general |

Messages containing urgent, ASAP or immediately get **high** priority.
