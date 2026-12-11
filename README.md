# Banking Performance Analytics

**Financial Intelligence · Performance Insights**

An executive-level, multi-page Microsoft Power BI report for a fictional Canadian retail bank. The project combines banking analytics, dimensional data modeling, advanced DAX and custom HTML/CSS/SVG visualizations in a unified financial intelligence experience.

**Status:** Five analytical pages demonstrated in Power BI; portfolio documentation and remaining analytical areas are under development.

**Data:** 100% synthetic banking data, covering Ontario, British Columbia and Alberta.

## Dashboard showcase

The recorded Power BI demonstration covers five analytical pages, with interactive filters, drill-downs, custom tooltips and a consistent purple glass-style interface.

Dashboard previews and video demonstrations will be added to this repository as part of the portfolio release.

## Business objectives

- Monitor profitability, deposits, lending, customer activity and portfolio risk.
- Identify month-over-month and year-over-year changes in banking performance.
- Analyze loan exposure and non-performing loans.
- Evaluate deposit concentration, growth and geographical distribution.
- Compare branch performance and identify areas requiring further investigation.

## Report pages

| Page | Analytical focus | Status |
| --- | --- | --- |
| Executive Summary | Net profit, deposits, outstanding loans, NPL ratio, customers, ROE, profit trends and branch profit variance | Demonstrated |
| Financial Performance | Profit architecture, income and expense drivers, variance analysis and financial efficiency | Demonstrated |
| Loan Portfolio | Loan exposure, risk landscape, portfolio composition, loan intelligence and origination trends | Demonstrated |
| Deposit Intelligence Hub | Deposit balances, growth, concentration, channel activity and province/city/branch drill-down | Demonstrated |
| Branch Performance | Branch rankings, comparative performance and branch performance DNA | Demonstrated |
| Customer Analytics | Customer segmentation, product ownership, balances and activity | Not covered in current demo |
| Transaction Analysis | Transaction value and volume by type, channel, geography and time | Not covered in current demo |

## Advanced report features

- Custom HTML, CSS and SVG visuals driven by DAX measures.
- Executive KPI cards with period-over-period comparisons and conditional formatting.
- Animated branch net profit variance ticker with custom-designed tooltips.
- Financial flow visualization, loan exposure treemap, deposit concentration map and waterfall analysis.
- Branch rankings and performance DNA visualizations.
- Report navigation and slicers for reporting month, province, city, branch and customer segment.
- Multi-level geographical analysis and interactive drill-down.

## Data model

The Power BI semantic model contains **13 tables: 5 dimension tables, 7 fact tables and 1 dedicated measures table**. It combines detailed account, transaction and loan data with monthly analytical fact tables.

| Table | Category | Analytical purpose |
| --- | --- | --- |
| `DimDate` | Dimension | Calendar and reporting-period analysis |
| `DimCustomer` | Dimension | Customer attributes and segmentation |
| `DimSegment` | Dimension | Customer segment classification |
| `DimProduct` | Dimension | Banking products and product categories |
| `DimBranch` | Dimension | Branch attributes and geographical analysis |
| `FactAccount` | Detailed fact | Account-level balances and account information |
| `FactTransaction` | Detailed fact | Transaction amounts, channels and activity |
| `FactLoan` | Detailed fact | Loan-level principal, outstanding balances and repayment risk |
| `FactFinancialMonthly` | Monthly fact | Financial performance, income, expenses and equity |
| `FactAccountMonthly` | Monthly fact | Account counts and monthly closing balances |
| `FactCustomerMonthly` | Monthly fact | Monthly customer counts by analytical dimensions |
| `FactLoanMonthly` | Monthly fact | Monthly loan counts, outstanding balances and risk classifications |
| `All Measures` | Measures table | Central organization of DAX calculations and report measures |

Geographic hierarchy: `Country → Province → City → Branch`.

The model uses shared dimensions across detailed and monthly fact tables, with a separate segment dimension related to the customer dimension. A model-view screenshot and further documentation of relationship keys and measure definitions will be added during the portfolio release.

## Key performance indicators

| Financial performance | Deposits and lending | Customers and branches |
| --- | --- | --- |
| Net profit | Total deposits | Total customers |
| Annualized ROE | Net deposit balance change | Active and dormant customers |
| Month-over-month variance | Deposit growth | Branch performance |
| Year-over-year variance | Outstanding loans | Geographic contribution |
| Profit contribution | Non-performing loan ratio | Channel activity |

## Technology stack

| Area | Technologies |
| --- | --- |
| Business intelligence | Microsoft Power BI Desktop |
| Data modeling | Power BI semantic model |
| Calculations | DAX |
| Custom visualization | HTML, CSS, SVG |
| Data preparation | SQL / Power Query |
| Data source | Synthetic banking dataset |
| Documentation and versioning | GitHub |

## Geographic coverage

- **Ontario:** Toronto, Ottawa, Hamilton, London, Kingston
- **British Columbia:** Vancouver, Burnaby, Victoria, Surrey
- **Alberta:** Calgary, Edmonton

## Planned repository organization

```text
Banking-Performance-Analytics/
├── README.md
├── assets/          # Dashboard previews
├── demo/            # Recorded demonstrations
├── data/            # Synthetic sample data
├── dashboard/       # Shareable report artifacts, if available
├── dax/             # Selected calculations and HTML visuals
├── sql/             # Selected data preparation scripts
└── documentation/   # Model and analytical documentation
```

This structure describes the intended portfolio release; files will be added progressively.

## Portfolio release checklist

- [x] Define banking analytics use case and synthetic data scope
- [x] Demonstrate Executive Summary
- [x] Demonstrate Financial Performance
- [x] Demonstrate Loan Portfolio
- [x] Demonstrate Deposit Intelligence Hub
- [x] Demonstrate Branch Performance
- [x] Prepare edited dashboard recordings
- [x] Collect screenshots of all five demonstrated dashboard pages and the data model
- [ ] Obtain higher-resolution captures where needed for publication and optional tooltip/drill-down close-ups
- [ ] Create the professional project cover image using an actual dashboard screenshot
- [ ] Add dashboard screenshots and video links
- [ ] Document selected DAX measures and SQL logic
- [ ] Document the data model and analytical findings
- [ ] Review Customer Analytics and Transaction Analysis
- [ ] Complete final privacy and portfolio review

## Data privacy

This is a fictional banking portfolio project. All customers, branches, identifiers, balances, transactions and financial values are synthetic, as described in the project documentation. It is not intended to represent the performance of any real bank. Portfolio assets must exclude employer data, confidential customer records, credentials and proprietary internal systems.

## Author

**Bassam Murad**  
Senior Data Analyst | Business Intelligence | Power BI | SQL | DAX

*Clear insights. Smarter decisions.*

[LinkedIn](https://linkedin.com/in/bassam-murad) · [GitHub profile](https://github.com/Bassam-Murad)
