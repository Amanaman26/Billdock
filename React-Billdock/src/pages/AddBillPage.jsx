import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBills } from "../context/BIllsContext";

export default function AddBillPage() {
  const navigate = useNavigate();
  const { addBill } = useBills();

  const [currencySymbol, setCurrencySymbol] = useState("₹");

  // Update currency symbol on dropdown change
  const updateSymbol = (e) => {
    const symbol = e.target.selectedOptions[0].dataset.symbol;
    setCurrencySymbol(symbol);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const newBill = {
      name: form.get("bill-name"),
      category: form.get("bill-category"),
      amount: parseFloat(form.get("bill-amount")),
      currency: form.get("bill-currency"),
      dueDate: form.get("bill-due-date"),
      frequency: form.get("bill-frequency"),
      notes: form.get("bill-notes"),
      autoPay: form.get("bill-auto-pay") === "on",
    };

    await addBill(newBill);
    navigate("/dashboard");
  };

  return (
    <main className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="px-8 pt-20 max-w-7xl mx-auto">

        {/* PAGE HEADER */}
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">
          Add New Bill
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Fill in the details of your bill below.
        </p>

        {/* FORM CARD */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-gray-900/20 dark:bg-gray-800 border border-gray-700 rounded-xl p-8"
        >

          {/* Bill Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Bill Name *
            </label>
            <input
              type="text"
              name="bill-name"
              required
              placeholder="E.g., Electricity Bill"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-white 
                         focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Category *
            </label>
            <select
              name="bill-category"
              required
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-white 
                         focus:ring-2 focus:ring-blue-500"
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
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Amount *
            </label>

            <div className="relative">
              {/* Left Currency Symbol */}
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                {currencySymbol}
              </span>

              {/* Amount Input */}
              <input
                type="number"
                name="bill-amount"
                step="0.01"
                min="0"
                required
                className="w-full pl-8 pr-20 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-white 
                           focus:ring-2 focus:ring-blue-500"
              />

              {/* Currency Selector */}
              <select
                name="bill-currency"
                onChange={updateSymbol}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-800 border-none 
                           text-gray-400 rounded px-2 py-1 focus:ring-0"
              >
                <option value="INR" data-symbol="₹">INR</option>
                <option value="USD" data-symbol="$">USD</option>
                <option value="EUR" data-symbol="€">EUR</option>
                <option value="GBP" data-symbol="£">GBP</option>
              </select>
            </div>
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Due Date *
            </label>
            <input
              type="date"
              name="bill-due-date"
              required
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-white 
                         focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Frequency */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Payment Frequency *
            </label>
            <select
              name="bill-frequency"
              required
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-white 
                         focus:ring-2 focus:ring-blue-500"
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
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Notes
            </label>
            <textarea
              rows="3"
              name="bill-notes"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-white 
                         focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          {/* AutoPay */}
          <div className="flex items-center gap-3">
            <input
              id="bill-auto-pay"
              name="bill-auto-pay"
              type="checkbox"
              className="h-4 w-4 rounded border-gray-600 bg-gray-800 focus:ring-blue-500"
            />
            <label htmlFor="bill-auto-pay" className="text-sm text-gray-300">
              AutoPay Enabled?
            </label>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3 pt-3">
            <button
              type="reset"
              className="px-4 py-2 border border-gray-600 rounded-lg text-gray-300 bg-gray-800 
                         hover:bg-gray-700 transition"
            >
              Reset
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
            >
              Add Bill
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
