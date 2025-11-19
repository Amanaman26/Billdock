import { useBills } from "../context/BIllsContext";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { formatDate } from "../utils/format";

export default function ReportsPage() {
  const { bills } = useBills();

  // ✅ Spending by Category (Pie Chart Data)
  const categoryTotals = bills.reduce((acc, bill) => {
    acc[bill.category] = (acc[bill.category] || 0) + bill.amount;
    return acc;
  }, {});

  const pieData = Object.entries(categoryTotals).map(([category, amount]) => ({
    name: category,
    value: amount,
  }));

  const COLORS = [
    "#4f46e5",
    "#22c55e",
    "#fbbf24",
    "#ef4444",
    "#06b6d4",
    "#a855f7",
    "#14b8a6",
  ];

  // ✅ Monthly Bar Chart Data
  const monthlyTotals = bills.reduce((acc, bill) => {
    const month = new Date(bill.dueDate).toLocaleString("en-US", {
      month: "short",
      year: "numeric",
    });
    acc[month] = (acc[month] || 0) + bill.amount;
    return acc;
  }, {});

  const barData = Object.entries(monthlyTotals).map(([month, total]) => ({
    month,
    total,
  }));

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-white">
      <div className="px-8 pt-20 max-w-7xl mx-auto">

        {/* ✅ PAGE HEADING */}
        <h1 className="text-3xl font-semibold tracking-tight">Reports</h1>
        <p className="mt-2 text-gray-300">
          Visualize your bill payments and spending patterns.
        </p>

        {/* ✅ CHARTS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">

          {/* ✅ PIE CHART */}
          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-xl">
            <h2 className="text-xl font-semibold mb-4">
              Spending by Category
            </h2>

            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  innerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((_, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            {/* ✅ Legend */}
            <div className="mt-4 space-y-2">
              {pieData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span
                    className="inline-block w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  ></span>
                  <span className="text-gray-300">
                    {entry.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ✅ BAR CHART */}
          <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-xl">
            <h2 className="text-xl font-semibold mb-4">Monthly Totals</h2>

            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={barData}>
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="total" fill="#3b82f6" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* ✅ PAYMENT HISTORY TABLE */}
        <div className="mt-10 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-xl">
          <h2 className="text-2xl font-semibold mb-4">Bill Payment History</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 dark:bg-gray-900 text-gray-300">
                <tr>
                  <th className="px-4 py-3">Bill</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Due Date</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {bills.map((bill) => (
                  <tr
                    key={bill.id}
                    className="border-b border-gray-700/40 hover:bg-gray-700/20"
                  >
                    <td className="px-4 py-3">{bill.name}</td>
                    <td className="px-4 py-3">{bill.category}</td>
                    <td className="px-4 py-3">
                      {bill.currency} {bill.amount.toFixed(2)}
                    </td>
                    <td className="px-4 py-3">{formatDate(bill.dueDate)}</td>

                    {/* ✅ STATUS BADGE */}
                    <td className="px-4 py-3">
                      {bill.status === "paid" ? (
                        <span className="bg-green-200 text-green-900 px-3 py-1 rounded-full text-sm">
                          Paid
                        </span>
                      ) : (
                        <span className="bg-yellow-200 text-yellow-900 px-3 py-1 rounded-full text-sm">
                          Pending
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
