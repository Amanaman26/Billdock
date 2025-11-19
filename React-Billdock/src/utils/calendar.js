import { formatDate } from "./format";

// ✅ Get all bills due on a specific date
export function getBillsForDate(bills, dateStr) {
  const date = new Date(dateStr);

  return bills.filter((bill) => {
    const d = new Date(bill.dueDate);
    return (
      d.getFullYear() === date.getFullYear() &&
      d.getMonth() === date.getMonth() &&
      d.getDate() === date.getDate()
    );
  });
}

// ✅ Build month structure for calendar
export function getMonthMatrix(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const matrix = [];
  let row = [];

  // empty cells before 1st
  for (let i = 0; i < firstDay; i++) {
    row.push(null);
  }

  // actual days
  for (let day = 1; day <= totalDays; day++) {
    row.push(day);
    if (row.length === 7) {
      matrix.push(row);
      row = [];
    }
  }

  // pad last row
  if (row.length > 0) {
    while (row.length < 7) row.push(null);
    matrix.push(row);
  }

  return matrix;
}

// ✅ Returns upcoming bills for the month
export function getUpcomingBills(bills, year, month) {
  return bills
    .filter((bill) => {
      const d = new Date(bill.dueDate);
      return d.getMonth() === month && d.getFullYear() === year;
    })
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
}
