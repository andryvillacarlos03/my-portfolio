import { useState } from 'react';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { login } from '../services/authService';

const inputClass =
  'mt-2 block h-12 w-full rounded-xl border border-[#1E2A4A] bg-[#050B1E] px-4 text-white ' +
  'focus:border-[#2168FF] focus:outline-none focus:ring-2 focus:ring-[#2168FF]/40';

export default function Login({ onSuccess }) {

  const [form, setForm] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {

      e.preventDefault();
      setError('');
      setLoading(true);
      try {
        const data = await login(form);
        onSuccess?.(data);
      } catch (err) {
        const status = err.response?.status;
        if (status === 401 || status === 422) setError('Invalid username or password.');
        else if (status === 429) setError('Too many attempts. Wait a minute, then try again.');
        else setError('Could not sign in. Check your connection and try again.');
      } finally {
        setLoading(false);
      }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#050B1E] px-4 py-10 text-white
      bg-[radial-gradient(ellipse_at_top,#12245C_0%,#050B1E_60%)]">
      <a href="/" className="mb-8 text-2xl font-extrabold">ANDRY.</a>

      <div className="w-full max-w-sm rounded-2xl border border-[#1E2A4A] bg-[#081028] p-6 sm:p-8">
        <h1 className="text-center text-3xl font-extrabold tracking-tight">
          Welcome <span className="text-[#3B82F6]">back.</span>
        </h1>
        <p className="mt-2 text-center text-sm text-[#94A3C3]">Sign in to manage your portfolio.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {error && (
            <p role="alert" className="rounded-xl bg-[#F87171]/10 px-4 py-3 text-sm text-[#F87171]">{error}</p>
          )}

          <label className="block text-sm font-semibold">
            Username
            <input type="text" name="username" autoComplete="username" required
              autoCapitalize="none" spellCheck={false}
              value={form.username} onChange={handleChange} className={inputClass} />
          </label>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold">Password</label>
            <div className="relative">
              <input id="password" name="password" type={showPassword ? 'text' : 'password'}
                autoComplete="current-password" required
                value={form.password} onChange={handleChange} className={`${inputClass} pr-12`} />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-xl
                  text-[#94A3C3] hover:text-white focus-visible:outline-2 focus-visible:outline-[#2168FF]">
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
            <button type="submit" disabled={loading}
              className="flex h-12 cursor-pointer w-full items-center justify-center gap-2 rounded-full bg-[#2168FF] font-semibold
                hover:bg-[#1A57DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white
                disabled:cursor-not-allowed disabled:opacity-60">
              {loading && <Loader2 size={20} aria-hidden="true" className="animate-spin" />}
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
        </form>
      </div>

      <a href="/" className="mt-6 text-sm text-[#94A3C3] hover:text-white">Back to site</a>
    </main>
  );
}