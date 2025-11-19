// ✅ Sorting logic for bills

export function sortBills(bills, sortType = "none") {
  const sorted = [...bills];

  if (sortType === "dueDateAsc") {
    return sorted.sort(
      (a, b) => new Date(a.dueDate) - new Date(b.dueDate)
    );
  }

  if (sortType === "dueDateDesc") {
    return sorted.sort(
      (a, b) => new Date(b.dueDate) - new Date(a.dueDate)
    );
  }

  if (sortType === "amountAsc") {
    return sorted.sort((a, b) => a.amount - b.amount);
  }

  if (sortType === "amountDesc") {
    return sorted.sort((a, b) => b.amount - a.amount);
  }

  return sorted; // no sorting
}
