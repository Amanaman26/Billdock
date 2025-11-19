import { useBills } from "../context/BIllsContext";

export default function StatsCards() {
  const { bills } = useBills();

  const totalBills = bills.length;
  const paidBills = bills.filter((b) => b.status === "paid").length;

  const overdueBills = bills.filter((b) => {
    const date = new Date(b.dueDate);
    return date < new Date() && b.status !== "paid";
  }).length;

  const upcomingBills = bills.filter((b) => {
    const date = new Date(b.dueDate);
    return date > new Date() && b.status !== "paid";
  }).length;

  const cardStyles =
    "bg-white dark:bg-gray-800 border border-white/5 shadow-lg rounded-xl p-6 flex items-center gap-4 w-full";

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-4">
      {/* Total Bills */}
      <div className={cardStyles}>
        <div className="bg-blue-700/20 p-4 rounded-full border border-blue-600/30">
          <svg className="h-7 w-7 text-blue-400" fill="none" stroke="currentColor">
            <path strokeWidth="2" d="M12 8c1.657 0 3-1.12 3-2.5S13.657 3 12 3 9 4.12 9 5.5 10.343 8 12 8z" />
            <path strokeWidth="2" d="M5 21v-2a7 7 0 0114 0v2" />
          </svg>
        </div>

        <div>
          <p className="text-gray-400 text-sm">Total Bills</p>
          <p className="text-3xl font-bold text-white">{totalBills}</p>
        </div>
      </div>

      {/* Paid Bills */}
      <div className={cardStyles}>
        <div className="bg-green-700/20 p-4 rounded-full border border-green-600/30">
          <svg className="h-7 w-7 text-green-400" fill="none" stroke="currentColor">
            <path strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <div>
          <p className="text-gray-400 text-sm">Paid Bills</p>
          <p className="text-3xl font-bold text-white">{paidBills}</p>
        </div>
      </div>

      {/* Overdue Bills */}
      <div className={cardStyles}>
        <div className="bg-red-700/20 p-4 rounded-full border border-red-600/30">
          <svg className="h-7 w-7 text-red-400" fill="none" stroke="currentColor">
            <path strokeWidth="2" d="M12 8v4m0 4h.01M4.93 4.93l14.14 14.14" />
          </svg>
        </div>

        <div>
          <p className="text-gray-400 text-sm">Overdue Bills</p>
          <p className="text-3xl font-bold text-white">{overdueBills}</p>
        </div>
      </div>

      {/* Upcoming Bills */}
      <div className={cardStyles}>
        <div className="bg-yellow-700/20 p-4 rounded-full border border-yellow-600/30">
          <svg className="h-7 w-7 text-yellow-400" fill="none" stroke="currentColor">
            <path strokeWidth="2" d="M12 8v4m0 4h.01" />
            <circle cx="12" cy="12" r="9" strokeWidth="2" />
          </svg>
        </div>

        <div>
          <p className="text-gray-400 text-sm">Upcoming Bills</p>
          <p className="text-3xl font-bold text-white">{upcomingBills}</p>
        </div>
      </div>
    </div>
  );
}
