import { useState } from "react";
import { useBills } from "../context/BIllsContext";

export default function SettingsPage() {
  const { bills, setBills } = useBills();

  const [theme, setTheme] = useState("dark");
  const [reminders, setReminders] = useState(true);
  const [daysBefore, setDaysBefore] = useState("1");

  // ✅ Export Bills Data
  const exportData = () => {
    const dataStr = JSON.stringify(bills, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "billdock-data.json";
    link.click();
  };

  // ✅ Import Bills Data
  const importData = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const jsonData = JSON.parse(event.target.result);
        setBills(jsonData);
        alert("Data imported successfully!");
      } catch {
        alert("Invalid file!");
      }
    };
    reader.readAsText(file);
  };

  // ✅ Reset All Bills
  const resetAll = () => {
    if (confirm("Are you sure you want to delete ALL your bills?")) {
      setBills([]);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-white">
      <div className="px-8 pt-20 max-w-7xl mx-auto">

        {/* ✅ PAGE HEADER */}
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-white mb-2">Settings</h1>
        <p className="mt-2 text-gray-300">
          Configure your BillDock preferences.
        </p>

        {/* ✅ MAIN BOX */}
        <div className="bg-gray-50 dark:bg-gray-800 mt-10 p-8 rounded-xl shadow-xl space-y-10">

          {/* ✅ Appearance */}
          <section>
            <h2 className="text-2xl font-semibold">Appearance</h2>

            <div className="mt-4">
              <p className="text-gray-300 mb-2">Theme</p>

              <div className="flex gap-4">
                {["Light", "Dark", "System"].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setTheme(mode.toLowerCase())}
                    className={`px-5 py-2 rounded-lg border ${
                      theme === mode.toLowerCase()
                        ? "bg-blue-600 border-blue-600 text-white"
                        : "border-gray-500 text-gray-300"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* ✅ Notifications */}
          <section>
            <h2 className="text-2xl font-semibold">Notifications</h2>

            <div className="mt-4">
              <p className="font-semibold">Bill Reminders</p>
              <p className="text-gray-400 mb-4">
                Receive notifications before bills are due
              </p>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={reminders}
                  onChange={() => setReminders(!reminders)}
                  className="h-5 w-5 accent-blue-600"
                />
                <span className="text-gray-300">Enable reminders</span>
              </label>

              <div className="mt-6">
                <p className="mb-2">Days Before Due Date</p>
                <select
                  value={daysBefore}
                  onChange={(e) => setDaysBefore(e.target.value)}
                  className="w-full md:w-80 bg-[#0f172a] border border-gray-600 rounded-lg p-2 text-gray-300"
                >
                  <option value="1">1 day before</option>
                  <option value="2">2 days before</option>
                  <option value="3">3 days before</option>
                  <option value="7">1 week before</option>
                </select>
              </div>
            </div>
          </section>

          {/* ✅ Data Management */}
          <section>
            <h2 className="text-2xl font-semibold">Data Management</h2>

            {/* Export Button */}
            <div className="mt-6">
              <button
                onClick={exportData}
                className="px-5 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                Export Data
              </button>
              <p className="text-gray-400 mt-1">
                Download all your bills as a JSON file
              </p>
            </div>

            {/* Import Button */}
            <div className="mt-6">
              <label className="px-5 py-3 rounded-lg bg-gray-600 hover:bg-gray-700 cursor-pointer inline-block">
                Import Data
                <input
                  type="file"
                  accept="application/json"
                  onChange={importData}
                  className="hidden"
                />
              </label>
              <p className="text-gray-400 mt-1">
                Upload a previously exported JSON file
              </p>
            </div>

            {/* Reset Button */}
            <div className="mt-6">
              <button
                onClick={resetAll}
                className="px-5 py-3 rounded-lg bg-red-600 text-white hover:bg-red-700"
              >
                Reset All Data
              </button>
              <p className="text-gray-400 mt-1">
                Remove all your bill history. This action cannot be undone.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
