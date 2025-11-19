import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import SettingsProvider from "./context/SettingsContext";
import { BillsProvider } from "./context/BIllsContext";


// GLOBAL UI
import Navbar from "./components/Navbar";

// PAGES
import Homepage from "./pages/Homepage";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Dashboard from "./pages/Dashboard";
import CalendarPage from "./pages/CalendarPage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";
import AddBillPage from "./pages/AddBillPage";


// ✅ Layout wrapper
function AppLayout() {
  const location = useLocation();

  // Routes where NAVBAR should NOT show
  const noNavbarRoutes = ["/", "/login", "/signup"];

  const hideNavbar = noNavbarRoutes.includes(location.pathname);

  return (
    <>
      {/* ✅ NAVBAR only on main pages */}
      {!hideNavbar && <Navbar />}

      {/* ✅ Page routing */}
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/add-bill" element={<AddBillPage />} />

      </Routes>
    </>
  );
}


// ✅ Root wrapper
export default function App() {
  return (
    <BrowserRouter>
      <SettingsProvider>
        <BillsProvider>
          <AppLayout />
        </BillsProvider>
      </SettingsProvider>
    </BrowserRouter>
  );
}
