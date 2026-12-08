import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Laptop,
  Monitor,
  Server,
  Smartphone,
  Printer,
  Wifi,
  KeyRound,
  Cpu,
  HardDrive,
  Headphones,
  Tablet,
} from 'lucide-react';
import ProgienceLogo from '../components/ProgienceLogo';
import { setStoredAuth } from '../utils/auth';

const DEMO_ADMIN = {
  email: 'admin@progience.com',
  password: 'progience123',
};

const DEMO_EMPLOYEE = {
  email: 'john.doe@progience.com',
  password: 'user123',
};

export default function LoginPage() {
  const router = useRouter();
  const [showSplash, setShowSplash] = useState(true);
  const [showFullBrand, setShowFullBrand] = useState(false);
  const [splashFade, setSplashFade] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const revealTimer = setTimeout(() => setShowFullBrand(true), 850);
    const fadeTimer = setTimeout(() => setSplashFade(true), 1850);
    const hideTimer = setTimeout(() => setShowSplash(false), 2200);
    return () => {
      clearTimeout(revealTimer);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const handleAutofill = (account = DEMO_ADMIN) => {
    setEmail(account.email);
    setPassword(account.password);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both your work email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || 'Invalid credentials.');
      }
      setStoredAuth(data.token, data.user);
      if (!remember && typeof window !== 'undefined') {
        sessionStorage.setItem('itam_session_only', '1');
      }
      router.replace('/');
    } catch (err) {
      setError(err.message || 'Unable to reach the API server. Make sure backend is running on port 5001.');
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Sign in · Progience ITAM</title>
      </Head>

      {showSplash && (
        <div
          className={`fixed inset-0 z-50 bg-white flex flex-col items-center justify-center gap-6 transition-opacity duration-350 ${
            splashFade ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(600px 400px at 50% 45%, rgba(251, 146, 60, 0.14), transparent 70%)',
            }}
          />

          {/* Moving IT assets across the empty splash background */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <Laptop className="pg-float-a absolute top-[10%] left-[8%] w-16 h-16 text-orange-500/15" />
            <Server className="pg-float-b absolute top-[14%] right-[10%] w-14 h-14 text-amber-500/15" />
            <Monitor className="pg-float-c absolute top-[45%] left-[6%] w-16 h-16 text-orange-600/12" />
            <Wifi className="pg-float-a absolute top-[38%] right-[8%] w-12 h-12 text-amber-500/15" />
            <Smartphone className="pg-float-b absolute bottom-[14%] left-[14%] w-12 h-12 text-orange-500/15" />
            <Printer className="pg-float-c absolute bottom-[12%] right-[14%] w-14 h-14 text-amber-600/14" />
            <KeyRound className="pg-float-a absolute top-[22%] left-[28%] w-10 h-10 text-orange-400/15" />
            <Cpu className="pg-float-b absolute top-[24%] right-[28%] w-11 h-11 text-amber-500/15" />
            <HardDrive className="pg-float-c absolute bottom-[26%] left-[28%] w-11 h-11 text-orange-500/12" />
            <Headphones className="pg-float-a absolute bottom-[24%] right-[26%] w-11 h-11 text-amber-500/14" />
            <Tablet className="pg-float-b absolute top-[68%] left-[12%] w-11 h-11 text-orange-400/14" />
            <Laptop className="pg-float-c absolute top-[66%] right-[10%] w-12 h-12 text-amber-500/12" />
          </div>
          <div className="relative flex flex-col items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="pg-spin-p w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-orange-100 shadow-xl shadow-orange-100/70 p-3 flex items-center justify-center shrink-0">
                <img
                  src="/images/progience-icon.png"
                  alt="Progience"
                  className="w-full h-full object-contain"
                />
              </div>

              <div
                className={`overflow-hidden transition-all duration-500 ease-out ${
                  showFullBrand ? 'max-w-[300px] opacity-100 translate-x-0' : 'max-w-0 opacity-0 -translate-x-4'
                }`}
              >
                <div className="whitespace-nowrap">
                  <div className="text-3xl sm:text-4xl font-bold tracking-tight text-[#071739] font-display leading-none">
                    Progience
                  </div>
                  <div className="text-xs uppercase tracking-[0.2em] font-semibold text-orange-600 mt-1.5">
                    ITAM
                  </div>
                </div>
              </div>
            </div>

            <div className="w-56 h-1.5 rounded-full bg-orange-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-yellow-400 via-orange-500 to-orange-600 transition-all duration-1000 ease-out"
                style={{ width: splashFade ? '100%' : showFullBrand ? '85%' : '35%' }}
              />
            </div>
            <p className="text-xs font-medium text-gray-500 tracking-wide">
              {showFullBrand ? 'Progience ITAM Ready...' : 'Initializing Progience...'}
            </p>
          </div>
        </div>
      )}

      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white">
        {/* Left Progience Brand Hero Column (Soft White-Shaded Light Orange) */}
        <section
          className="relative overflow-hidden lg:col-span-7 text-slate-900 px-8 py-10 lg:px-16 lg:py-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-orange-100"
          style={{
            background:
              'radial-gradient(760px 480px at 15% 10%, rgba(254, 215, 170, 0.45), transparent 65%), radial-gradient(640px 460px at 90% 95%, rgba(253, 186, 116, 0.32), transparent 60%), linear-gradient(155deg, #ffffff 0%, #fff7ed 52%, #ffedd5 100%)',
          }}
        >
          <div className="absolute inset-0 pg-gridlines opacity-30 pointer-events-none" />
          <svg
            className="pointer-events-none absolute -top-12 right-[10%] w-[380px] opacity-40"
            viewBox="0 0 300 300"
            fill="none"
            aria-hidden="true"
          >
            <path d="M150 12 L288 150 L150 288 L12 150 Z" stroke="#fdba74" strokeWidth="1.2" />
            <path d="M150 48 L252 150 L150 252 L48 150 Z" stroke="#fb923c" strokeWidth="1" opacity="0.45" />
            <path d="M150 88 L212 150 L150 212 L88 150 Z" fill="#fed7aa" opacity="0.28" />
          </svg>

          <div className="relative z-10">
            <ProgienceLogo size="lg" variant="light" />
          </div>

          <div className="relative z-10 my-12 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 border border-orange-200 text-orange-700 text-xs font-semibold mb-6 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              Progience IT Asset Command Center
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-[1.12] mb-5">
              Every asset.
              <br />
              Every person.
              <br />
              <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                Complete lifecycle control.
              </span>
            </h1>

            <p className="text-slate-600 text-base leading-relaxed mb-8">
              Track hardware inventory across offices, assign devices to employees, resolve maintenance tickets, and monitor software license spend from one unified workspace.
            </p>

            <div className="space-y-4">
              {[
                {
                  title: 'End-to-end asset workflow',
                  desc: 'Procurement, assignment, maintenance, and retirement synced automatically.',
                },
                {
                  title: 'Instant employee handoffs',
                  desc: 'Assign or return devices in one click with a complete audit trail.',
                },
                {
                  title: 'Warranty & license intelligence',
                  desc: 'Spot expiring warranties and under-utilized SaaS seats before renewal.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                    <div className="text-xs text-slate-500">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span>© {new Date().getFullYear()} Progience</span>
            <span className="w-1 h-1 rounded-full bg-orange-300" />
            <span>ITAM Suite</span>
            <span className="w-1 h-1 rounded-full bg-orange-300" />
            <span>v2.0</span>
          </div>
        </section>

        {/* Right Clean White Sign-in Card Column with Floating Transparent IT Assets */}
        <section className="relative overflow-hidden bg-white lg:col-span-5 flex items-center justify-center px-6 py-10 lg:px-12">
          {/* Transparent floating IT asset silhouettes */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <Laptop className="pg-float-a absolute top-[7%] left-[8%] w-16 h-16 text-orange-500/[0.09]" />
            <Server className="pg-float-b absolute top-[14%] right-[10%] w-14 h-14 text-amber-500/[0.09]" />
            <Monitor className="pg-float-c absolute top-[44%] left-[4%] w-16 h-16 text-orange-600/[0.08]" />
            <Wifi className="pg-float-a absolute top-[52%] right-[6%] w-12 h-12 text-amber-500/[0.09]" />
            <Smartphone className="pg-float-b absolute bottom-[14%] left-[12%] w-12 h-12 text-orange-500/[0.08]" />
            <Printer className="pg-float-c absolute bottom-[8%] right-[14%] w-14 h-14 text-amber-600/[0.08]" />
            <KeyRound className="pg-float-a absolute top-[28%] right-[22%] w-10 h-10 text-orange-400/[0.09]" />
            <Cpu className="pg-float-b absolute bottom-[28%] left-[22%] w-11 h-11 text-amber-500/[0.08]" />
          </div>

          <div className="pg-card relative z-10 w-full max-w-md p-8 sm:p-9 bg-white/95 backdrop-blur-sm border-orange-100 shadow-xl shadow-orange-100/50">
            <div className="mb-6">
              <ProgienceLogo size="sm" variant="light" className="mb-5" />
              <h2 className="text-2xl font-bold text-slate-900 mb-1">Welcome back</h2>
              <p className="text-sm text-slate-500">Sign in to access your Progience ITAM workspace.</p>
            </div>

            {error && (
              <div className="mb-5 px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@progience.com"
                    className="pg-input pl-10 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    autoComplete="username"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="pg-input pl-10 pr-10 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="rounded border-slate-300 text-orange-500 focus:ring-orange-500"
                  />
                  Keep me signed in
                </label>
                <button
                  type="button"
                  onClick={() => handleAutofill(DEMO_ADMIN)}
                  className="text-orange-600 hover:text-orange-700 font-semibold inline-flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Autofill admin
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 mt-2 rounded-xl inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 shadow-md shadow-orange-200/60 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing in...' : 'Sign in to workspace'}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            {/* Demo Credentials Box (Admin + User) */}
            <div className="mt-6 p-4 rounded-xl bg-orange-50/60 border border-orange-200/70 space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-orange-700">
                Demo Credentials
              </div>
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-orange-200/60">
                <div className="text-xs text-slate-600 font-mono-code">
                  <div className="font-sans font-semibold text-slate-800 text-[11px] mb-0.5">IT Admin</div>
                  <div>admin@progience.com · progience123</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleAutofill(DEMO_ADMIN)}
                  className="text-xs font-semibold px-2.5 py-1 rounded-md bg-orange-100 text-orange-700 hover:bg-orange-200/70 transition-colors shrink-0"
                >
                  Use Admin
                </button>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs text-slate-600 font-mono-code">
                  <div className="font-sans font-semibold text-slate-800 text-[11px] mb-0.5">Employee / User</div>
                  <div>john.doe@progience.com · user123</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleAutofill(DEMO_EMPLOYEE)}
                  className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white border border-orange-200 text-orange-700 hover:bg-orange-100/60 transition-colors shrink-0"
                >
                  Use User
                </button>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
              Protected workspace · Progience ITAM
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
