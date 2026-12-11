# Data dictionary

## Scope

This is a source-grounded starter dictionary of fields referenced by the seven original DAX measures. It is not a full schema export. Types below are semantic expectations, not verified Power Query/model types. Exact column types, nullability, keys, source sheets and row counts remain to be verified.

## Dimensions

| Table | Field(s) | Expected semantics / type |
| --- | --- | --- |
| DimDate | Date | Calendar date |
| DimCustomer | CustomerID | Customer identifier; key type to verify |
| DimCustomer | HomeBranchID | Customer home-branch identifier |
| DimCustomer | Segment | Customer segment label/key |
| DimSegment | Segment | Segment label/key |
| DimProduct | ProductID | Product identifier |
| DimProduct | ProductName | Product name |
| DimProduct | ProductCategory | Product category, e.g. Deposit |
| DimBranch | BranchID | Branch identifier |
| DimBranch | BranchName, Province, City | Branch name and geographic labels |
| DimBranch | BranchType, Status | Branch type and operational status (Active used in branch measures) |

## FactFinancialMonthly

| Field | Meaning | Analytical handling |
| --- | --- | --- |
| SnapshotDate | Monthly snapshot date | Select reporting-month snapshot or date window according to measure |
| BranchID, Segment | Branch and customer segment scope | Shared analytical keys; relationship settings unverified |
| TotalRevenue | Gross revenue as assumed by financial KPIs | Monthly flow |
| InterestIncome, FeeIncome, OtherIncome | Revenue components | Monthly flows |
| InterestExpense | Funding/interest cost | Positive-cost assumption in supplied code |
| OperatingExpense | Operating cost | Monthly flow |
| CreditLossProvision | Credit-loss provision | Monthly flow |
| TaxExpense | Tax cost | Monthly flow |
| ProfitBeforeTax | Reported pre-tax profit | Monthly flow |
| NetProfit | Reported net profit | Monthly flow |
| AverageEquity | Average equity for ROE | Denominator; verify additive scope and temporal treatment |
| DepositBalance | Deposit balance | Stock at snapshot; not summed across months |

## FactTransaction

| Field | Meaning |
| --- | --- |
| TransactionID | Identifier used for distinct transaction counts |
| TransactionDate | Transaction timestamp/date |
| BranchID, CustomerID | Branch and customer references |
| Amount | Transaction monetary amount |
| Status | Transaction status; Completed is used in branch measures |
| Channel | Channel label; Branch identifies physical-branch transactions |

## FactLoan

| Field | Meaning |
| --- | --- |
| LoanID | Loan identifier; assistant assumes one row per loan |
| ProductID, BranchID, CustomerID | Product, branch and customer references |
| IssueDate | Origination date |
| OriginalPrincipal | Original loan amount |
| OutstandingBalance | Current outstanding amount |
| InterestRate | Loan interest rate; expected decimal fraction in supplied formatting |
| DaysPastDue | Delinquency days; negative or missing values treated as unknown |
| Status | Loan status; Active with positive balance defines assistant's current stock |

## FactAccountMonthly

| Field | Meaning |
| --- | --- |
| SnapshotDate | Monthly balance snapshot |
| BranchID, Segment, ProductID | Analytical scope |
| ClosingBalance | Account closing balance aggregated for deposit products |

## Other model tables

FactAccount, FactCustomerMonthly and FactLoanMonthly are documented in the [model inventory](data-model.md), but their exact column names and keys are not established by the supplied measures. All Measures is the calculation organization table. A complete dictionary requires an actual model metadata export and source workbook inspection.

## Selected KPI definitions

| KPI | Definition in supplied measures | Note |
| --- | --- | --- |
| Net interest income | InterestIncome − InterestExpense | Assumes expense is positive |
| Net operating income | TotalRevenue − InterestExpense | Gross-revenue convention |
| Cost-to-income ratio (CIR) | OperatingExpense / (TotalRevenue − InterestExpense) | Positive denominator required |
| Annualized ROE | 12 × monthly NetProfit / AverageEquity | Monthly run-rate, not trailing 12 months |
| MoM / YoY change | (current − comparison) / abs(comparison) | Prior zero typically returns N/A; missing-data rules vary |
| 90+ DPD exposure ratio | Active balance with DPD ≥ 90 / active balance with known DPD | Distinct from a regulatory NPL definition |
| Weighted loan interest rate | Σ(balance × valid rate) / Σ(balance with valid rate) | Current active loans with positive balance |
| Deposit growth | Current − prior snapshot balance | Financial and product/account sources may differ |
| Branch transaction volume | Distinct completed TransactionID, Channel = Branch | Calendar month |
| Branch average transaction | Branch transaction value / branch transaction count | Nonzero count required |
| Branch channel share | Completed branch count / completed all-channel count | Changes in percentage points |
| Branch volatility | Population standard deviation of comparable monthly growth signals | DNA measure; 13 observations for 12 changes |

Currency semantics need confirmation. Several measures display a dollar symbol and the branch ranking uses USD formatting internally; the fictional bank is Canadian, so verify the dataset's intended currency and standardize display before publication. No currency conversion is inferred.

[Original source code and measure-specific assumptions](../dax/README.md)
