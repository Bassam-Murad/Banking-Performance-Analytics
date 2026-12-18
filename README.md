# Banking Performance Analytics

**Financial Intelligence · Performance Insights**

An end-to-end business intelligence case study for a fictional Canadian retail bank. The project transforms synthetic financial, lending, deposit, customer and transaction records into actionable executive and branch-level insights using Power BI, dimensional modeling, DAX and custom HTML/CSS/SVG visualizations.

[**Launch the live interactive dashboard**](https://bassam-murad.github.io/projects/interactive-banking.html) · [Watch the original Power BI demonstration](https://bassam-murad.github.io/projects/banking-performance-analytics.html#video) · [Explore the portfolio case study](https://bassam-murad.github.io/projects/banking-performance-analytics.html)

[![Actual Power BI Executive Summary — Banking Performance Analytics](Banking_GitHub_Assets/assets/screenshots/01-executive-summary.png)](https://bassam-murad.github.io/projects/interactive-banking.html)

*Actual Power BI report screenshot. Select the image to explore the corresponding live web dashboard.*

## Project at a glance

| Report pages | Fact tables | Dimension tables | Source data rows |
| :---: | :---: | :---: | ---: |
| 5 | 7 | 5 | 2,225,881 |

- **Geographic coverage:** 3 Canadian provinces, 11 cities and 18 branches.
- **Data scope:** synthetic banking records and monthly snapshots, January 2024–September 2026.
- **Technology:** Power BI Desktop, Excel, DAX, HTML, CSS, SVG and JavaScript; supplemental SQL/Python validation.
- **Model:** seven fact tables, five dimension tables and one dedicated measures table. Source-row count excludes duplicate reference sheets and model-only tables.

## Explore the five completed dashboard pages

The Power BI screenshots below are original captures, not generated mockups. Each page also has a standalone, responsive browser implementation that uses the original synthetic source aggregates. Users can select the reporting month, province, city, branch and customer segment and explore the charts and visual controls without a Power BI Service account.

| Dashboard | Live interactive version |
| --- | --- |
| Executive Summary | [Open dashboard](https://bassam-murad.github.io/projects/interactive-banking.html) |
| Financial Performance | [Open dashboard](https://bassam-murad.github.io/projects/interactive-financial-performance.html) |
| Loan Portfolio | [Open dashboard](https://bassam-murad.github.io/projects/interactive-loan-portfolio.html) |
| Deposit Intelligence Hub | [Open dashboard](https://bassam-murad.github.io/projects/interactive-deposit-intelligence.html) |
| Branch Performance | [Open dashboard](https://bassam-murad.github.io/projects/interactive-branch-performance.html) |

### 01 · Executive Summary

An executive view of profitability, deposits, outstanding loans, non-performing loan ratio, customers and annualized ROE. Explore monthly profit movements, provincial contribution, risk and liquidity to identify areas requiring attention.

[![Actual Power BI Executive Summary](Banking_GitHub_Assets/assets/screenshots/01-executive-summary.png)](https://bassam-murad.github.io/projects/interactive-banking.html)

[**Explore Executive Summary**](https://bassam-murad.github.io/projects/interactive-banking.html) · [View original screenshot](Banking_GitHub_Assets/assets/screenshots/01-executive-summary.png)

### 02 · Financial Performance

Follow revenue, net interest income, operating costs and net profit. The profit architecture, change attribution and efficiency visualizations explain what drives performance across reporting periods and locations.

[![Actual Power BI Financial Performance](Banking_GitHub_Assets/assets/screenshots/02-financial-performance.png)](https://bassam-murad.github.io/projects/interactive-financial-performance.html)

[**Explore Financial Performance**](https://bassam-murad.github.io/projects/interactive-financial-performance.html) · [View original screenshot](Banking_GitHub_Assets/assets/screenshots/02-financial-performance.png)

### 03 · Loan Portfolio

Analyze active credit exposure, loan composition, delinquency and origination trends. Explore the exposure and risk landscape and use the rule-based Loan Intelligence Assistant for targeted portfolio questions.

[![Actual Power BI Loan Portfolio](Banking_GitHub_Assets/assets/screenshots/03-loan-portfolio.png)](https://bassam-murad.github.io/projects/interactive-loan-portfolio.html)

[**Explore Loan Portfolio**](https://bassam-murad.github.io/projects/interactive-loan-portfolio.html) · [View original screenshot](Banking_GitHub_Assets/assets/screenshots/03-loan-portfolio.png)

### 04 · Deposit Intelligence Hub

Explore deposit balances, growth, product mix and concentration by province, city, branch and segment. The waterfall chart identifies the major contributors to changes in deposits.

[![Actual Power BI Deposit Intelligence Hub](Banking_GitHub_Assets/assets/screenshots/04-deposit-intelligence-hub.png)](https://bassam-murad.github.io/projects/interactive-deposit-intelligence.html)

[**Explore Deposit Intelligence Hub**](https://bassam-murad.github.io/projects/interactive-deposit-intelligence.html) · [View original screenshot](Banking_GitHub_Assets/assets/screenshots/04-deposit-intelligence-hub.png)

### 05 · Branch Performance

Compare active branches by completed physical-branch transaction volume, value and channel share. Interactive rankings and Branch Performance DNA reveal changes, operational momentum and consistency.

[![Actual Power BI Branch Performance](Banking_GitHub_Assets/assets/screenshots/05-branch-performance.png)](https://bassam-murad.github.io/projects/interactive-branch-performance.html)

[**Explore Branch Performance**](https://bassam-murad.github.io/projects/interactive-branch-performance.html) · [View original screenshot](Banking_GitHub_Assets/assets/screenshots/05-branch-performance.png)

## Original Power BI video demonstration

Watch the edited recording of the five completed report pages in action, with filters, drill-downs, tooltips and custom visual interactions.

[![Watch the actual Power BI report demonstration](Banking_GitHub_Assets/assets/screenshots/02-financial-performance.png)](https://bassam-murad.github.io/projects/banking-performance-analytics.html#video)

[**Play the original video in the browser**](https://bassam-murad.github.io/projects/banking-performance-analytics.html#video) · [Download MP4](https://github.com/Bassam-Murad/Banking-Performance-Analytics/raw/refs/heads/main/demo/Banking_Performance_Analytics.mp4)

The recording is approximately 2 minutes 44 seconds and presents the original report, rather than a simulated interface.

## Analytical findings

Example checkpoints for September 2026, across all branches and segments:

| KPI | Value |
| --- | ---: |
| Net profit | $42.82M |
| Revenue | $126.06M |
| Net interest income | $82.62M |
| Financial monthly deposits | $20.09B |
| Financial monthly outstanding loans | $16.07B |
| Monthly customer snapshot | 400,000 |
| Completed physical-branch transactions | 2,700 |
| Completed physical-branch transaction value | $20.45M |

These are synthetic case-study figures independently reconciled against the Excel sources. Detailed active-loan exposure and monthly balance metrics have different definitions; see the [data dictionary](documentation/data-dictionary.md) for calculation context.

## Data architecture

The project combines detailed account, loan and transaction facts with monthly financial, customer, account and loan snapshots. Shared dimensions support analysis across the hierarchy **Country → Province → City → Branch** and across products, customers, segments and time.

| Fact tables | Dimension tables |
| --- | --- |
| FactFinancialMonthly | DimDate |
| FactAccountMonthly | DimBranch |
| FactLoanMonthly | DimProduct |
| FactCustomerMonthly | DimCustomer |
| FactAccount | DimSegment |
| FactLoan | |
| FactTransaction | |

The dedicated `All Measures` table organizes DAX calculations and custom visuals separately.

[![Actual Power BI data model](Banking_GitHub_Assets/assets/screenshots/06-data-modeling.png)](Banking_GitHub_Assets/assets/screenshots/06-data-modeling.png)

[Data model documentation](documentation/data-model.md) · [Data dictionary](documentation/data-dictionary.md)

## Engineering and technical showcase

[![Actual Power BI DAX measures organization](Banking_GitHub_Assets/assets/screenshots/07-dax-measures-organization.png)](Banking_GitHub_Assets/assets/screenshots/07-dax-measures-organization.png)

Seven original DAX expressions demonstrate filter-aware calculations, HTML/CSS glass components, custom SVG charts, JavaScript interactions, dynamic tooltips, geographic drill-down and ranking. The source expressions are available in the repository.

| Component | Source |
| --- | --- |
| Branch Profit News Ticker | [DAX](dax/executive-summary/branch-profit-news-ticker.dax) |
| Financial Performance KPIs | [DAX](dax/financial-performance/financial-performance-kpis.dax) |
| Financial Profit Change Attribution | [DAX](dax/financial-performance/profit-change-attribution.dax) |
| Loan Intelligence Assistant | [DAX](dax/loan-portfolio/loan-intelligence-assistant.dax) |
| Deposit Growth Drivers | [DAX](dax/deposit-intelligence/deposit-growth-drivers.dax) |
| Branch Performance Intelligence | [DAX](dax/branch-performance/branch-performance-intelligence.dax) |
| Branch Performance DNA | [DAX](dax/branch-performance/branch-performance-dna.dax) |

[Technical implementation notes](dax/README.md) · [Technical Lab](https://bassam-murad.github.io/technical-lab.html)

### Independent SQL validation

Four read-only SQLite analytical queries reproduce financial KPIs, provincial deposits, customer counts and active-loan snapshot risk from synthetic source workbooks. A Python runner makes the SQL checks reproducible locally. This is a supplemental validation showcase, not the original Power BI ETL.

[SQL examples, runner and verified outputs](sql/README.md)

## Validation and release files

Source reconciliation covered **142,098 aggregate-value comparisons** across five web dashboard pages, with **zero mismatches** at the documented tolerance. All four original release files match their recorded SHA-256 fingerprints and passed ZIP integrity checks. See the [validation audit](documentation/validation-audit.md).

The original Power BI report uses Excel files on the author's desktop. After downloading, users must configure the source paths to their own local copies. Actual Power BI Desktop refresh and DAX runtime parity were deferred, so this is not represented as a completed Desktop refresh test.

[Release v1.0.0 — original project files](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/tag/v1.0.0)

| File | Size |
| --- | ---: |
| [Banking.Performance.Analysis.pbix](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/download/v1.0.0/Banking.Performance.Analysis.pbix) | 75.67 MiB |
| [Bank.Financial.Monthly.xlsx](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/download/v1.0.0/Bank.Financial.Monthly.xlsx) | 272 KiB |
| [Banking.Data.xlsx](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/download/v1.0.0/Banking.Data.xlsx) | 139.92 MiB |
| [Monthly.Snapshots.-.2024.to.2026.xlsx](https://github.com/Bassam-Murad/Banking-Performance-Analytics/releases/download/v1.0.0/Monthly.Snapshots.-.2024.to.2026.xlsx) | 1.71 MiB |

**Access:** The live web dashboard is public; the banking repository and original release assets are private pending owner approval.

[Local setup and refresh guide](documentation/refresh-guide.md) · [Workbook inventory](data/README.md) · [Power BI release notes](dashboard/README.md)

## Scope and governance

- Five populated report pages are implemented in Power BI and in the web edition. Two empty PBIX placeholders — Customer Analytics and Transaction Analysis — are intentionally excluded from the interactive navigation.
- The independent static browser adaptation is not Power BI Service; exact Power BI filter-context parity is not asserted and secure RLS is not enforced. The [proposed RLS design](documentation/row-level-security.md) describes a future governed deployment, not an implemented security system.
- This is a fictional Canadian banking case study using synthetic data, not the performance of any real bank. All publication-ready assets, including original release binaries, are subject to the owner's privacy and sharing review.

[Web dashboard definitions](documentation/web-dashboard.md) · [Privacy review](documentation/privacy-review.md) · [Release checklist](documentation/publication-checklist.md)

## Author

**Bassam Murad** · Senior Data Analyst

*Clear insights. Smarter decisions.*

[Portfolio](https://bassam-murad.github.io/) · [LinkedIn](https://www.linkedin.com/in/bassam-murad/) · [GitHub](https://github.com/Bassam-Murad) · [Contact](https://bassam-murad.github.io/contact.html)
