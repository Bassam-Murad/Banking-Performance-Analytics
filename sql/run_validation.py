"""Run independent, synthetic-data SQL validation in an in-memory SQLite DB."""
import argparse
import datetime
import sqlite3
from pathlib import Path
import openpyxl

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("data_dir", type=Path, help="Folder containing the two monthly Excel release assets")
args = parser.parse_args()
def find(*names):
    matches = [args.data_dir / n for n in names if (args.data_dir / n).is_file()]
    if len(matches) != 1:
        raise SystemExit(f"Expected exactly one of {names} in the chosen folder")
    return matches[0]
financial = find("Bank.Financial.Monthly.xlsx", "Bank Financial Monthly.xlsx")
snapshot = find("Monthly.Snapshots.-.2024.to.2026.xlsx", "Monthly Snapshots - 2024 to 2026.xlsx")
db = sqlite3.connect(":memory:")
def load(path, table):
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    records = iter(wb[table].values)
    cols = list(next(records))
    quoted = ",".join('"' + c.replace('"', '""') + '"' for c in cols)
    db.execute(f'CREATE TABLE "{table}" ({quoted})')
    def convert(row):
        row = list(row)
        if "SnapshotDate" in cols:
            i = cols.index("SnapshotDate")
            date = row[i]
            if isinstance(date, (float, int)):
                date = datetime.datetime(1899, 12, 30) + datetime.timedelta(days=date)
            row[i] = date.strftime("%Y-%m-%d") if hasattr(date, "strftime") else str(date)
        return tuple(row)
    db.executemany(f'INSERT INTO "{table}" VALUES ({",".join("?" for _ in cols)})', map(convert, records))
    wb.close()
for table in ("FactFinancialMonthly",):
    load(financial, table)
for table in ("DimBranch", "FactCustomerMonthly", "FactLoanMonthly"):
    load(snapshot, table)
sql = Path(__file__).with_name("portfolio-validation.sql").read_text()
# The provided file contains standalone SELECT statements with no semicolons inside strings.
for i, query in enumerate((q for q in sql.split(";") if q.strip()), 1):
    cursor = db.execute(query)
    if cursor.description:
        print(f"Query {i}:", [d[0] for d in cursor.description])
        for row in cursor:
            print(row)
db.close()
