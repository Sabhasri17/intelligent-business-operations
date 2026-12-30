
import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Plus, Search, RefreshCw, Pencil, Trash2,
  Wallet, IndianRupee, Receipt, X
} from 'lucide-react';

const API = 'https://intelligent-business-operations-api.onrender.com/api/expenses';

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  const emptyForm = {
    title: '',
    category: 'Rent',
    amount: '',
    date: new Date().toISOString().slice(0, 10),
    paymentMethod: 'Cash',
    description: ''
  };

  const [form, setForm] = useState(emptyForm);

  const headers = {
    Authorization: `Bearer ${localStorage.getItem('token')}`
  };

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API, { headers });
      setExpenses(response.data);
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to load expenses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (expense) => {
    setEditingId(expense._id);
    setForm({
      title: expense.title,
      category: expense.category,
      amount: expense.amount,
      date: new Date(expense.date).toISOString().slice(0, 10),
      paymentMethod: expense.paymentMethod || 'Cash',
      description: expense.description || ''
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, form, { headers });
        alert('Expense updated successfully!');
      } else {
        await axios.post(API, form, { headers });
        alert('Expense added successfully!');
      }

      setShowModal(false);
      setForm(emptyForm);
      fetchExpenses();
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to save expense');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) return;

    try {
      await axios.delete(`${API}/${id}`, { headers });
      alert('Expense deleted successfully!');
      fetchExpenses();
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to delete expense');
    }
  };

  const filteredExpenses = expenses.filter((expense) =>
    `${expense.title} ${expense.category} ${expense.paymentMethod}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount), 0
  );

  const thisMonth = expenses
    .filter((expense) => {
      const date = new Date(expense.date);
      const now = new Date();
      return date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear();
    })
    .reduce((total, expense) => total + Number(expense.amount), 0);

  const categories = new Set(expenses.map((expense) => expense.category));

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Expenses Management
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Track and manage your business expenses
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700"
          >
            <Plus size={19} /> Add Expense
          </button>
        </div>

        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">Total Expenses</span>
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Wallet size={22} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              ₹{totalExpenses.toLocaleString('en-IN')}
            </h2>
            <p className="mt-2 text-xs text-slate-400">All recorded expenses</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">This Month</span>
              <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                <IndianRupee size={22} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              ₹{thisMonth.toLocaleString('en-IN')}
            </h2>
            <p className="mt-2 text-xs text-slate-400">Expenses this month</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">Categories</span>
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <Receipt size={22} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              {categories.size}
            </h2>
            <p className="mt-2 text-xs text-slate-400">Expense categories used</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
            <h2 className="text-lg font-bold text-slate-800">Expense Records</h2>

            <div className="flex gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-3 text-slate-400" size={18} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search expenses..."
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <button
                onClick={fetchExpenses}
                className="rounded-xl border border-slate-200 p-3 text-slate-600 hover:bg-slate-50"
                title="Refresh"
              >
                <RefreshCw size={18} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-175 text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-4">Expense</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Payment</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="py-10 text-center text-slate-500">
                      Loading expenses...
                    </td>
                  </tr>
                ) : filteredExpenses.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-10 text-center text-slate-500">
                      No expenses found.
                    </td>
                  </tr>
                ) : (
                  filteredExpenses.map((expense) => (
                    <tr key={expense._id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-slate-800">{expense.title}</p>
                        <p className="mt-1 text-xs text-slate-400">
                          {expense.description || 'No description'}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {expense.category}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {new Date(expense.date).toLocaleDateString('en-IN')}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {expense.paymentMethod}
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-800">
                        ₹{Number(expense.amount).toLocaleString('en-IN')}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => openEditModal(expense)}
                            className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                            title="Edit"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(expense._id)}
                            className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 p-6">
                <h2 className="text-xl font-bold text-slate-800">
                  {editingId ? 'Edit Expense' : 'Add New Expense'}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 p-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Expense Title
                  </label>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Electricity Bill"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Category
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    >
                      <option>Rent</option>
                      <option>Utilities</option>
                      <option>Salary</option>
                      <option>Transportation</option>
                      <option>Maintenance</option>
                      <option>Marketing</option>
                      <option>Supplies</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Amount (₹)
                    </label>
                    <input
                      required
                      min="0.01"
                      type="number"
                      step="0.01"
                      value={form.amount}
                      onChange={(e) => setForm({ ...form, amount: e.target.value })}
                      placeholder="Enter amount"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Date
                    </label>
                    <input
                      required
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Payment Method
                    </label>
                    <select
                      value={form.paymentMethod}
                      onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    >
                      <option>Cash</option>
                      <option>UPI</option>
                      <option>Bank Transfer</option>
                      <option>Card</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Description
                  </label>
                  <textarea
                    rows="3"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Add additional details..."
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="rounded-xl border border-slate-200 px-5 py-3 font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                  >
                    {editingId ? 'Update Expense' : 'Save Expense'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Expenses;
