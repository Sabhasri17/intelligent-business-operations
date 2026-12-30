
import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

import {
  TrendingUp,
  TrendingDown,
  IndianRupee,
  ShoppingCart,
  Package,
  RefreshCw,
  ChartNoAxesCombined
} from 'lucide-react';

const COLORS = ['#2563eb', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444'];

function Analytics() {
  const [sales, setSales] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const headers = {
    Authorization: `Bearer ${localStorage.getItem('token')}`
  };

  const fetchAnalytics = async () => {
    try {
      setLoading(true);

      const [salesRes, expensesRes, productsRes] = await Promise.all([
        axios.get('https://intelligent-business-operations-api.onrender.com/api/sales', { headers }),
        axios.get('https://intelligent-business-operations-api.onrender.com/api/expenses', { headers }),
        axios.get('https://intelligent-business-operations-api.onrender.com/api/products', { headers })
      ]);

      setSales(salesRes.data);
      setExpenses(expensesRes.data);
      setProducts(productsRes.data);
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const totalRevenue = sales.reduce(
    (sum, sale) => sum + Number(sale.totalAmount || 0), 0
  );

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0), 0
  );

  const netProfit = totalRevenue - totalExpenses;

  const totalItemsSold = sales.reduce(
    (sum, sale) => sum + Number(sale.quantity || 0), 0
  );

  const lowStock = products.filter(
    (product) => Number(product.quantity) <= Number(product.minStock || 5)
  ).length;

  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));

    const month = date.getMonth();
    const year = date.getFullYear();

    const monthSales = sales
      .filter((sale) => {
        const saleDate = new Date(sale.createdAt || sale.date);
        return saleDate.getMonth() === month &&
          saleDate.getFullYear() === year;
      })
      .reduce((sum, sale) => sum + Number(sale.totalAmount || 0), 0);

    const monthExpenses = expenses
      .filter((expense) => {
        const expenseDate = new Date(expense.date || expense.createdAt);
        return expenseDate.getMonth() === month &&
          expenseDate.getFullYear() === year;
      })
      .reduce((sum, expense) => sum + Number(expense.amount || 0), 0);

    return {
      month: date.toLocaleString('en-IN', { month: 'short' }),
      Revenue: monthSales,
      Expenses: monthExpenses
    };
  });

  const categoryData = Object.values(
    expenses.reduce((result, expense) => {
      const category = expense.category || 'Other';

      if (!result[category]) {
        result[category] = { name: category, value: 0 };
      }

      result[category].value += Number(expense.amount || 0);
      return result;
    }, {})
  );

  const formatCurrency = (amount) =>
    `₹${Number(amount).toLocaleString('en-IN')}`;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="font-medium text-slate-500">Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Analytics & Reports
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Monitor business performance and financial insights
            </p>
          </div>

          <button
            onClick={fetchAnalytics}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <RefreshCw size={18} />
            Refresh Data
          </button>
        </div>

        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-slate-500">Total Revenue</span>
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <IndianRupee size={22} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              {formatCurrency(totalRevenue)}
            </h2>
            <p className="mt-2 text-xs text-green-600">Recorded sales revenue</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-slate-500">Total Expenses</span>
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <TrendingDown size={22} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              {formatCurrency(totalExpenses)}
            </h2>
            <p className="mt-2 text-xs text-slate-400">Recorded business expenses</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-slate-500">Net Profit</span>
              <div className="rounded-xl bg-green-50 p-3 text-green-600">
                <TrendingUp size={22} />
              </div>
            </div>
            <h2 className={`text-2xl font-bold ${netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(netProfit)}
            </h2>
            <p className="mt-2 text-xs text-slate-400">Revenue minus recorded expenses</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-slate-500">Items Sold</span>
              <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                <ShoppingCart size={22} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              {totalItemsSold}
            </h2>
            <p className="mt-2 text-xs text-slate-400">Total quantity sold</p>
          </div>

        </div>

        <div className="mb-8 grid gap-6 lg:grid-cols-3">

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="mb-2 text-lg font-bold text-slate-800">
              Revenue vs Expenses
            </h2>
            <p className="mb-6 text-sm text-slate-500">
              Monthly financial performance for the last six months
            </p>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Legend />
                  <Bar dataKey="Revenue" fill="#2563eb" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="Expenses" fill="#f59e0b" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800">
              Expense Breakdown
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Expenses by category
            </p>

            {categoryData.length === 0 ? (
              <div className="flex h-72 items-center justify-center text-sm text-slate-400">
                No expense data available
              </div>
            ) : (
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={85}
                      label
                    >
                      {categoryData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(value)} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

        </div>

        <div className="grid gap-6 md:grid-cols-2">

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Package size={22} />
              </div>
              <div>
                <h2 className="font-bold text-slate-800">Inventory Overview</h2>
                <p className="text-sm text-slate-500">Current product status</p>
              </div>
            </div>

            <div className="flex justify-between border-t border-slate-100 py-4">
              <span className="text-slate-500">Total Products</span>
              <strong>{products.length}</strong>
            </div>
            <div className="flex justify-between border-t border-slate-100 py-4">
              <span className="text-slate-500">Low Stock Products</span>
              <strong className="text-orange-600">{lowStock}</strong>
            </div>
            <div className="flex justify-between border-t border-slate-100 py-4">
              <span className="text-slate-500">Total Items Sold</span>
              <strong>{totalItemsSold}</strong>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                <ChartNoAxesCombined size={22} />
              </div>
              <div>
                <h2 className="font-bold text-slate-800">Business Summary</h2>
                <p className="text-sm text-slate-500">Financial overview</p>
              </div>
            </div>

            <div className="flex justify-between border-t border-slate-100 py-4">
              <span className="text-slate-500">Total Sales Transactions</span>
              <strong>{sales.length}</strong>
            </div>
            <div className="flex justify-between border-t border-slate-100 py-4">
              <span className="text-slate-500">Expense Records</span>
              <strong>{expenses.length}</strong>
            </div>
            <div className="flex justify-between border-t border-slate-100 py-4">
              <span className="text-slate-500">Profit Status</span>
              <strong className={netProfit >= 0 ? 'text-green-600' : 'text-red-600'}>
                {netProfit >= 0 ? 'Positive' : 'Negative'}
              </strong>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Analytics;
