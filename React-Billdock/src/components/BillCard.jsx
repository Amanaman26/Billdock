import { useState } from "react";
import { useBills } from "../context/BIllsContext";
import { formatDate } from "../utils/format";
import BillDetailsModal from "./BillDetailsModal";

export default function BillCard({ bill }) {
  const { deleteBill, updateBill } = useBills();
  const [open, setOpen] = useState(false);

  // ⭐ Normalize for paid & unpaid status
  const status = bill.status?.toLowerCase();

  // ⭐ Normalize date (MySQL uses `due_date`, frontend uses `dueDate`)
  const due = new Date(bill.dueDate || bill.due_date);
  const today = new Date();

  // ⭐ Correct overdue logic
  const overdueDays =
    due < today && status !== "paid"
      ? Math.ceil((today - due) / (1000 * 60 * 60 * 24))
      : 0;

  // ⭐ Correct upcoming logic
  const isUpcoming = due > today && status !== "paid";

  return (
    <>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md text-white hover:-translate-y-1 transition relative">
        <div className="cursor-pointer" onClick={() => setOpen(true)}>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-lg font-semibold">
                {bill.name || bill.title}
              </h2>
              <p className="text-sm text-gray-400">
                {bill.category || "Bill"}
              </p>
            </div>

            {/* 🔵 Status Badge */}
            {status === "paid" ? (
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                Paid
              </span>
            ) : overdueDays > 0 ? (
              <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                Overdue {overdueDays} days
              </span>
            ) : isUpcoming ? (
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                Upcoming
              </span>
            ) : null}
          </div>

          {/* Amount */}
          <p className="text-2xl font-bold mt-4">
            {bill.currency || "INR"} {bill.amount}
          </p>

          {/* Date */}
          <p className="text-gray-400 text-sm mt-2">
            Due {formatDate(bill.dueDate || bill.due_date)}
          </p>
        </div>

        {/* Bottom Buttons */}
        <div className="flex justify-between mt-6 pt-4 border-t border-white/10">
          <button
            onClick={() => setOpen(true)}
            className="px-3 text-sm rounded-lg bg-blue-500 hover:bg-blue-700 transition"
          >
            Edit
          </button>

          <button
            onClick={() => deleteBill(bill.id)}
            className="px-3 py-2 text-sm rounded-lg bg-red-600 hover:bg-red-700 transition"
          >
            Delete
          </button>
        </div>
      </div>

      {/* 🔵 BILL MODAL */}
      {open && (
        <BillDetailsModal
          bill={bill}
          onClose={() => setOpen(false)}
          onDelete={() => {
            deleteBill(bill.id);
            setOpen(false);
          }}
          onMarkPaid={() => {
            updateBill(bill, { status: "paid" });
            setOpen(false);
          }}
        />
      )}
    </>
  );
}
