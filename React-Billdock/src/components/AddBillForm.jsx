import { useState } from "react";
import { useBills } from "../context/BIllsContext";

export default function AddBillForm() {
  const { addBill } = useBills();

  const [currencySymbol, setCurrencySymbol] = useState("$");

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(e.target);

    const newBill = {
      id: Date.now().toString(),
      name: form.get("bill-name"),
      category: form.get("bill-category"),
      amount: parseFloat(form.get("bill-amount")),
      currency: form.get("bill-currency"),
      dueDate: form.get("bill-due-date"),
      frequency: form.get("bill-frequency"),
      notes: form.get("bill-notes"),
      autoPay: e.target.querySelector("#bill-auto-pay").checked,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    addBill(newBill);
    e.target.reset();

    window.location.hash = "#dashboard"; // same as original
  };

  const updateSymbol = (e) => {
    const symbol = e.target.selectedOptions[0].getAttribute("data-symbol");
    setCurrencySymbol(symbol);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Bill Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Bill Name *
        </label>
        <input
          type="text"
          name="bill-name"
          required
          className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-lg py-2 px-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Category *
        </label>
        <select
          name="bill-category"
          required
          className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-lg py-2 px-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        >
          <option value="">Select a category</option>
          <option>Rent</option>
          <option>Electricity</option>
          <option>Internet</option>
          <option>Water</option>
          <option>Gas</option>
          <option>Phone</option>
          <option>Subscription</option>
          <option>Insurance</option>
          <option>Loan</option>
          <option>Credit Card</option>
          <option>Other</option>
        </select>
      </div>

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Amount *
        </label>

        <div className="mt-1 relative rounded-lg">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
            {currencySymbol}
          </span>

          <input
            type="number"
            name="bill-amount"
            step="0.01"
            min="0"
            required
            className="pl-7 pr-12 w-full border border-gray-300 dark:border-gray-600 rounded-lg py-2 px-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />

          <select
            name="bill-currency"
            className="absolute right-0 h-full py-0 px-2 bg-transparent text-gray-500 border-none focus:outline-none"
            onChange={updateSymbol}
          >
            <option value="USD" data-symbol="$">$ USD</option>
            <option value="EUR" data-symbol="€">€ EUR</option>
            <option value="GBP" data-symbol="£">£ GBP</option>
            <option value="INR" data-symbol="₹">₹ INR</option>
          </select>
        </div>
      </div>

      {/* Due Date */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Due Date *
        </label>
        <input
          type="date"
          name="bill-due-date"
          required
          className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-lg py-2 px-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        />
      </div>

      {/* Frequency */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Payment Frequency *
        </label>
        <select
          name="bill-frequency"
          required
          className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-lg py-2 px-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        >
          <option value="">Select frequency</option>
          <option>One-time</option>
          <option>Weekly</option>
          <option>Bi-weekly</option>
          <option>Monthly</option>
          <option>Quarterly</option>
          <option>Yearly</option>
        </select>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Notes
        </label>
        <textarea
          name="bill-notes"
          rows="3"
          className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-lg py-2 px-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        ></textarea>
      </div>

      {/* Auto Pay */}
      <div className="flex items-center">
        <input
          id="bill-auto-pay"
          name="bill-auto-pay"
          type="checkbox"
          className="h-4 w-4 text-primary-600 border-gray-300 dark:border-gray-600 rounded"
        />
        <label className="ml-2 text-sm text-gray-700 dark:text-gray-300">
          Enable Auto Pay
        </label>
      </div>

      {/* Buttons */}
      <div className="flex justify-end space-x-3">
        <button
          type="reset"
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700"
        >
          Reset
        </button>

        <button
          type="submit"
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          Add Bill
        </button>
      </div>
    </form>
  );
}
