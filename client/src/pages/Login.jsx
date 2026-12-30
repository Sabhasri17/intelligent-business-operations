
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Eye, EyeOff, LockKeyhole, Mail, ArrowRight } from 'lucide-react';

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
      const response = await axios.post(
        'https://intelligent-business-operations-api.onrender.com/api/auth/login',
        {
          email,
          password
        }
      );

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      // Navigate to Dashboard after successful login
      navigate('/dashboard');

    } catch (error) {
      setError(
        error.response?.data?.message || 'Unable to connect to server.'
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
                Make Better Decisions.
                <br />
                Grow Your Business.
              </h2>

              <p className="mt-6 text-sm leading-7 text-blue-100">
                Manage your business operations, track performance
                and discover valuable insights in one place.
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
              Welcome Back!
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Sign in to access your business dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin}>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <div className="mb-6 flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 focus-within:border-blue-500">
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

            <div className="mb-4 flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 focus-within:border-blue-500">
              <LockKeyhole size={19} className="text-slate-400" />

              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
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

            <div className="mb-7 flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input type="checkbox" className="accent-blue-600" />
                Remember me
              </label>

              <span className="font-medium text-blue-600">
                Forgot password?
              </span>
            </div>

            {error && (
              <p className="mb-4 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? 'Signing In...' : 'Sign In'}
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

export default Login;
