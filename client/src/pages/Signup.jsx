
import { useState } from 'react';
import axios from 'axios';
import { User, Mail, LockKeyhole, Eye, EyeOff, ArrowRight } from 'lucide-react';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        'https://intelligent-business-operations-api.onrender.com/api/auth/signup',
        { name, email, password }
      );

      setSuccess('Account created successfully! You can now login.');
      setName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
    } catch (error) {
      setError(
        error.response?.data?.message || 'Unable to create account.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-10">

      <div className="w-full max-w-5xl grid md:grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between bg-linear-to-br from-blue-700 via-indigo-700 to-slate-900 p-12 text-white">
          <div>
            <h1 className="text-2xl font-bold">
              Intelli<span className="text-blue-300">Biz.</span>
            </h1>

            <div className="mt-24">
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-200">
                Smart Business Management
              </p>

              <h2 className="text-4xl font-bold leading-tight">
                Start Your Journey.
                <br />
                Grow Your Business.
              </h2>

              <p className="mt-6 text-sm leading-7 text-blue-100">
                Create your account and manage your business
                operations with intelligent insights.
              </p>
            </div>
          </div>

          <p className="text-xs text-blue-200">
            Intelligent Business Operations &copy; 2026
          </p>
        </div>

        {/* Right Section */}
        <div className="flex flex-col justify-center px-8 py-12 sm:px-12">

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              Create Account
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Sign up to get started with IntelliBiz.
            </p>
          </div>

          <form onSubmit={handleSignup}>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Full Name
            </label>

            <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 focus-within:border-blue-500">
              <User size={19} className="text-slate-400" />
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 focus-within:border-blue-500">
              <Mail size={19} className="text-slate-400" />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Password
            </label>

            <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 focus-within:border-blue-500">
              <LockKeyhole size={19} className="text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-400"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Confirm Password
            </label>

            <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 focus-within:border-blue-500">
              <LockKeyhole size={19} className="text-slate-400" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full bg-transparent text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-slate-400"
              >
                {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            {error && (
              <p className="mb-4 text-sm text-red-600">{error}</p>
            )}

            {success && (
              <p className="mb-4 text-sm text-green-600">{success}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <p className="mt-8 text-center text-xs text-slate-400">
            Secure access to your business information.
          </p>

        </div>
      </div>
    </div>
  );
}

export default Signup;
