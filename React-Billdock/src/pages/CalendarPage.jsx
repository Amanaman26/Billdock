import { useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth,
} from "date-fns";
import { useBills } from "../context/BIllsContext";

export default function CalendarPage() {
  const { bills } = useBills();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const resetToday = () => setCurrentMonth(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const weekStart = startOfWeek(monthStart);
  const weekEnd = endOfWeek(monthEnd);

  const rows = [];
  let days = [];
  let day = weekStart;

  while (day <= weekEnd) {
    for (let i = 0; i < 7; i++) {
      const formattedDay = format(day, "d");

      // FIXED: Use bill.dueDate instead of bill.due_date
      const dayBills = bills.filter(
        (bill) =>
          format(new Date(bill.dueDate), "yyyy-MM-dd") ===
          format(day, "yyyy-MM-dd")
      );

      days.push(
        <div
          key={day}
          className={`border border-gray-700 h-32 p-2 rounded-lg transition bg-[#0f172a]
          ${!isSameMonth(day, monthStart) ? "opacity-40" : ""}`}
        >
          <div className="text-sm text-gray-300">{formattedDay}</div>

          <div className="mt-1 space-y-1">
            {dayBills.slice(0, 2).map((bill, i) => (
              <div
                key={i}
                className="text-xs bg-blue-500/30 border border-blue-700 px-2 py-[2px] rounded-md text-blue-300 truncate"
              >
                {/* FIXED: name instead of title */}
                {bill.name}
              </div>
            ))}
            {dayBills.length > 2 && (
              <div className="text-xs text-gray-400">
                +{dayBills.length - 2} more
              </div>
            )}
          </div>
        </div>
      );

      day = addDays(day, 1);
    }

    rows.push(
      <div key={day} className="grid grid-cols-7 gap-3 mb-3">
        {days}
      </div>
    );
    days = [];
  }

  // FIX UPCOMING LIST
  const upcomingBills = bills
    .filter((bill) => {
      const billDate = new Date(bill.dueDate);
      const today = new Date();
      const next30 = addDays(today, 30);
      return billDate >= today && billDate <= next30;
    })
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 text-white px-8 max-w-7xl mx-auto">

      <h1 className="text-3xl font-semibold tracking-tight mt-20">Calendar View</h1>
      <p className="text-gray-300 mt-2 mb-10">See all your upcoming bills in calendar format.</p>

      <div className="bg-gray-50 dark:bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-xl">

        <div className="flex justify-between items-center mb-6">
          <button onClick={prevMonth} className="px-4 py-2 bg-[#0c1324] hover:bg-[#111a31] rounded-lg">
            ←
          </button>

          <h2 className="text-2xl font-semibold">
            {format(currentMonth, "MMMM yyyy")}
          </h2>

          <div className="flex gap-3">
            <button onClick={resetToday} className="px-4 py-2 bg-[#0c1324] hover:bg-[#111a31] rounded-lg">
              Today
            </button>
            <button onClick={nextMonth} className="px-4 py-2 bg-[#0c1324] hover:bg-[#111a31] rounded-lg">
              →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 text-center py-3 mb-3 bg-[#0c1324] rounded-lg">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="text-gray-300 font-semibold">
              {d}
            </div>
          ))}
        </div>

        {rows}
      </div>

      <div className="mt-16">
        <h2 className="text-3xl font-bold mb-4">Upcoming Bills</h2>

        {upcomingBills.length === 0 ? (
          <p className="text-gray-400">No upcoming bills for next 30 days.</p>
        ) : (
          <div className="space-y-4">
            {upcomingBills.map((bill) => (
              <div
                key={bill.id}
                className="bg-gray-50 dark:bg-gray-800 border border-gray-700 p-4 rounded-lg flex justify-between items-center hover:bg-[#111a31]"
              >
                <div>
                  {/* FIXED: name instead of title */}
                  <h3 className="text-xl font-semibold">{bill.name}</h3>
                  <p className="text-gray-400">
                    {/* FIXED: dueDate instead of due_date */}
                    Due: {format(new Date(bill.dueDate), "dd MMM yyyy")}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-400">₹{bill.amount}</p>
                  <p className="text-gray-400">{bill.category || "Bill"}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
