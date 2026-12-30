
import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Users,
  UserPlus,
  Search,
  RefreshCw,
  Edit,
  Trash2,
  X,
  CheckCircle,
  Briefcase
} from 'lucide-react';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const initialForm = {
    name: '',
    email: '',
    phone: '',
    designation: '',
    department: '',
    salary: '',
    joiningDate: new Date().toISOString().split('T')[0],
    status: 'Active'
  };

  const [form, setForm] = useState(initialForm);

  const token = localStorage.getItem('token');

  const headers = {
    Authorization: `Bearer ${token}`
  };

  const fetchEmployees = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        'https://intelligent-business-operations-api.onrender.com/api/employees',
        { headers }
      );

      setEmployees(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load employees.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm(initialForm);
    setMessage('');
    setError('');
    setShowModal(true);
  };

  const openEditModal = (employee) => {
    setEditingId(employee._id);

    setForm({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      designation: employee.designation,
      department: employee.department,
      salary: employee.salary,
      joiningDate: employee.joiningDate
        ? new Date(employee.joiningDate).toISOString().split('T')[0]
        : '',
      status: employee.status
    });

    setMessage('');
    setError('');
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError('');

      if (editingId) {
        await axios.put(
          `https://intelligent-business-operations-api.onrender.com/api/employees/${editingId}`,
          form,
          { headers }
        );
        setMessage('Employee updated successfully!');
      } else {
        await axios.post(
          'https://intelligent-business-operations-api.onrender.com/api/employees',
          form,
          { headers }
        );
        setMessage('Employee added successfully!');
      }

      setShowModal(false);
      setForm(initialForm);
      await fetchEmployees();

    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save employee.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) {
      return;
    }

    try {
      await axios.delete(
        `https://intelligent-business-operations-api.onrender.com/api/employees/${id}`,
        { headers }
      );

      setMessage('Employee deleted successfully!');
      await fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete employee.');
    }
  };

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.email} ${employee.department} ${employee.designation}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeEmployees = employees.filter(
    (employee) => employee.status === 'Active'
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status === 'Inactive'
  ).length;

  const totalSalary = employees.reduce(
    (sum, employee) => sum + Number(employee.salary || 0),
    0
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-8">

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Employee Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage employee information and workforce details.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={fetchEmployees}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <UserPlus size={18} />
            Add Employee
          </button>
        </div>
      </div>

      {message && (
        <div className="mb-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
          <CheckCircle size={18} />
          {message}
        </div>
      )}

      {error && (
        <div className="mb-5 flex items-center justify-between rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
          <button onClick={() => setError('')}>
            <X size={17} />
          </button>
        </div>
      )}

      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Total Employees</span>
            <Users className="text-blue-600" size={24} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">{employees.length}</h2>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Active Employees</span>
            <CheckCircle className="text-emerald-600" size={24} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">{activeEmployees}</h2>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Inactive Employees</span>
            <Users className="text-amber-500" size={24} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">{inactiveEmployees}</h2>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Monthly Salary</span>
            <Briefcase className="text-violet-600" size={24} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">
            ₹{totalSalary.toLocaleString('en-IN')}
          </h2>
        </div>

      </div>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Employee Directory</h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage registered employees
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search employees..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Employee</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">Designation</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Salary</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-10 text-center text-slate-500">
                    Loading employees...
                  </td>
                </tr>
              ) : filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-10 text-center text-slate-500">
                    No employees found.
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((employee) => (
                  <tr key={employee._id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">{employee.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{employee.email}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {employee.phone}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {employee.designation}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {employee.department}
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                      ₹{Number(employee.salary).toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        employee.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {employee.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditModal(employee)}
                          className="rounded-lg bg-blue-50 p-2 text-blue-700 hover:bg-blue-100"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(employee._id)}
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
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">
                {editingId ? 'Edit Employee' : 'Add New Employee'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {[
                  { name: 'name', label: 'Full Name', type: 'text' },
                  { name: 'email', label: 'Email Address', type: 'email' },
                  { name: 'phone', label: 'Phone Number', type: 'tel' },
                  { name: 'designation', label: 'Designation', type: 'text' },
                  { name: 'department', label: 'Department', type: 'text' },
                  { name: 'salary', label: 'Monthly Salary (₹)', type: 'number' }
                ].map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      min={field.type === 'number' ? '0' : undefined}
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                    />
                  </div>
                ))}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Joining Date
                  </label>
                  <input
                    type="date"
                    name="joiningDate"
                    value={form.joiningDate}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Status
                  </label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-xl border border-slate-200 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving
                    ? 'Saving...'
                    : editingId
                      ? 'Update Employee'
                      : 'Add Employee'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default Employees;
