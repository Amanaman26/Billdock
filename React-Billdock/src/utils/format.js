// Format date as: "Month Day, Year"
export function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Format for YYYY-MM-DD
export function formatForInput(dateStr) {
  const date = new Date(dateStr);
  return date.toISOString().split("T")[0];
}
