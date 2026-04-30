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
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="mb-6 sm:mb-10">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C6B] tracking-tight">Dashboard</h1>
        <p className="mt-1 sm:mt-2 text-sm sm:text-base text-slate-500 font-medium">Welcome back! Manage your store services efficiently.</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-8 sm:mb-12">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="card-custom bg-white p-4 sm:px-6 sm:py-8 flex flex-col justify-center"
          >
            <dt className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest truncate">
              {stat.name}
            </dt>
            <dd className={`mt-1 sm:mt-2 text-2xl sm:text-4xl font-black ${stat.color}`}>
              {stat.value}
            </dd>
          </div>
        ))}
      </div>

      <h2 className="text-lg sm:text-xl font-bold text-[#0B2C6B] mb-4 sm:mb-6">Quick Actions</h2>
      
      {/* Actions Grid */}
      <div className="grid grid-cols-3 gap-2 sm:gap-6">
        {actions.map((action) => (
          <Link
            key={action.name}
            href={action.href}
            className="flex flex-col items-center justify-center p-3 sm:p-8 bg-white border border-slate-200 rounded-xl sm:rounded-2xl hover:border-[#1E6FDB] hover:shadow-xl transition-all duration-300 group text-center"
          >
            <div className="w-10 h-10 sm:w-16 sm:h-16 bg-[#F5F7FA] rounded-lg sm:rounded-2xl flex items-center justify-center mb-2 sm:mb-5 group-hover:bg-[#1E6FDB]/5 transition-colors">
              <span className="text-2xl sm:text-4xl group-hover:scale-110 transition-transform duration-300">
                {action.icon}
              </span>
            </div>
            <span className="text-xs sm:text-xl font-bold text-[#0B2C6B] leading-tight">
              {action.name}
            </span>
            <span className="hidden sm:block text-sm text-slate-500 mt-1 font-medium">
              {action.description}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
