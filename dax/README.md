# Technical showcase — original DAX measures

Seven selected measures from Banking Performance Analytics. The source files preserve the supplied measure text and embedded HTML, CSS, SVG and JavaScript (line endings normalized to LF). The descriptions below are based on static source inspection, not execution in Power BI.

## Architecture

Power BI filter context → DAX virtual tables and aggregation → generated HTML/data attributes → CSS presentation → local JavaScript/SVG interactions where applicable.

The measures are model-dependent, not standalone web scripts. Use the original PBIX and a compatible HTML Content visual that supports the required features. The portfolio website presents the actual report screenshots and source files, not a live execution of these measures.

| Measure | Report page | Source |
| --- | --- | --- |
| Branch Profit News Ticker | Executive Summary | [DAX](executive-summary/branch-profit-news-ticker.dax) |
| Financial Performance KPIs | Financial Performance | [DAX](financial-performance/financial-performance-kpis.dax) |
| Financial Profit Change Attribution | Financial Performance | [DAX](financial-performance/profit-change-attribution.dax) |
| Loan Intelligence Assistant | Loan Portfolio | [DAX](loan-portfolio/loan-intelligence-assistant.dax) |
| Deposit Growth Drivers | Deposit Intelligence Hub | [DAX](deposit-intelligence/deposit-growth-drivers.dax) |
| Branch Performance Intelligence | Branch Performance | [DAX](branch-performance/branch-performance-intelligence.dax) |
| Branch Performance DNA | Branch Performance | [DAX](branch-performance/branch-performance-dna.dax) |

## 01 · Branch Profit News Ticker

**Original measure:** `F Branch Profit News Ticker HTML`  
**Report page:** Executive Summary  
**Technologies:** DAX · HTML · CSS

**Business purpose:** Surface branch-level month-over-month net profit movements and prioritize improving and declining branches.

**Calculation logic:** Builds a branch-scoped virtual table, calculates current and prior monthly net profit, and ranks branches by absolute signed profit variance (descending). Percentage variance divides by the absolute prior profit; prior zero or blank returns N/A. The unfiltered default is September 2026.

**Visual implementation:** Duplicated ticker groups create a continuous CSS scroll; animation duration adapts to branch count (90–600 seconds). Hover pauses the animation and CSS :has() selects a branch-specific glass tooltip outside the clipped viewport.

**Model dependencies:** DimDate, DimBranch, DimCustomer, DimSegment, FactFinancialMonthly.

**Implementation considerations:** Unlike later snapshot-aware measures, this uses a fixed default month and sums all snapshot rows in each monthly window. A missing side is treated as zero for absolute change. Confirm monthly fact grain and CSS :has() support.

[View original DAX](executive-summary/branch-profit-news-ticker.dax) · [View actual report-page screenshot](../Banking_GitHub_Assets/assets/screenshots/01-executive-summary.png)

## 02 · Financial Performance KPIs

**Original measure:** `F - Financial Performance KPIs HTML`  
**Report page:** Financial Performance  
**Technologies:** DAX · HTML · CSS

**Business purpose:** Monitor revenue, net interest income, net profit, cost-to-income ratio and annualized return on equity.

**Calculation logic:** Builds 13 month offsets and selects the latest available snapshot per month in branch and segment scope. NII = interest income − interest expense; CIR = operating expense / (total revenue − interest expense); annualized ROE = 12 × monthly net profit / average equity. MoM and YoY ratio changes use percentage points.

**Visual implementation:** Five glass-style KPI cards combine current values, historical comparisons, conditional colors and detailed metric breakdowns.

**Model dependencies:** DimDate, DimBranch, DimCustomer, DimSegment, FactFinancialMonthly.

**Implementation considerations:** Assumes revenue is gross of interest expense, costs are positive and average equity is additive across selected rows. ROE is a monthly run-rate annualization, not trailing-12-month ROE; invalid denominators or missing snapshots return N/A.

[View original DAX](financial-performance/financial-performance-kpis.dax) · [View actual report-page screenshot](../Banking_GitHub_Assets/assets/screenshots/02-financial-performance.png)

## 03 · Financial Profit Change Attribution

**Original measure:** `F - Financial Profit Change Attribution HTML`  
**Report page:** Financial Performance  
**Technologies:** DAX · HTML · CSS · SVG · JavaScript

**Business purpose:** Explain which financial drivers contributed to net profit change across periods and geography.

**Calculation logic:** DAX prepares up to 24 monthly snapshots by branch and segment. JavaScript compares MoM, YoY or current vs prior YTD; expense changes are signed negatively, non-interest income is revenue minus interest income, and a residual reconciles the drivers to reported profit. Comparisons require matching branch/segment coverage and nonblank values.

**Visual implementation:** Interactive signed SVG contribution chart with driver → province → city → branch → segment exploration, back/overview navigation, tooltips and pagination.

**Model dependencies:** DimDate, DimBranch, DimCustomer, DimSegment, FactFinancialMonthly.

**Implementation considerations:** Requires script-enabled HTML Content. Drill-down is internal to the component, not a native Power BI cross-filter. Incomplete comparable periods are deliberately unavailable.

[View original DAX](financial-performance/profit-change-attribution.dax) · [View actual report-page screenshot](../Banking_GitHub_Assets/assets/screenshots/02-financial-performance.png)

## 04 · Loan Intelligence Assistant

**Original measure:** `L - Loan Intelligence Assistant HTML`  
**Report page:** Loan Portfolio  
**Technologies:** DAX · HTML · CSS · SVG · JavaScript

**Business purpose:** Explore active loan exposure, delinquency, weighted rates and historical originations through a local question-and-answer interface.

**Calculation logic:** Aggregates active positive-balance loans by product, branch, segment and DPD bucket; current 90+ DPD ratio uses exposure with known DPD, and contractual rates are weighted by outstanding balance. Prepares a 12-month origination series with coverage checks. Loan/customer identifiers are not serialized into the visual.

**Visual implementation:** Suggested questions, rule-based text matching, categories, scalar answers, ranked bars, donut charts, tables and trend charts; no external AI service or network calls.

**Model dependencies:** DimDate, DimBranch, DimCustomer, DimSegment, DimProduct, FactLoan, FactFinancialMonthly.

**Implementation considerations:** Assumes one row per LoanID. Current stock and risk are based on latest loan records, not historical as-of balances; originations follow the reporting month. Requires JavaScript-enabled rendering for the Q&A.

[View original DAX](loan-portfolio/loan-intelligence-assistant.dax) · [View actual report-page screenshot](../Banking_GitHub_Assets/assets/screenshots/03-loan-portfolio.png)

## 05 · Deposit Growth Drivers

**Original measure:** `Deposit Growth Drivers HTML`  
**Report page:** Deposit Intelligence Hub  
**Technologies:** DAX · HTML · CSS · SVG · JavaScript

**Business purpose:** Attribute the movement from prior to current deposit balance across product, segment, province and branch views.

**Calculation logic:** Selects latest financial snapshots within the two reporting months. Geographic and segment views use financial monthly deposit balances; deposit products use account monthly closing balances on the same dates. Product totals are independent and not forced to reconcile to the financial fact.

**Visual implementation:** Interactive SVG waterfall with opening/closing balances, positive and negative contributions, leading drivers and grouped smaller movements; tooltips disclose missing category periods treated as zero.

**Model dependencies:** DimDate, DimBranch, DimCustomer, DimSegment, DimProduct, FactFinancialMonthly, FactAccountMonthly.

**Implementation considerations:** The original measure hardcodes Canadian city-to-province mapping. Individual missing categories are zero-filled for movement after checking that both periods have some data. Requires script-enabled HTML Content.

[View original DAX](deposit-intelligence/deposit-growth-drivers.dax) · [View actual report-page screenshot](../Banking_GitHub_Assets/assets/screenshots/04-deposit-intelligence-hub.png)

## 06 · Branch Performance Intelligence

**Original measure:** `B - Branch Performance Intelligence HTML`  
**Report page:** Branch Performance  
**Technologies:** DAX · HTML · CSS · JavaScript

**Business purpose:** Rank active branches and compare completed physical-branch transactions across monthly periods and provincial scope.

**Calculation logic:** Calculates branch-channel transaction count and value, average transaction amount and branch-channel share using completed all-channel transaction counts as the share denominator. Benchmarks use the arithmetic mean of eligible branch metrics within the selected province; share movement is in percentage points.

**Visual implementation:** Metric switcher, province filter, top/bottom 10 and all rankings, comparative bars, rank movement, benchmark marker, pagination and hover detail.

**Model dependencies:** DimDate, DimBranch, DimCustomer, DimSegment, FactTransaction.

**Implementation considerations:** Serialized blanks are coalesced to zero; period availability is evaluated across the data scope. Local controls do not cross-filter other Power BI visuals. Requires script-enabled HTML Content.

[View original DAX](branch-performance/branch-performance-intelligence.dax) · [View actual report-page screenshot](../Banking_GitHub_Assets/assets/screenshots/05-branch-performance.png)

## 07 · Branch Performance DNA

**Original measure:** `B - Branch Performance DNA HTML`  
**Report page:** Branch Performance  
**Technologies:** DAX · HTML · CSS · SVG · JavaScript

**Business purpose:** Reveal operational momentum, consistency and volatility through a rolling 12-month branch performance fingerprint.

**Calculation logic:** Cross-joins active branches with 13 observations to calculate 12 MoM comparisons. A month without completed all-channel transactions is unavailable. Momentum labels require at least six comparable months and two-thirds consistent growth or decline; dual mode requires both volume and value signals. Volatility uses population standard deviation.

**Visual implementation:** Color-coded circular SVG fingerprints, dual/single metric modes, province and sort controls, branch and month detail, trend chart, tooltips and responsive scaling.

**Model dependencies:** DimDate, DimBranch, DimCustomer, DimSegment, FactTransaction.

**Implementation considerations:** Share movement is in percentage points; other growth requires a nonzero prior denominator. Local drill-down does not cross-filter the report. Requires JavaScript-enabled HTML Content.

[View original DAX](branch-performance/branch-performance-dna.dax) · [View actual report-page screenshot](../Banking_GitHub_Assets/assets/screenshots/05-branch-performance.png)

## Validation and reproducibility

- The original measure expressions were checked against the supplied text after line-ending normalization.
- No formulas were rewritten or executed; runtime, filter propagation, accounting reconciliation, currency semantics and HTML visual compatibility require Power BI testing.
- Review all source code and dependencies before public release. No SQL scripts were supplied for this step.

[Project overview](../README.md)
