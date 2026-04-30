export default function RequestsPage() {
  const dummyRequests = [
    {
      id: 1,
      type: "Recharge",
      info: "01712345678 (GP)",
      amount: "500",
      status: "Completed",
      paymentStatus: "Paid",
      date: "2024-04-20",
    },
    {
      id: 2,
      type: "Transfer",
      info: "bKash to Nagad",
      amount: "2000",
      status: "Pending",
      paymentStatus: "Paid",
      date: "2024-04-23",
    },
    {
      id: 3,
      type: "Pay Bill",
      info: "WiFi Bill (123456)",
      amount: "1000",
      status: "Rejected",
      paymentStatus: "Unpaid",
      date: "2024-04-22",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-100 text-emerald-700";
      case "Pending":
        return "bg-amber-100 text-amber-700";
      case "Rejected":
        return "bg-rose-100 text-rose-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0B2C6B]">My Requests</h1>
        <p className="text-slate-500 mt-1 font-medium">History of your recent transactions.</p>
      </div>

      <div className="bg-white shadow-xl overflow-hidden rounded-2xl border border-slate-100">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-[#F5F7FA]">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-[#0B2C6B] uppercase tracking-widest">
                  Type
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-[#0B2C6B] uppercase tracking-widest">
                  Number / Account
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-[#0B2C6B] uppercase tracking-widest">
                  Amount
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-[#0B2C6B] uppercase tracking-widest">
                  Status
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-[#0B2C6B] uppercase tracking-widest">
                  Payment
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-[#0B2C6B] uppercase tracking-widest">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {dummyRequests.map((request) => (
                <tr key={request.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900">
                    {request.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 font-medium">
                    {request.info}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#1E6FDB] font-black">
                    ৳{request.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 font-bold">
                    <span className={`inline-flex items-center ${request.paymentStatus === 'Paid' ? 'text-emerald-600' : 'text-rose-600'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-2 ${request.paymentStatus === 'Paid' ? 'bg-emerald-600' : 'bg-rose-600'}`}></span>
                        {request.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-medium">
                    {request.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
