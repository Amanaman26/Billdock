import React from "react";

export default function BillModal({
  bill,
  onClose,
  onMarkPaid,
  onDelete
}) {
  if (!bill) return null;

  const {
    name,
    category,
    amount,
    currency,
    dueDate,
    frequency,
    notes,
    autoPay,
    status,
  } = bill;

  return (
    <div
      className="fixed z-50 inset-0 overflow-y-auto"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">

        {/* Background overlay */}
        <div
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          aria-hidden="true"
          onClick={onClose}
        ></div>

        {/* Spacer */}
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
          &#8203;
        </span>

        {/* Modal box */}
        <div className="inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg text-left
          overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">

          {/* Body */}
          <div className="bg-white dark:bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="sm:flex sm:items-start">

              <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3
                  className="text-lg leading-6 font-medium text-gray-900 dark:text-white"
                  id="modal-title"
                >
                  Bill Details
                </h3>

                {/* Details */}
                <div className="mt-4 space-y-4">

                  <ModalItem label="Bill Name" value={name} />
                  <ModalItem label="Category" value={category} />
                  <ModalItem label="Amount" value={`${currency}${amount.toFixed(2)}`} />
                  <ModalItem label="Due Date" value={formatDate(dueDate)} />
                  <ModalItem label="Frequency" value={frequency} />
                  <ModalItem label="Notes" value={notes || "No notes"} />
                  <ModalItem label="Auto Pay" value={autoPay ? "Enabled" : "Disabled"} />

                  {/* Status */}
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                    <span
                      className={
                        "status-badge mt-1 inline-block px-2 py-1 rounded text-xs font-semibold " +
                        (status === "paid"
                          ? "bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-200"
                          : "bg-warning-100 text-warning-800 dark:bg-warning-900 dark:text-warning-200")
                      }
                    >
                      {status === "paid" ? "Paid" : "Pending"}
                    </span>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Footer buttons */}
          <div className="bg-gray-50 dark:bg-gray-700 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">

            {/* Mark as paid button */}
            {status !== "paid" && (
              <button
                type="button"
                onClick={() => onMarkPaid(bill.id)}
                className="w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm 
                px-4 py-2 bg-primary-600 text-base font-medium text-white hover:bg-primary-700 focus:outline-none
                focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 sm:ml-3 sm:w-auto sm:text-sm"
              >
                Mark as Paid
              </button>
            )}

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              className="mt-3 w-full inline-flex justify-center rounded-lg border border-gray-300 
                dark:border-gray-600 shadow-sm px-4 py-2 bg-white dark:bg-gray-600 text-base font-medium 
                text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-500 focus:outline-none
                focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Close
            </button>

            {/* Delete button */}
            <button
              type="button"
              onClick={() => onDelete(bill.id)}
              className="mt-3 w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm 
                px-4 py-2 bg-danger-600 text-base font-medium text-white hover:bg-danger-700 focus:outline-none 
                focus:ring-2 focus:ring-offset-2 focus:ring-danger-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Delete
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

/** Reusable small component */
function ModalItem({ label, value }) {
  return (
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">{value}</p>
    </div>
  );
}

/** Format date exactly like original */
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
