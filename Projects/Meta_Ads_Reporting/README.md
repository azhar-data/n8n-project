# Meta Ads daily reporting

**For store owners and media buyers** · n8n · Meta Insights · SMTP

Which campaigns earned attributed sales yesterday, and which need a closer look? This project creates an HTML summary with one row per campaign and a review list for spend with zero or missing purchases. No campaign settings change.

## Try the demo in two minutes

1. Download [demo.json](demo.json) using the GitHub download button. Import the file into n8n and run it manually. No credentials or network calls are needed.
2. Open **Download report** and download the binary output. Open the HTML file in a browser. You can also download the [generated example](sample-report.html) directly.
3. Edit **Fictional campaign data** to try different numbers. Each input row contains a name, spend, impressions, clicks, purchase count and purchase value, in that order.

### Example output · fictional USD account

| Campaign | Spend | Clicks | CTR | Purchases | Value | ROAS |
|---|---:|---:|---:|---:|---:|---:|
| Prospecting | 60 | 120 | 2% | 3 | 180 | 3.00× |
| Returning visitors | 30 | 80 | 4% | 4 | 240 | 8.00× |
| New creative | 10 | 20 | 1% | 0 | 0 | 0.00× |
| **Total** | **100** | **220** | **2.2%** | **7** | **420** | **4.20×** |

The review list highlights New creative. Check attribution delay and tracking before acting on a single day of data.

## Set up the daily email

1. Import [daily.json](daily.json) separately. Leave it unpublished while testing.
2. In **Read Meta Insights**, select an [n8n Facebook Graph API credential](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.facebookgraphapi/) with reporting access to your ad account. Replace the Node placeholder with your account ID including the act_ prefix. Check the configured Graph API version against your app. Keep tokens in n8n credentials.
3. In **Email daily report**, select SMTP credentials. Replace both invalid example addresses with a verified sender and your own test inbox. Manual execution of this workflow sends a real email.
4. Set the workflow timezone to the ad account timezone. The default is 08:00 Asia/Karachi. Yesterday refers to the Meta account reporting day. Compare a test email with Ads Manager using the same dates and attribution settings.
5. Confirm the recipient, then publish on an always-on n8n instance. Configure failure notifications for credential expiry and API errors. Limit access to saved executions containing campaign data.

## How the numbers work

- CTR uses all clicks divided by impressions. CPC uses spend divided by all clicks. CPA uses spend divided by attributed purchases.
- ROAS divides attributed purchase value by spend. Account ratios use totals. Product costs, refunds and profit are outside this report.
- Only the exact purchase action type is counted to avoid adding overlapping event categories. Missing values stay unknown, including affected totals. A zero denominator displays a dash.
- One account and one page per run, up to 100 campaign rows. The workflow stops if Meta supplies a next page. Add cursor pagination before using larger accounts. Empty responses generate a no-data message.

## Verification

Run `node test.cjs` from this directory with Node.js 20 or newer. The test runs the JavaScript embedded in both workflows and checks the saved report. Regenerate the example with `node test.cjs --write`. These checks do not exercise the n8n runtime, Meta credentials or email delivery.
