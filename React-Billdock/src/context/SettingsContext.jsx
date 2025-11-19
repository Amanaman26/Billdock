import { createContext, useContext, useEffect, useState } from "react";

const SettingsContext = createContext();

export const useSettings = () => useContext(SettingsContext);

export default function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    return (
      JSON.parse(localStorage.getItem("settings")) || {
        theme: "system",
        remindersEnabled: true,
        reminderDays: 3
      }
    );
  });

  // ✅ Save settings automatically
  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  // ✅ Helpers to update settings
  const updateSettings = (newSettings) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const toggleReminders = () => {
    setSettings((prev) => ({
      ...prev,
      remindersEnabled: !prev.remindersEnabled,
    }));
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSettings,
        toggleReminders,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}
