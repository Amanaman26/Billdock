import { useBills } from "../context/BIllsContext";
import BillCard from "./BillCard";

export default function BillsGrid() {
  const { getFilteredBills } = useBills();
  const bills = getFilteredBills();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {bills.length === 0 ? (
        <p className="text-gray-400 text-center col-span-3">No bills found.</p>
      ) : (
        bills.map((bill) => <BillCard key={bill.id} bill={bill} />)
      )}
    </div>
  );
}
