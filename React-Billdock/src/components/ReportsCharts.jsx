import { useEffect, useRef } from "react";
import { useBills } from "../context/BIllsContext";
import Chart from "chart.js/auto";

export default function ReportsCharts() {
  const { bills } = useBills();

  const categoryChartRef = useRef(null);
  const monthlyChartRef = useRef(null);

  useEffect(() => {
    if (!bills.length) return;

    /** ✅ CATEGORY CHART */
    const categories = {};
    bills.forEach((b) => {
      categories[b.category] = (categories[b.category] || 0) + b.amount;
    });

    const catChart = new Chart(categoryChartRef.current, {
      type: "doughnut",
      data: {
        labels: Object.keys(categories),
        datasets: [
          {
            data: Object.values(categories),
            backgroundColor: [
              "#3b82f6","#10b981","#f59e0b","#ef4444","#8b5cf6",
              "#ec4899","#14b8a6","#f97316","#6b7280","#84cc16",
            ],
          },
        ],
      },
      options: { cutout: "70%" },
    });

    /** ✅ MONTHLY CHART */
    const monthly = {};
    bills.forEach((bill) => {
      const d = new Date(bill.dueDate);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
        2,
        "0"
      )}`;
      monthly[key] = (monthly[key] || 0) + bill.amount;
    });

    const sortedMonths = Object.keys(monthly).sort();
    const monthLabels = sortedMonths.map((m) => {
      const [y, mm] = m.split("-");
      return `${new Date(y, mm - 1).toLocaleString("default", {
        month: "short",
      })} ${y}`;
    });

    const monthlyChart = new Chart(monthlyChartRef.current, {
      type: "bar",
      data: {
        labels: monthLabels,
        datasets: [
          {
            data: sortedMonths.map((m) => monthly[m]),
            backgroundColor: "#3b82f6",
          },
        ],
      },
    });

    return () => {
      catChart.destroy();
      monthlyChart.destroy();
    };
  }, [bills]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

      {/* ✅ Category Chart */}
      <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow h-96">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
          Spending by Category
        </h2>
        <canvas ref={categoryChartRef} className="mt-4 h-72" />
      </div>

      {/* ✅ Monthly Chart */}
      <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow h-96">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
          Monthly Spending
        </h2>
        <canvas ref={monthlyChartRef} className="mt-4 h-72" />
      </div>
    </div>
  );
}
