import { apiCall } from "./api";

// ADD BILL
export function addBill(title, amount, due_date, category) {
  const token = localStorage.getItem("token");
 return apiCall("/bills/add", "POST", { title, amount, due_date, category }, token);
}
// GET BILLS
export function getBills() {
  const token = localStorage.getItem("token");
  return apiCall("/bills/list", "GET", null, token);
}

// DELETE BILL
export function deleteBill(id) {
  const token = localStorage.getItem("token");
  return apiCall(`/bills/delete/${id}`, "DELETE", null, token);
}

export function updateBillApi(id, updates) {
  const token = localStorage.getItem("token");
  return apiCall(`/bills/update/${id}`, "PUT", updates, token);
}

