// src/components/UpcomingBills.jsx
import { format } from "date-fns";

export default function UpcomingBills({ bills }) {
  // sort by nearest due date
  const upcoming = [...bills]
    .filter(b => new Date(b.dueDate) >= new Date())
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5); // show only 5 items like original

  return (
    <div className="mt-14">
      <h2 className="text-xl font-semibold text-white mb-4">
        Upcoming Bills
      </h2>

      {upcoming.length === 0 && (
        <p className="text-gray-400">No upcoming bills.</p>
      )}

      <ul className="space-y-3">
        {upcoming.map(bill => (
          <li
            key={bill.id}
            className="flex justify-between items-center border-b border-gray-700 pb-2"
          >
            <span className="text-gray-200">{bill.name}</span>

            <span className="text-gray-400 text-sm">
              {format(new Date(bill.dueDate), "dd MMM yyyy")}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
