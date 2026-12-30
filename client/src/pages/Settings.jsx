
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Settings as SettingsIcon,
  User,
  Mail,
  ShieldCheck,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  LogOut,
  ArrowLeft,
  Building2
} from 'lucide-react';

function Settings() {
  const navigate = useNavigate();

  let user = {};
  try {
    user = JSON.parse(localStorage.getItem('user') || '{}');
  } catch {
    user = {};
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/', { replace: true });
  };

  const userName = user.name || 'User';
  const userEmail = user.email || 'Not available';
  const userRole = user.role || 'Staff';

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-slate-900 text-white flex-col p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-blue-600 p-2 rounded-xl">
            <Building2 size={24} />
          </div>
          <div>
            <h1 className="font-bold text-lg">BizOps</h1>
            <p className="text-xs text-slate-400">Business Management</p>
          </div>
        </div>

        <nav className="space-y-2">
          <Link to="/dashboard" className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <LayoutDashboard size={19} /> Dashboard
          </Link>
          <Link to="/products" className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <Package size={19} /> Products
          </Link>
          <Link to="/sales" className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <ShoppingCart size={19} /> Sales
          </Link>
          <Link to="/employees" className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <Users size={19} /> Employees
          </Link>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-600 text-white">
            <SettingsIcon size={19} /> Settings
          </div>
        </nav>

        <div className="mt-auto border-t border-slate-700 pt-5">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-red-400 hover:text-red-300 p-3 w-full"
          >
            <LogOut size={19} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-10">

        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 bg-white rounded-lg shadow-sm hover:bg-slate-200"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Settings</h2>
            <p className="text-sm text-slate-500">
              Manage your account information
            </p>
          </div>
        </div>

        {/* Profile Card */}
        <div className="max-w-3xl bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-7 text-white">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                <User size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold">{userName}</h3>
                <p className="text-blue-100 text-sm">Account Profile</p>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-6">

            <div>
              <h3 className="font-semibold text-slate-800 mb-5">
                Personal Information
              </h3>

              <div className="space-y-4">

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Full Name</p>
                    <p className="font-semibold text-slate-800">{userName}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Email Address</p>
                    <p className="font-semibold text-slate-800">{userEmail}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Account Role</p>
                    <p className="font-semibold text-slate-800 capitalize">
                      {userRole}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <h3 className="font-semibold text-slate-800 mb-3">
                Account Security
              </h3>
              <p className="text-sm text-slate-500">
                Your account is protected using secure login authentication.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 w-full md:w-auto px-6 py-3 bg-red-50 text-red-600 rounded-xl font-semibold hover:bg-red-100 transition"
              >
                <LogOut size={18} />
                Logout from Account
              </button>
            </div>

          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          Intelligent Business Operations and Decision-Making System
        </p>

      </main>
    </div>
  );
}

export default Settings;
