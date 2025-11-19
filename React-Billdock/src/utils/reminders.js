import { formatDate } from "./format";

// ✅ Checks for bills whose due date == today + reminderDays
export function getBillsForReminder(bills, reminderDays) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const target = new Date(today);
  target.setDate(today.getDate() + reminderDays);
  target.setHours(0, 0, 0, 0);

  return bills.filter((bill) => {
    if (bill.status === "paid") return false;

    const due = new Date(bill.dueDate);
    due.setHours(0, 0, 0, 0);

    return due.getTime() === target.getTime();
  });
}

// ✅ Builds the reminder message text
export function generateReminderMessage(bills, reminderDays) {
  if (!bills || bills.length === 0) return "";

  const names = bills.map((b) => b.name).join(", ");
  const dueDate = bills[0].dueDate;

  return `${names} ${
    bills.length > 1 ? "are" : "is"
  } due in ${reminderDays} day${reminderDays !== 1 ? "s" : ""} on ${formatDate(
    dueDate
  )}.`;
}
