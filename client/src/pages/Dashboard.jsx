
import { useLocation, useNavigate } from 'react-router-dom';

import {
  LayoutDashboard,
  Package,
  Boxes,
  ShoppingCart,
  Users,
  Wallet,
  ChartNoAxesCombined,
  Bot,
  Settings,
  Bell,
  Search,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  ArrowUpRight,
  MoreHorizontal
} from 'lucide-react';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';

const salesData = [
  { month: 'Jan', sales: 12000 },
  { month: 'Feb', sales: 18000 },
  { month: 'Mar', sales: 15000 },
  { month: 'Apr', sales: 24000 },
  { month: 'May', sales: 21000 },
  { month: 'Jun', sales: 32000 },
  { month: 'Jul', sales: 28000 },
  { month: 'Aug', sales: 38000 },
  { month: 'Sep', sales: 34000 },
  { month: 'Oct', sales: 45000 },
  { month: 'Nov', sales: 41000 },
  { month: 'Dec', sales: 52000 }
];

const transactions = [
  { id: '#TRX-1024', customer: 'Arun Kumar', date: '30 Dec 2026', amount: '₹4,500', status: 'Completed' },
  { id: '#TRX-1023', customer: 'Priya S', date: '29 Dec 2026', amount: '₹2,800', status: 'Completed' },
  { id: '#TRX-1022', customer: 'Rahul M', date: '29 Dec 2026', amount: '₹1,650', status: 'Pending' },
  { id: '#TRX-1021', customer: 'Divya R', date: '28 Dec 2026', amount: '₹3,200', status: 'Completed' }
];

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'Products', icon: Package, path: '/products' },
  { name: 'Inventory', icon: Boxes, path: '/inventory' },
  { name: 'Sales', icon: ShoppingCart, path: '/sales' },
  { name: 'Employees', icon: Users, path: '/employees' },
  { name: 'Expenses', icon: Wallet, path: '/expenses' },
  { name: 'Analytics', icon: ChartNoAxesCombined, path: '/analytics' },
  { name: 'AI Assistant', icon: Bot, path: '/ai-assistant' }
];

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const activeItem = menuItems.find(
    (item) => item.path === location.pathname
  );

  const isSettings = location.pathname === '/settings';
  const currentPage = isSettings ? 'Settings' : activeItem?.name || 'Dashboard';

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col bg-slate-950 text-white">

        <div className="px-7 py-7 border-b border-slate-800">
          <h1 className="text-2xl font-bold">
            Intelli<span className="text-blue-400">Biz.</span>
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Business Management System
          </p>
        </div>

        <div className="px-5 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <button
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-800 p-5">
          <button
            onClick={() => navigate('/settings')}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
              isSettings
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Settings size={19} />
            Settings
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">

        {/* Topbar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 md:px-8">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {currentPage === 'Dashboard'
                ? 'Dashboard Overview'
                : currentPage}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {currentPage === 'Dashboard'
                ? "Welcome back! Here's what's happening with your business."
                : `${currentPage} management`}
            </p>
          </div>

          <div className="flex items-center gap-4">

            <div className="hidden sm:flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
              <Search size={17} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-28 bg-transparent text-sm outline-none"
              />
            </div>

            <button className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                {(user.name || 'A').charAt(0).toUpperCase()}
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-800">
                  {user.name || 'Admin'}
                </p>
                <p className="text-xs capitalize text-slate-500">
                  {user.role || 'Administrator'}
                </p>
              </div>
            </div>

          </div>
        </header>

        {/* Dashboard Content */}
        {currentPage === 'Dashboard' ? (

          <div className="p-5 md:p-8">

            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  Business Performance
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Your business at a glance
                </p>
              </div>

              <button className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600">
                Last 12 Months
              </button>
            </div>

            {/* Summary Cards */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

              <SummaryCard
                title="Total Revenue"
                value="₹5,24,800"
                change="+12.8%"
                icon={IndianRupee}
                positive
                color="blue"
              />

              <SummaryCard
                title="Total Orders"
                value="1,248"
                change="+8.4%"
                icon={ShoppingCart}
                positive
                color="violet"
              />

              <SummaryCard
                title="Total Products"
                value="356"
                change="+5.2%"
                icon={Package}
                positive
                color="emerald"
              />

              <SummaryCard
                title="Total Expenses"
                value="₹1,42,500"
                change="-3.1%"
                icon={Wallet}
                positive
                color="orange"
              />

            </div>

            {/* Charts and Stock */}
            <div className="mt-7 grid gap-6 xl:grid-cols-3">

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">

                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-800">
                      Revenue Overview
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Monthly revenue performance
                    </p>
                  </div>

                  <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
                    <MoreHorizontal size={20} />
                  </button>
                </div>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={salesData}>
                      <defs>
                        <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                        </linearGradient>
                      </defs>

                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#e2e8f0"
                      />

                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                      />

                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                        tickFormatter={(value) => `₹${value / 1000}k`}
                      />

                      <Tooltip
                        formatter={(value) => [
                          `₹${Number(value).toLocaleString('en-IN')}`,
                          'Revenue'
                        ]}
                      />

                      <Area
                        type="monotone"
                        dataKey="sales"
                        stroke="#2563eb"
                        strokeWidth={3}
                        fill="url(#salesGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

              </div>

              {/* Quick Overview */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                <h3 className="font-bold text-slate-800">
                  Quick Overview
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Business operations summary
                </p>

                <div className="mt-7 space-y-6">

                  <OverviewItem
                    title="Active Employees"
                    value="24"
                    icon={Users}
                    color="blue"
                  />

                  <OverviewItem
                    title="Low Stock Products"
                    value="12"
                    icon={Boxes}
                    color="orange"
                  />

                  <OverviewItem
                    title="Pending Orders"
                    value="08"
                    icon={ShoppingCart}
                    color="violet"
                  />

                  <OverviewItem
                    title="Monthly Expenses"
                    value="₹42,500"
                    icon={Wallet}
                    color="emerald"
                  />

                </div>

                <button
                  onClick={() => navigate('/analytics')}
                  className="mt-8 w-full rounded-xl bg-slate-100 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-200"
                >
                  View Full Report
                </button>

              </div>
            </div>

            {/* Recent Transactions */}
            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5">
                <div>
                  <h3 className="font-bold text-slate-800">
                    Recent Transactions
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Latest business transactions
                  </p>
                </div>

                <button
                  onClick={() => navigate('/sales')}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  View All
                  <ArrowUpRight size={16} className="ml-1 inline" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-4">Transaction ID</th>
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-5 py-4">Date</th>
                      <th className="px-5 py-4">Amount</th>
                      <th className="px-5 py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {transactions.map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-slate-50">
                        <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-700">
                          {transaction.id}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                          {transaction.customer}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                          {transaction.date}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-800">
                          {transaction.amount}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            transaction.status === 'Completed'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}>
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>

            <p className="mt-7 text-center text-xs text-slate-400">
              © 2026 IntelliBiz. Intelligent Business Operations System.
            </p>

          </div>

        ) : (

          /* Other Module Pages */
          <div className="p-5 md:p-8">

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                {isSettings ? (
                  <Settings size={28} />
                ) : (
                  (() => {
                    const Icon = activeItem?.icon || LayoutDashboard;
                    return <Icon size={28} />;
                  })()
                )}
              </div>

              <h3 className="mt-5 text-2xl font-bold text-slate-800">
                {currentPage}
              </h3>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                Welcome to the {currentPage} module. This section will help
                you manage and monitor your business operations.
              </p>

              <div className="mt-6 rounded-xl bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-700">
                  Module setup in progress
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  The {currentPage} features will be implemented in the
                  upcoming development steps.
                </p>
              </div>

              <button
                onClick={() => navigate('/dashboard')}
                className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Back to Dashboard
              </button>

            </div>

            <p className="mt-7 text-center text-xs text-slate-400">
              © 2026 IntelliBiz. Intelligent Business Operations System.
            </p>

          </div>

        )}

      </main>
    </div>
  );
}

function SummaryCard({ title, value, change, icon: Icon, positive, color }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-600',
    violet: 'bg-violet-50 text-violet-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-orange-50 text-orange-600'
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={20} />
        </div>
      </div>

      <h3 className="mt-5 text-2xl font-bold text-slate-800">
        {value}
      </h3>

      <div className="mt-3 flex items-center gap-2 text-xs">
        {positive
          ? <TrendingUp size={15} className="text-emerald-600" />
          : <TrendingDown size={15} className="text-red-500" />
        }

        <span className={positive ? 'font-semibold text-emerald-600' : 'font-semibold text-red-500'}>
          {change}
        </span>

        <span className="text-slate-400">from last month</span>
      </div>

    </div>
  );
}

function OverviewItem({ title, value, icon: Icon, color }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-600',
    orange: 'bg-orange-50 text-orange-600',
    violet: 'bg-violet-50 text-violet-600',
    emerald: 'bg-emerald-50 text-emerald-600'
  };

  return (
    <div className="flex items-center justify-between">

      <div className="flex items-center gap-3">
        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={19} />
        </div>

        <p className="text-sm text-slate-600">{title}</p>
      </div>

      <p className="font-bold text-slate-800">{value}</p>

    </div>
  );
}

export default Dashboard;
