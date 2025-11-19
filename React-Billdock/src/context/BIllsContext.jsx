import { createContext, useContext, useEffect, useState } from "react";
import {
  getBills,
  addBill as addBillApi,
  deleteBill as deleteBillApi,
  updateBillApi,
} from "../utils/billsApi";

const BillsContext = createContext();

export function BillsProvider({ children }) {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  // ------- FILTER STATES -------
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("dueDateAsc");

  const [statusFilter, setStatusFilter] = useState("");     // "" means ALL
  const [categoryFilter, setCategoryFilter] = useState(""); // "" means ALL

  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // ------- LOAD BILLS -------
  async function loadBills() {
    try {
      const data = await getBills();
      const list = data?.bills || [];

      const normalized = list.map((bill) => ({
        id: bill.id,
        name: bill.title,
        category: bill.category,
        amount: Number(bill.amount),
        currency: "INR",
        dueDate: bill.due_date,
        status: bill.status ? bill.status.toLowerCase() : "pending",
      }));

      setBills(normalized);
    } catch (err) {
      console.error("Bill fetch error:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    loadBills();
  }, []);

  // ------- CRUD -------

  async function addBill(bill) {
    await addBillApi(bill.name, bill.amount, bill.dueDate, bill.category);
    loadBills();
  }

  async function deleteBill(id) {
    await deleteBillApi(id);
    loadBills();
  }

  async function updateBill(bill, updates) {
    await updateBillApi(bill.id, {
      status: updates.status || bill.status,
      title: bill.name,
      amount: bill.amount,
      due_date: bill.dueDate,
      category: bill.category,
    });

    loadBills();
  }

  // ------- MAIN FILTER FUNCTION (FULLY FIXED) -------
  function getFilteredBills() {
    let list = [...bills];

    // SEARCH
    if (search.trim() !== "") {
      list = list.filter((b) =>
        b.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // STATUS ("" means ALL)
    if (statusFilter !== "" && statusFilter !== "all") {
      if (statusFilter === "pending") {
        // unpaid = everything that is NOT paid
        list = list.filter((b) => b.status !== "paid");
      } else {
        list = list.filter((b) => b.status === statusFilter);
      }
    }

    // CATEGORY ("" means ALL)
    if (categoryFilter !== "" && categoryFilter !== "all") {
      list = list.filter((b) => b.category === categoryFilter);
    }

    // AMOUNT FILTERS
    if (minAmount !== "" && !isNaN(minAmount)) {
      list = list.filter((b) => b.amount >= Number(minAmount));
    }

    if (maxAmount !== "" && !isNaN(maxAmount)) {
      list = list.filter((b) => b.amount <= Number(maxAmount));
    }

    // DATE RANGE
    if (startDate) {
      const s = new Date(startDate);
      list = list.filter((b) => new Date(b.dueDate) >= s);
    }

    if (endDate) {
      const e = new Date(endDate);
      list = list.filter((b) => new Date(b.dueDate) <= e);
    }

    // SORTING
    list.sort((a, b) => {
      const d1 = new Date(a.dueDate);
      const d2 = new Date(b.dueDate);

      if (sortType === "dueDateAsc") return d1 - d2;
      if (sortType === "dueDateDesc") return d2 - d1;

      return 0;
    });

    return list;
  }

  return (
    <BillsContext.Provider
      value={{
        bills,
        loading,

        // Filters
        search,
        setSearch,
        sortType,
        setSortType,
        statusFilter,
        setStatusFilter,
        categoryFilter,
        setCategoryFilter,

        minAmount,
        setMinAmount,
        maxAmount,
        setMaxAmount,

        startDate,
        setStartDate,
        endDate,
        setEndDate,

        // CRUD
        addBill,
        deleteBill,
        updateBill,

        // Filter fn
        getFilteredBills,
        loadBills,
      }}
    >
      {children}
    </BillsContext.Provider>
  );
}

export function useBills() {
  return useContext(BillsContext);
}
