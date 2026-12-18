-- Independently created, portfolio-safe validation queries against synthetic
-- monthly Excel facts. These were not the original Power BI data pipeline.
-- SnapshotDate is loaded as ISO YYYY-MM-DD. Run through run_validation.py.

-- 1. Financial KPIs with comparable month and year periods.
WITH monthly AS (
    SELECT substr(SnapshotDate, 1, 7) AS report_month,
           SUM(NetProfit) AS net_profit,
           SUM(TotalRevenue) AS revenue,
           SUM(InterestIncome - InterestExpense) AS net_interest_income,
           SUM(DepositBalance) AS deposits,
           SUM(OutstandingLoanBalance) AS outstanding_loans,
           SUM(AverageEquity) AS average_equity
    FROM FactFinancialMonthly
    GROUP BY substr(SnapshotDate, 1, 7)
)
SELECT c.report_month,
       ROUND(c.net_profit, 2) AS net_profit,
       ROUND(c.revenue, 2) AS revenue,
       ROUND(c.net_interest_income, 2) AS net_interest_income,
       ROUND(c.deposits, 2) AS deposits,
       ROUND(c.outstanding_loans, 2) AS outstanding_loans,
       ROUND(1200.0 * c.net_profit / NULLIF(c.average_equity, 0), 2) AS annualized_roe_pct,
       ROUND(100.0 * (c.net_profit - p.net_profit) / NULLIF(p.net_profit, 0), 2) AS profit_mom_pct,
       ROUND(100.0 * (c.net_profit - y.net_profit) / NULLIF(y.net_profit, 0), 2) AS profit_yoy_pct
FROM monthly c
LEFT JOIN monthly p ON p.report_month = strftime('%Y-%m', date(c.report_month || '-01', '-1 month'))
LEFT JOIN monthly y ON y.report_month = strftime('%Y-%m', date(c.report_month || '-01', '-1 year'))
WHERE c.report_month = '2026-09';

-- 2. Deposit balance and month-over-month change by province.
WITH deposits AS (
    SELECT substr(f.SnapshotDate,1,7) AS report_month, b.Province,
           SUM(f.DepositBalance) AS balance
    FROM FactFinancialMonthly f
    JOIN DimBranch b ON b.BranchID = f.BranchID
    GROUP BY substr(f.SnapshotDate,1,7), b.Province
)
SELECT c.Province,
       ROUND(c.balance,2) AS deposits,
       ROUND(c.balance - p.balance,2) AS monthly_change
FROM deposits c
LEFT JOIN deposits p ON p.Province = c.Province
 AND p.report_month = strftime('%Y-%m',date(c.report_month || '-01','-1 month'))
WHERE c.report_month = '2026-09'
ORDER BY deposits DESC;

-- 3. Customer snapshot: aggregate status counts, not customer identities.
SELECT substr(SnapshotDate,1,7) AS report_month,
       SUM(CustomerCount) AS total_customers,
       SUM(CASE WHEN Status = 'Active' THEN CustomerCount ELSE 0 END) AS active_customers,
       SUM(CASE WHEN Status = 'Dormant' THEN CustomerCount ELSE 0 END) AS dormant_customers
FROM FactCustomerMonthly
WHERE substr(SnapshotDate,1,7) = '2026-09'
GROUP BY substr(SnapshotDate,1,7);

-- 4. Monthly active-loan snapshot NPL ratio (not detailed current-loan DPD proxy).
SELECT substr(SnapshotDate,1,7) AS report_month,
       ROUND(SUM(OutstandingBalance),2) AS active_snapshot_balance,
       ROUND(SUM(CASE WHEN RiskClass = 'Non-Performing' THEN OutstandingBalance ELSE 0 END),2) AS npl_balance,
       ROUND(100.0 * SUM(CASE WHEN RiskClass = 'Non-Performing' THEN OutstandingBalance ELSE 0 END)
         / NULLIF(SUM(OutstandingBalance),0),2) AS npl_ratio_pct
FROM FactLoanMonthly
WHERE substr(SnapshotDate,1,7) = '2026-09' AND Status = 'Active'
GROUP BY substr(SnapshotDate,1,7);
