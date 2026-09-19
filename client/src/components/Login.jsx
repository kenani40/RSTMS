import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import bg from '../assets/bg.png';

export default function Login() {

  const { login, authLoading, authError } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;
    await login(email, password);
  };
  return (

    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-12 font-sans selection:bg-[#C81E2C] selection:text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bg})` }}
      />

      <div className="pointer-events-none absolute inset-0 bg-slate-950/40" />

      <div
        className="relative z-10 flex aspect-square w-full max-w-105 flex-col items-center justify-center rounded-full border border-white/10 bg-slate-900/60 p-10 text-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:max-w-115 sm:p-14"
      >
        <div className="flex w-full max-w-65 flex-col items-center gap-5">

          {/* BRANDING */}
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C81E2C]/30 bg-[#C81E2C]/10 text-[#C81E2C]">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-lg font-black uppercase tracking-wider text-white font-mono">
              RSTX&#8209;SMS
            </h2>
            <p className="text-[10px] font-medium uppercase tracking-widest text-slate-400">
              Site Engineer Sign In
            </p>
          </div>
          {authError && (
            <div className="w-full rounded-2xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-[11px] font-mono text-rose-300">
              {authError}
            </div>
          )}
          <form className="flex w-full flex-col gap-3" onSubmit={handleSubmit}>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 focus-within:border-[#C81E2C]/50 focus-within:bg-white/10 transition-colors">
              <svg className="h-4 w-4 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.5 12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm0 0c0 1.657 1.007 3 2.25 3S21 13.657 21 12a9 9 0 10-2.636 6.364M16.5 12V8.25" />
              </svg>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 focus-within:border-[#C81E2C]/50 focus-within:bg-white/10 transition-colors">
              <svg className="h-4 w-4 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
              </svg>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={authLoading}
              className={`mt-1 w-full rounded-full py-2.5 text-xs font-bold uppercase tracking-widest text-white shadow-md transition-all ${
                authLoading
                  ? 'cursor-not-allowed bg-slate-700'
                  : 'bg-[#C81E2C] hover:bg-[#A81824] cursor-pointer'
              }`}
            >
              {authLoading ? 'Verifying…' : 'Log In'}
            </button>
          </form>
          <p className="text-[9px] font-mono text-slate-500">
            authorized personnel only.
          </p>
        </div>
      </div>
    </div>
  );
}