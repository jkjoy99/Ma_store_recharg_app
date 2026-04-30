"use client";

import { useState } from "react";

export default function RechargePage() {
  const [mobileNumber, setMobileNumber] = useState("");
  const [operator, setOperator] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Recharge request submitted for ${mobileNumber} (${operator}) with amount ${amount}`);
  };

  const operators = [
    "Grameenphone",
    "Banglalink",
    "Robi",
    "Airtel",
    "Teletalk",
    "Skitto",
  ];

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-100">
        <div className="px-6 py-8 sm:p-10">
          <h1 className="text-3xl font-bold text-[#0B2C6B] mb-2">Mobile Recharge</h1>
          <p className="text-slate-500 mb-8 font-medium">Instantly top up your mobile balance.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="mobile" className="block text-sm font-bold text-[#0B2C6B] mb-2">
                Mobile Number
              </label>
              <input
                type="tel"
                id="mobile"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                required
                className="block w-full border border-slate-200 rounded-xl shadow-sm py-3 px-4 focus:ring-2 focus:ring-[#1E6FDB]/20 focus:border-[#1E6FDB] outline-none transition-all bg-[#F5F7FA]/50 text-slate-900"
                placeholder="017XXXXXXXX"
              />
            </div>

            <div>
              <label htmlFor="operator" className="block text-sm font-bold text-[#0B2C6B] mb-2">
                Operator
              </label>
              <select
                id="operator"
                value={operator}
                onChange={(e) => setOperator(e.target.value)}
                required
                className="block w-full border border-slate-200 rounded-xl shadow-sm py-3 px-4 focus:ring-2 focus:ring-[#1E6FDB]/20 focus:border-[#1E6FDB] outline-none transition-all bg-[#F5F7FA]/50 text-slate-900"
              >
                <option value="">Select Operator</option>
                {operators.map((op) => (
                  <option key={op} value={op}>
                    {op}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="amount" className="block text-sm font-bold text-[#0B2C6B] mb-2">
                Amount
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1E6FDB] font-bold">৳</span>
                <input
                  type="number"
                  id="amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                  className="block w-full border border-slate-200 rounded-xl shadow-sm py-3 pl-8 pr-4 focus:ring-2 focus:ring-[#1E6FDB]/20 focus:border-[#1E6FDB] outline-none transition-all bg-[#F5F7FA]/50 text-slate-900 font-bold"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg shadow-blue-200 text-base font-bold text-white bg-[#1E6FDB] hover:bg-[#4DA3FF] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E6FDB] transition-all active:scale-[0.98]"
              >
                Submit Recharge
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
