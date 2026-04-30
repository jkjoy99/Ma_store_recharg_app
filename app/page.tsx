import Link from "next/link";

export default function Home() {
  const stats = [
    { name: "Total Requests", value: "12", color: "text-[#0B2C6B]" },
    { name: "Pending", value: "3", color: "text-amber-600" },
    { name: "Completed", value: "8", color: "text-emerald-600" },
    { name: "Rejected", value: "1", color: "text-rose-600" },
  ];

  const actions = [
    { name: "Recharge", href: "/recharge", icon: "📱", description: "Mobile Recharge" },
    { name: "Transfer", href: "/transfer", icon: "💸", description: "Balance Transfer" },
    { name: "Pay Bill", href: "/pay-bill", icon: "💡", description: "Pay Utility Bills" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-[#0B2C6B] tracking-tight">Dashboard</h1>
        <p className="mt-2 text-slate-500 font-medium">Welcome back! Manage your store services efficiently.</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="card-custom bg-white px-6 py-8"
          >
            <dt className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              {stat.name}
            </dt>
            <dd className={`mt-2 text-4xl font-black ${stat.color}`}>
              {stat.value}
            </dd>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold text-[#0B2C6B] mb-6">Quick Actions</h2>
      
      {/* Actions Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {actions.map((action) => (
          <Link
            key={action.name}
            href={action.href}
            className="flex flex-col items-center justify-center p-8 bg-white border border-slate-200 rounded-2xl hover:border-[#1E6FDB] hover:shadow-xl transition-all duration-300 group"
          >
            <div className="w-16 h-16 bg-[#F5F7FA] rounded-2xl flex items-center justify-center mb-5 group-hover:bg-[#1E6FDB]/5 transition-colors">
              <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                {action.icon}
              </span>
            </div>
            <span className="text-xl font-bold text-[#0B2C6B]">
              {action.name}
            </span>
            <span className="text-sm text-slate-500 mt-1 font-medium">
              {action.description}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
