"use client";

import { useState } from "react";

export default function PayBillPage() {
  const [billType, setBillType] = useState("Electricity Bill");
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Bill payment request: ${billType} for Account ${accountNumber} with amount ${amount}`);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-100">
        <div className="px-6 py-8 sm:p-10">
          <h1 className="text-3xl font-bold text-[#0B2C6B] mb-2">Pay Bill</h1>
          <p className="text-slate-500 mb-8 font-medium">Quickly pay your utility bills online.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="billType" className="block text-sm font-bold text-[#0B2C6B] mb-2">
                Bill Type
              </label>
              <select
                id="billType"
                value={billType}
                onChange={(e) => setBillType(e.target.value)}
                required
                className="block w-full border border-slate-200 rounded-xl shadow-sm py-3 px-4 focus:ring-2 focus:ring-[#1E6FDB]/20 focus:border-[#1E6FDB] outline-none transition-all bg-[#F5F7FA]/50 text-slate-900"
              >
                <option value="Electricity Bill">Electricity Bill</option>
                <option value="WiFi Bill">WiFi Bill</option>
              </select>
            </div>

            <div>
              <label htmlFor="account" className="block text-sm font-bold text-[#0B2C6B] mb-2">
                Account Number / Bill ID
              </label>
              <input
                type="text"
                id="account"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                required
                className="block w-full border border-slate-200 rounded-xl shadow-sm py-3 px-4 focus:ring-2 focus:ring-[#1E6FDB]/20 focus:border-[#1E6FDB] outline-none transition-all bg-[#F5F7FA]/50 text-slate-900"
                placeholder="Enter Account Number or Bill ID"
              />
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

            <div>
              <label htmlFor="screenshot" className="block text-sm font-bold text-[#0B2C6B] mb-2">
                Optional Screenshot
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-200 border-dashed rounded-xl bg-[#F5F7FA]/50 hover:bg-[#F5F7FA] transition-colors">
                <div className="space-y-1 text-center">
                  <svg className="mx-auto h-12 w-12 text-[#1E6FDB]" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex text-sm text-slate-600">
                    <label htmlFor="screenshot" className="relative cursor-pointer bg-transparent rounded-md font-bold text-[#1E6FDB] hover:text-[#4DA3FF] focus-within:outline-none">
                      <span>Upload a file</span>
                      <input id="screenshot" name="screenshot" type="file" className="sr-only" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-slate-500">PNG, JPG up to 10MB</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg shadow-blue-200 text-base font-bold text-white bg-[#1E6FDB] hover:bg-[#4DA3FF] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E6FDB] transition-all active:scale-[0.98]"
              >
                Submit Payment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
