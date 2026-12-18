# Independent interactive web dashboard

All five populated Power BI report pages have a standalone browser version. The [portfolio website](https://bassam-murad.github.io/) is published via a separate GitHub Pages repository. This banking source repository remains private. Download and extract the complete repository ZIP, open index.html, select the banking project and launch the dashboard. No Power BI Service, external API or database is required. Current Chrome/Edge/Firefox versions support the gzip DecompressionStream used in the three new pages.

| Report page | Web source | Main visual components |
|---|---|---|
| Executive Summary | [HTML](../projects/interactive-banking.html) | Executive KPIs, financial trend, branch ticker, contribution, credit risk and liquidity |
| Financial Performance | [HTML](../projects/interactive-financial-performance.html) | Five KPIs, profit architecture, attribution and efficiency orbit |
| Loan Portfolio | [HTML](../projects/interactive-loan-portfolio.html) | Credit portfolio pulse, exposure/risk treemap, rule-based assistant and origination momentum |
| Deposit Intelligence Hub | [HTML](../projects/interactive-deposit-intelligence.html) | Five KPIs, geographic concentration map and growth-driver waterfall |
| Branch Performance | [HTML](../projects/interactive-branch-performance.html) | Five KPIs, branch ranking and DNA fingerprints |

Customer Analytics and Transaction Analysis contain no visuals in the original PBIX and remain disabled.

## Source data and definitions

- FactFinancialMonthly: 1,782 month/branch/segment records, Jan 2024–Sep 2026.
- Monthly snapshots: FactAccountMonthly (10,620), FactLoanMonthly (28,885), FactCustomerMonthly (3,564).
- Detailed Banking Data.xlsx: 400,000 customers used for segment/branch mapping; 300,000 loans aggregated into current stock/risk and historical origination groups; 900,000 transactions aggregated into month/branch/segment/channel/status groups.
- No individual customer names, IDs, loan IDs, account IDs or transaction IDs are included in the new HTML data layers. The synthetic raw Excel release assets are separate.
- Loan Portfolio stock and risk are current loan records, not historical month-end exposure. Issue-date originations include subsequently closed loans. 90+ days past due is an exposure-based delinquency proxy, not a regulatory NPL ratio.
- Deposit headline, geography and segment data use the financial monthly table. Deposit product mix and product movements use account monthly closing balances. Those fact totals are independent, so the movements need not match.
- Branch volume/value use completed physical-branch transactions; branch-channel share divides by completed transactions across all channels. Digital deposit channel activity means Mobile and Online.
- Source visual HTML/CSS/JS is adapted from exported DAX, with browser-side calculations and sandboxed iframes. Executive Summary includes independent chart reconstructions. Independent Excel-to-web aggregate reconciliation passed on 18 December 2026: 142,098 tested values matched at the stated tolerance. See [validation audit](validation-audit.md). Exact pixel and Power BI semantic model filter-context parity remain unverified.

## September 2026 source checks (all branches and segments)

| Metric | Value |
|---|---:|
| Net profit | $42.82M |
| Financial monthly deposits | $20.09B |
| Net interest income | $82.62M |
| Loan Portfolio current active exposure | $15.93B |
| Active loans | 286,412 |
| Monthly originated principal | $1.67B |
| Monthly originations count | 15,935 |
| Balance-weighted contractual rate | 7.50% |
| Deposit financial monthly change | +$218.08M |
| Deposit account-product monthly change | +$1.20B |
| Active branches | 18 |
| Physical-branch transaction volume | 2,700 |
| Physical-branch transaction value | $20.45M |

## Validation and deployment

All three new pages rendered in Chromium, including initial KPI cards, charts, province filtering, earlier reporting month and reset. Visual-specific controls were smoke-tested; further pointer/keyboard/mobile, navigation and original report reconciliation tests are recommended. Public static hosting cannot enforce secure RLS. The source data is synthetic, but review before public deployment. The separate public portfolio is live; no visibility change has been made to this banking repository. Desktop refresh and DAX runtime parity remain pending.
