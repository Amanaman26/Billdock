import { useState } from "react";

export default function SearchFilterBar({
  search,
  setSearch,
  sortType,
  setSortType,
  statusFilter,
  setStatusFilter,
  categoryFilter,
  setCategoryFilter,
  minAmount,
  setMinAmount,
  maxAmount,
  setMaxAmount,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
}) {
  const [showFilter, setShowFilter] = useState(false);

  const clearFilters = () => {
    setCategoryFilter("");
    setStatusFilter("");
    setMinAmount("");
    setMaxAmount("");
    setStartDate("");
    setEndDate("");
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4">

      {/* SEARCH */}
      <input
        type="text"
        placeholder="🔍 Search bills..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-72 px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-600 focus:ring focus:ring-blue-500"
      />

      {/* SORT + FILTER */}
      <div className="flex items-center gap-4">

        {/* SORT */}
        <select
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
          className="px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-600"
        >
          <option value="dueDateAsc">Sort by Due Date (Asc)</option>
          <option value="dueDateDesc">Sort by Due Date (Desc)</option>
        </select>

        {/* FILTER BUTTON */}
        <button
          className="px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white hover:bg-gray-700 flex items-center gap-2"
          onClick={() => setShowFilter(true)}
        >
          ⚙ Filter
        </button>
      </div>

      {/* FILTER POPUP */}
      {showFilter && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50"
          onClick={() => setShowFilter(false)}
        >
          <div
            className="bg-[#0f172a] p-6 rounded-lg w-80 border border-white/10 text-white z-50"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold mb-4">Filter Bills</h2>

            {/* CATEGORY */}
            <label className="text-sm">Category</label>
            <input
              type="text"
              className="w-full bg-gray-800 border border-gray-600 rounded p-2 mb-3"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            />

            {/* STATUS (FIXED: pending = unpaid) */}
            <label className="text-sm">Status</label>
            <select
              className="w-full bg-gray-800 border border-gray-600 rounded p-2 mb-3"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All</option>
              <option value="paid">Paid</option>
              <option value="pending">Unpaid</option> {/* FIXED */}
            </select>

            {/* AMOUNT RANGE */}
            <div className="flex gap-3">
              <input
                type="number"
                placeholder="Min"
                className="w-full bg-gray-800 border border-gray-600 rounded p-2"
                value={minAmount}
                onChange={(e) => setMinAmount(e.target.value)}
              />
              <input
                type="number"
                placeholder="Max"
                className="w-full bg-gray-800 border border-gray-600 rounded p-2"
                value={maxAmount}
                onChange={(e) => setMaxAmount(e.target.value)}
              />
            </div>

            {/* DATE RANGE */}
            <div className="mt-3">
              <label className="text-sm">Due Date Between</label>
              <input
                type="date"
                className="w-full bg-gray-800 border border-gray-600 rounded p-2 mt-1"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
              <input
                type="date"
                className="w-full bg-gray-800 border border-gray-600 rounded p-2 mt-2"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>

            {/* BUTTONS */}
            <div className="flex justify-between mt-5">
              <button
                onClick={clearFilters}
                className="px-3 py-2 bg-gray-700 rounded hover:bg-gray-600"
              >
                Clear
              </button>

              <button
                onClick={() => setShowFilter(false)}
                className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
