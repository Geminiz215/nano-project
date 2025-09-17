"use client";

import { useEffect, useState } from "react";

interface Transaction {
  msisdn: string;
  date: string;
  time: string;
  trxId: string;
  item: string;
  code: string;
  status: "Success" | "Failed";
}

// Bentuk data asli dari API (sebelum di-map ke Transaction)
interface ApiTransaction {
  phone: string;
  transactionDate: string;
  transactionId: string;
  product: string;
  voucher?: string;
  transactionStatus: string; // "0" atau "1"
}

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Success" | "Failed"
  >("All");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    async function fetchData() {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "10",
        order: sortOrder,
      });
      if (statusFilter !== "All") params.append("status", statusFilter);

      const res = await fetch(`/api/items?${params.toString()}`);
      const data: { data: ApiTransaction[] } = await res.json();

      setTransactions(
        data.data.map(
          (trx): Transaction => ({
            msisdn: trx.phone,
            date: new Date(trx.transactionDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            }),
            time: new Date(trx.transactionDate).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            trxId: trx.transactionId,
            item: trx.product,
            code: trx.voucher ?? "-",
            status: trx.transactionStatus === "0" ? "Failed" : "Success",
          })
        )
      );
    }
    fetchData();
  }, [page, statusFilter, sortOrder]);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-semibold text-black">Welcome, Bejo</h1>
          <p className="text-sm text-gray-500">
            {new Date().toLocaleDateString("en-US", {
              weekday: "short",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
        <div className="flex gap-3">
          {/* Dropdown Filter Status */}
          <select
            className="px-4 py-2 rounded-lg border text-gray-600 bg-gray-50 hover:bg-gray-100"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "All" | "Success" | "Failed")
            }
          >
            <option value="All">All Status</option>
            <option value="Success">Success</option>
            <option value="Failed">Failed</option>
          </select>

          {/* Dropdown Sort */}
          <select
            className="px-4 py-2 rounded-lg border text-gray-600 bg-gray-50 hover:bg-gray-100"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
          >
            <option value="desc">Newest (Desc)</option>
            <option value="asc">Oldest (Asc)</option>
          </select>

          <button className="px-4 py-2 rounded-lg border text-gray-600 bg-gray-50 hover:bg-gray-100">
            Exports
          </button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="mt-8 bg-white shadow rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-6 py-3 text-left">MSISDN</th>
              <th className="px-6 py-3 text-left">Date</th>
              <th className="px-6 py-3 text-left">TrxID</th>
              <th className="px-6 py-3 text-left">Item Name</th>
              <th className="px-6 py-3 text-left">Code Voucher</th>
              <th className="px-6 py-3 text-left">Trx_Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {transactions.map((trx, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-gray-700">
                  <p>{trx.msisdn}</p>
                  <p className="text-xs text-gray-500">Payment</p>
                </td>
                <td className="px-6 py-4 text-gray-700">
                  {trx.date}
                  <p className="text-xs text-gray-500">At {trx.time}</p>
                </td>
                <td className="px-6 py-4 font-medium text-gray-800">
                  {trx.trxId}
                </td>
                <td className="px-6 py-4 text-gray-700">{trx.item}</td>
                <td className="px-6 py-4 text-gray-700">{trx.code}</td>
                <td className="px-6 py-4">
                  {trx.status === "Success" ? (
                    <span className="text-green-600 font-medium">
                      {trx.status}
                    </span>
                  ) : (
                    <span className="text-red-600 font-medium">
                      {trx.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-6 gap-4">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-4 py-2 rounded-lg border text-gray-600 bg-gray-50 hover:bg-gray-100 disabled:opacity-50"
        >
          Prev
        </button>
        <span className="px-2 py-2">Page {page}</span>
        <button
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 rounded-lg border text-gray-600 bg-gray-50 hover:bg-gray-100"
        >
          Next
        </button>
      </div>
    </div>
  );
}
