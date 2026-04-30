"use client";

import { useState } from "react";

export default function TransferPage() {
  const [transferType, setTransferType] = useState("bKash to Nagad");
  const [senderNumber, setSenderNumber] = useState("");
  const [receiverNumber, setReceiverNumber] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Transfer request: ${transferType} from ${senderNumber} to ${receiverNumber} for amount ${amount}`);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-100">
        <div className="px-6 py-8 sm:p-10">
          <h1 className="text-3xl font-bold text-[#0B2C6B] mb-2">Balance Transfer</h1>
          <p className="text-slate-500 mb-8 font-medium">Safe and fast transfer between wallets.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="transferType" className="block text-sm font-bold text-[#0B2C6B] mb-2">
                Transfer Type
              </label>
              <select
                id="transferType"
                value={transferType}
                onChange={(e) => setTransferType(e.target.value)}
                required
                className="block w-full border border-slate-200 rounded-xl shadow-sm py-3 px-4 focus:ring-2 focus:ring-[#1E6FDB]/20 focus:border-[#1E6FDB] outline-none transition-all bg-[#F5F7FA]/50 text-slate-900"
              >
                <option value="bKash to Nagad">bKash → Nagad</option>
                <option value="Nagad to bKash">Nagad → bKash</option>
              </select>
            </div>

            <div>
              <label htmlFor="sender" className="block text-sm font-bold text-[#0B2C6B] mb-2">
                Sender Number
              </label>
              <input
                type="tel"
                id="sender"
                value={senderNumber}
                onChange={(e) => setSenderNumber(e.target.value)}
                required
                className="block w-full border border-slate-200 rounded-xl shadow-sm py-3 px-4 focus:ring-2 focus:ring-[#1E6FDB]/20 focus:border-[#1E6FDB] outline-none transition-all bg-[#F5F7FA]/50 text-slate-900"
                placeholder="01XXXXXXXXX"
              />
            </div>

            <div>
              <label htmlFor="receiver" className="block text-sm font-bold text-[#0B2C6B] mb-2">
                Receiver Number
              </label>
              <input
                type="tel"
                id="receiver"
                value={receiverNumber}
                onChange={(e) => setReceiverNumber(e.target.value)}
                required
                className="block w-full border border-slate-200 rounded-xl shadow-sm py-3 px-4 focus:ring-2 focus:ring-[#1E6FDB]/20 focus:border-[#1E6FDB] outline-none transition-all bg-[#F5F7FA]/50 text-slate-900"
                placeholder="01XXXXXXXXX"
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

            <div className="pt-4">
              <button
                type="submit"
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg shadow-blue-200 text-base font-bold text-white bg-[#1E6FDB] hover:bg-[#4DA3FF] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E6FDB] transition-all active:scale-[0.98]"
              >
                Submit Transfer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
