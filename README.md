# Banking Performance Analytics

> **Status:** 🚧 Work in Progress

An end-to-end banking analytics portfolio project designed to demonstrate practical **Business Intelligence, Power BI, DAX, SQL, data modeling, and business analysis** skills.

The project analyzes a fictional Canadian retail bank operating across **Ontario, British Columbia, and Alberta**. All customers, branches, identifiers, transactions, balances, and financial values used in this project are **synthetic**.

## Project Objective

The goal is to build an executive-level banking analytics solution that provides a consolidated view of customer activity, deposits, lending, transactions, and branch performance.

The dashboard is designed to help answer questions such as:

- How is the bank's customer base performing over time?
- How are deposits distributed across products, branches, cities, and provinces?
- What is the current size and quality of the loan portfolio?
- Which branches are performing strongest and weakest?
- Which transaction channels are customers using?
- How much of the loan portfolio is performing, under watch, substandard, or non-performing?
- How do key banking KPIs change month-over-month and year-over-year?

## Planned Dashboard Pages

### 1. Executive Overview
High-level view of customers, deposits, loans, transactions, portfolio trends, geographic performance, and key banking KPIs.

### 2. Loan Portfolio
Analysis of original principal, outstanding balances, loan products, repayment performance, days past due, and risk classification.

### 3. Deposits
Analysis of current accounts, savings accounts, term deposits, balances, interest rates, maturities, and deposit distribution.

### 4. Branch Performance
Comparison of branch and regional performance across Ontario, British Columbia, and Alberta.

### 5. Customer Analytics
Customer segmentation, product ownership, balances, activity, and geographic distribution.

### 6. Transaction Analysis
Transaction value and volume by transaction type, channel, branch, customer, and time period.

## Data Model

The project uses a dimensional analytical model with the following tables:

### Dimension Tables
- `DimDate`
- `DimCustomer`
- `DimBranch`
- `DimProduct`

### Fact Tables
- `FactAccount`
- `FactLoan`
- `FactTransaction`

The geographic hierarchy is:

`Country → Province → City → Branch`

## Planned KPIs

- Total Customers
- Total Deposits
- Total Loan Principal
- Outstanding Loan Balance
- Total Transactions
- Transaction Value
- Average Customer Balance
- Deposit Growth %
- Loan Growth %
- Non-Performing Loan %
- Customers by Segment
- Deposits by Product
- Loans by Product
- Branch Performance
- Transaction Channel Mix

Additional **MTD, YTD, previous-period, month-over-month, and year-over-year** measures will be developed in DAX.

## Technology Stack

| Area | Technology |
|---|---|
| Business Intelligence | Power BI |
| Data Modeling | Power BI Semantic Model |
| Analytics | DAX |
| Data Preparation | SQL / Power Query |
| Data Source | Synthetic Banking Dataset |
| Documentation & Versioning | GitHub |

## Geography

The fictional bank currently contains branches across:

- **Ontario** — Toronto, Ottawa, Hamilton, London, Kingston
- **British Columbia** — Vancouver, Burnaby, Victoria, Surrey
- **Alberta** — Calgary, Edmonton

## Repository Structure

The repository will evolve as the project is developed.

```text
Banking-Performance-Analytics/
├── README.md
├── data/
├── dashboard/
├── dax/
├── sql/
└── documentation/
```

## Development Roadmap

- [x] Define project concept
- [x] Create synthetic banking dataset
- [x] Define Canadian branch geography
- [ ] Build Power BI data model
- [ ] Create core DAX measures
- [ ] Develop Executive Overview
- [ ] Develop Loan Portfolio analysis
- [ ] Develop Deposit analysis
- [ ] Develop Branch Performance analysis
- [ ] Develop Customer Analytics
- [ ] Develop Transaction Analysis
- [ ] Add dashboard screenshots
- [ ] Document SQL and DAX logic
- [ ] Add analytical findings and business insights
- [ ] Final portfolio review

## Data Privacy

This repository is a **portfolio project** and does not contain real customer information, confidential banking records, employer data, credentials, or proprietary internal systems.

All banking data used in the project is artificially generated for analytical and demonstration purposes.

## Author

**Bassam Murad**  
Senior Data Analyst | Business Intelligence | Power BI | SQL | DAX

---

*This project is currently under development. Documentation, measures, dashboard screenshots, and analytical findings will be added as the solution progresses.*
