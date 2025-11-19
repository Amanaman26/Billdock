import { useState } from "react";
import { useBills } from "../context/BIllsContext";
import BillModal from "./BillModal";

export default function CalendarView() {
  const { bills } = useBills();

  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedBill, setSelectedBill] = useState(null);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const getBillsForDate = (dateStr) => {
    return bills.filter((bill) => {
      const d = new Date(bill.dueDate);
      return (
        d.getFullYear() === parseInt(dateStr.split("-")[0]) &&
        d.getMonth() + 1 === parseInt(dateStr.split("-")[1]) &&
        d.getDate() === parseInt(dateStr.split("-")[2])
      );
    });
  };

  const renderDays = () => {
    const days = [];
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Empty cells
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div
          key={"e" + i}
          className="h-24 bg-[#111a2e] border border-[#1b243a] rounded-md"
        />
      );
    }

    // Actual days
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(
        d
      ).padStart(2, "0")}`;

      const billsToday = getBillsForDate(dateStr);
      const isToday =
        d === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear();

      days.push(
        <div
          key={d}
          className={`h-24 border border-[#1b243a] p-2 rounded-md cursor-pointer bg-[#111a2e] hover:bg-[#1b243a] transition-colors duration-200 ${
            isToday ? "ring-2 ring-blue-500" : ""
          }`}
          onClick={() => setSelectedDate(dateStr)}
        >
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-300">{d}</span>
            {billsToday.length > 0 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100/20 text-blue-400">
                {billsToday.length}
              </span>
            )}
          </div>

          <div className="mt-1 overflow-y-auto h-16">
            {billsToday.slice(0, 3).map((bill) => (
              <p
                key={bill.id}
                className="text-xs truncate text-gray-300"
              >
                {bill.name} ({bill.currency}{bill.amount})
              </p>
            ))}
          </div>
        </div>
      );
    }

    return days;
  };

  const billsOnSelectedDate = selectedDate ? getBillsForDate(selectedDate) : [];

  return (
    <main className="min-h-screen bg-[#0c1424] text-white pt-24 -mt-4">

      <div className="max-w-6xl mx-auto px-8">


        {/* ✅ Page Header */}
        <div className="pb-4">
          <h1 className="text-3xl font-bold tracking-tight">Calendar View</h1>
          <p className="mt-1 text-gray-300 text-base">
            See all your upcoming bills in calendar format.
          </p>
        </div>

        {/* ✅ Calendar Card */}
        <div className="bg-[#111a2e]/95
 border border-[#1b243a] rounded-xl shadow-lg p-6 mt-4 transition-colors duration-200">
          <div className="flex justify-between items-center mb-6">
            <button
              className="px-3 py-1 rounded-md bg-[#16233a] text-gray-200 hover:bg-[#1b2a45] transition"
              onClick={() => setMonth((m) => (m === 0 ? 11 : m - 1))}
            >
              ←
            </button>

            <h2 className="text-lg font-semibold text-gray-100">
              {monthNames[month]} {year}
            </h2>

            <button
              className="px-3 py-1 rounded-md bg-[#16233a] text-gray-200 hover:bg-[#1b2a45] transition"
              onClick={() => setMonth((m) => (m === 11 ? 0 : m + 1))}
            >
              →
            </button>
          </div>

          {/* ✅ Calendar Grid */}
          <div className="grid grid-cols-7 gap-2 text-center font-medium">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div
                key={d}
                className="text-gray-400 text-sm font-semibold py-1"
              >
                {d}
              </div>
            ))}
            {renderDays()}
          </div>
        </div>

        {/* ✅ Bills Sidebar (Right Side in Desktop View) */}
        {selectedDate && (
          <div className="mt-8 bg-[#111a2e] border border-[#1b243a] p-6 rounded-xl shadow transition-colors duration-200">
            <h2 className="text-lg font-semibold text-gray-100">
              Bills on {selectedDate}
            </h2>

            <div className="mt-4 space-y-3">
              {billsOnSelectedDate.length === 0 ? (
                <p className="text-gray-400">No bills for this date.</p>
              ) : (
                billsOnSelectedDate.map((bill) => (
                  <div
                    key={bill.id}
                    className="p-3 bg-[#16233a] border border-[#1b243a] rounded-md cursor-pointer hover:bg-[#1b2a45] transition"
                    onClick={() => setSelectedBill(bill.id)}
                  >
                    <p className="font-medium text-gray-100">{bill.name}</p>
                    <p className="text-sm text-gray-400">
                      {bill.currency}
                      {bill.amount}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ✅ Modal */}
        {selectedBill && (
          <BillModal billId={selectedBill} close={() => setSelectedBill(null)} />
        )}
      </div>
    </main>
  );
}
