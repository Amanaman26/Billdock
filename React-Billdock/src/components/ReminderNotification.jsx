import { useSettings } from "../context/SettingsContext";
import { useBills } from "../context/BIllsContext";
import { useEffect, useState } from "react";
import { formatDate } from "../utils/format";

export default function ReminderNotification() {
  const { settings } = useSettings();
  const { bills } = useBills();

  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!settings?.remindersEnabled) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const reminderDate = new Date(today);
    reminderDate.setDate(today.getDate() + settings.reminderDays);

    const dueBills = bills.filter((b) => {
      const d = new Date(b.due_date);
      d.setHours(0, 0, 0, 0);
      return d.getTime() === reminderDate.getTime();
    });

    if (dueBills.length > 0) {
      const names = dueBills.map((b) => b.title).join(", ");

      setMessage(
        `${names} ${
          dueBills.length > 1 ? "are" : "is"
        } due in ${settings.reminderDays} day(s) on ${formatDate(reminderDate)}`
      );

      setShow(true);
      setTimeout(() => setShow(false), 10000);
    }
  }, [bills, settings]);

  if (!show) return null;

  return (
    <div className="fixed bottom-4 right-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-80 border-l-4 border-yellow-500">
        <div className="p-4 flex items-start">
          <div className="text-yellow-500">⚠</div>

          <div className="ml-3 flex-1">
            <p className="font-medium text-gray-900 dark:text-white">Upcoming Bill</p>
            <p className="text-sm text-gray-500 dark:text-gray-300">{message}</p>
          </div>

          <button
            className="ml-4 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            onClick={() => setShow(false)}
          >
            ✖
          </button>
        </div>
      </div>
    </div>
  );
}
