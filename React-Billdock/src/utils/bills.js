import { formatDate } from "./format";

// ✅ Determine bill status & days difference
export function getBillStatus(bill) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const due = new Date(bill.dueDate);
  const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

  if (bill.status === "paid") {
    return { status: "paid", days: 0 };
  }

  if (diff < 0) {
    return { status: "overdue", days: Math.abs(diff) };
  }

  if (diff <= 3) {
    return { status: "upcoming", days: diff };
  }

  return { status: "pending", days: diff };
}

// ✅ Sort bills
export function sortBills(bills, sortType) {
  let sorted = [...bills];

  switch (sortType) {
    case "dueDateAsc":
      return sorted.sort(
        (a, b) => new Date(a.dueDate) - new Date(b.dueDate)
      );

    case "dueDateDesc":
      return sorted.sort(
        (a, b) => new Date(b.dueDate) - new Date(a.dueDate)
      );

    case "amountAsc":
      return sorted.sort((a, b) => a.amount - b.amount);

    case "amountDesc":
      return sorted.sort((a, b) => b.amount - a.amount);

    default:
      return bills;
  }
}

// ✅ Filter bills by category
export function filterByCategory(bills, category) {
  if (!category || category === "all") return bills;
  return bills.filter((bill) => bill.category.toLowerCase() === category);
}

// ✅ Filter bills by status
export function filterByStatus(bills, status) {
  if (!status || status === "all") return bills;

  return bills.filter((bill) => {
    const { status: billStatus } = getBillStatus(bill);
    return billStatus === status;
  });
}

// ✅ Amount range filter
export function filterByAmount(bills, min, max) {
  return bills.filter((bill) => {
    if (min && bill.amount < min) return false;
    if (max && bill.amount > max) return false;
    return true;
  });
}
