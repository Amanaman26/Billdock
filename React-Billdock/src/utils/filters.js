// ✅ Apply search, status, category and amount filters

export function filterBills({
  bills,
  searchTerm = "",
  statusFilter = "all",
  categoryFilter = "all",
  amountMin = null,
  amountMax = null,
}) {
  let filtered = [...bills];

  // ✅ Search filter
  if (searchTerm.trim() !== "") {
    const term = searchTerm.toLowerCase();
    filtered = filtered.filter(
      (bill) =>
        bill.name.toLowerCase().includes(term) ||
        bill.category.toLowerCase().includes(term)
    );
  }

  // ✅ Status filter
  if (statusFilter !== "all") {
    filtered = filtered.filter((bill) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const due = new Date(bill.dueDate);

      if (statusFilter === "paid") return bill.status === "paid";
      if (statusFilter === "pending") {
        return bill.status !== "paid" && due >= today;
      }
      if (statusFilter === "overdue") {
        return bill.status !== "paid" && due < today;
      }
      return true;
    });
  }

  // ✅ Category filter
  if (categoryFilter !== "all") {
    filtered = filtered.filter(
      (bill) => bill.category.toLowerCase() === categoryFilter.toLowerCase()
    );
  }

  // ✅ Amount filter
  if (amountMin !== null && !isNaN(amountMin)) {
    filtered = filtered.filter((bill) => bill.amount >= amountMin);
  }

  if (amountMax !== null && !isNaN(amountMax)) {
    filtered = filtered.filter((bill) => bill.amount <= amountMax);
  }

  return filtered;
}
