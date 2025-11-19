import { useEffect } from "react";
import BillsGrid from "../components/BillsGrid";
import BillModal from "../components/BillModal";
import ConfirmModal from "../components/ConfirmModal";
import ReminderNotification from "../components/ReminderNotification";
import StatsCards from "../components/StatsCards";
import SearchFilterBar from "../components/SearchFilterBar";
import { requireAuth } from "../utils/protectedRoute";
import { useBills } from "../context/BIllsContext";

export default function Dashboard() {
  const {
    bills,
    search,
    setSearch,
    sortType,
    setSortType,
    statusFilter,
    setStatusFilter,
    categoryFilter,
    setCategoryFilter,
    loading,
  } = useBills();

  // 🔒 Protect Route
  useEffect(() => {
    requireAuth();
  }, []);

  // ⏳ If loading bills, show loader
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-white text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-white">

      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-8 pt-20 pb-4">
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-gray-300">
          Welcome back! Here's your bill overview.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-8 mt-6">
        <StatsCards  />
      </div>

      {/* Search + Filters */}
      <div className="max-w-7xl mx-auto px-8 mt-6">
        <SearchFilterBar
          search={search}
          setSearch={setSearch}
          sortType={sortType}
          setSortType={setSortType}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
        />
      </div>

      {/* Bills Grid */}
      <div className="max-w-7xl mx-auto px-8 mt-6 pb-12">
        <BillsGrid />
      </div>

      {/* Modals */}
      <BillModal />
      <ConfirmModal />
      <ReminderNotification />
    </div>
  );
}
