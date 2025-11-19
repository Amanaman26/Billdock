export default function ConfirmModal({
  open,
  title,
  message,
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-full max-w-md">
        <div className="p-6">
          <div className="flex items-center">
            <div className="h-12 w-12 flex items-center justify-center bg-red-100 rounded-full">
              <svg
                className="h-6 w-6 text-danger-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856
                     c1.54 0 2.502-1.667 1.732-3L13.732 
                     4c-.77-1.333-2.694-1.333-3.464 
                     0L3.34 16c-.77 1.333.192 3 
                     1.732 3z"
                />
              </svg>
            </div>

            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {title}
              </h3>
              <p className="text-gray-500 dark:text-gray-300 mt-1">
                {message}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 dark:bg-gray-700 px-4 py-3 flex justify-end space-x-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-white dark:bg-gray-600 border dark:border-gray-500 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-danger-600 text-white hover:bg-danger-700"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
