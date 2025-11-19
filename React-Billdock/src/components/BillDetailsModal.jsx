export default function BillDetailsModal({ bill, onClose, onDelete, onMarkPaid }) {
  if (!bill) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur">
      <div className="bg-[#1d2538] text-white w-full max-w-lg p-7 rounded-xl shadow-xl">
        <h2 className="text-2xl font-semibold mb-6">Bill Details</h2>

        {/* Bill Info */}
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-400">Bill Name</p>
            <p className="font-semibold">{bill.name}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Category</p>
            <p className="font-semibold">{bill.category}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Amount</p>
            <p className="font-semibold">INR {bill.amount}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Due Date</p>
            <p className="font-semibold">{new Date(bill.dueDate).toDateString()}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Frequency</p>
            <p className="font-semibold">{bill.frequency || "One Time"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Status</p>
            <span
              className={`px-3 py-1 rounded-full text-sm ${
                bill.status === "paid"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {bill.status}
            </span>
          </div>

          <div>
            <p className="text-sm text-gray-400">Notes</p>
            <p className="font-semibold">{bill.notes || "No notes"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Auto Pay</p>
            <p className="font-semibold">
              {bill.autoPay ? "Enabled" : "Disabled"}
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-8">
          <button
            onClick={onDelete}
            className="px-5 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white"
          >
            Delete
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg text-white"
          >
            Close
          </button>

<button
  onClick={() => onMarkPaid(bill)}
  className="px-6 py-2 bg-blue-600 text-white rounded-lg"
>
  Mark as Paid
</button>




        </div>
      </div>
    </div>
  );
}
