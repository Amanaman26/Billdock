// ✅ Group bills by category
export function getCategoryTotals(bills) {
  const categories = {};

  bills.forEach((bill) => {
    if (!categories[bill.category]) {
      categories[bill.category] = 0;
    }
    categories[bill.category] += bill.amount;
  });

  return categories;
}

// ✅ Group bills by month
export function getMonthlyTotals(bills) {
  const months = {};

  bills.forEach((bill) => {
    const d = new Date(bill.dueDate);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}`;

    if (!months[key]) {
      months[key] = 0;
    }
    months[key] += bill.amount;
  });

  return months;
}

// ✅ Convert "YYYY-MM" into labels like "Jan 2025"
export function convertMonthLabels(monthTotals) {
  return Object.keys(monthTotals).map((month) => {
    const [year, m] = month.split("-");
    return `${new Date(year, m - 1).toLocaleString("default", {
      month: "short",
    })} ${year}`;
  });
}

// ✅ Sort bills by due date (newest first)
export function sortHistoryBills(bills) {
  return [...bills].sort(
    (a, b) => new Date(b.dueDate) - new Date(a.dueDate)
  );
}
