import { useState, useEffect } from 'react';
import Head from 'next/head';
import {
  Laptop,
  Server,
  Monitor,
  Wifi,
  Smartphone,
  Printer,
  KeyRound,
  Cpu,
  Star,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import ProgienceLogo from '../components/ProgienceLogo';

export default function LandingPage() {
  const [introPhase, setIntroPhase] = useState('assets'); // 'assets' -> 'company' -> 'cta'
  const [showRating, setShowRating] = useState(false);

  // Sequence: assets fade in first, then company, then CTA
  useEffect(() => {
    const assetsTimer = setTimeout(() => setIntroPhase('company'), 1500);
    const companyTimer = setTimeout(() => setIntroPhase('cta'), 3000);
    const ratingTimer = setTimeout(() => setShowRating(true), 3500);
    return () => {
      clearTimeout(assetsTimer);
      clearTimeout(companyTimer);
      clearTimeout(ratingTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Progience IT Asset — Landing</title>
      </Head>

      <AppShell
      title="ITAM"
        subtitle="Asset Directory & Resource Management"
      >
        {/* Floating IT Asset Silhouettes (before login) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Laptop
            className={
              'pg-float-a absolute top-[7%] left-[8%] w-16 h-16 text-orange-500/[0.09] ' +
              (introPhase === 'assets' ? 'opacity-100' : 'opacity-0')
            }
          />
          <Server
            className={
              'pg-float-b absolute top-[14%] right-[10%] w-14 h-14 text-amber-500/[0.09] ' +
              (introPhase === 'assets' ? 'opacity-100' : 'opacity-0')
            }
          />
          <Monitor
            className={
              'pg-float-c absolute top-[44%] left-[4%] w-16 h-16 text-orange-600/[0.08] ' +
              (introPhase === 'assets' ? 'opacity-100' : 'opacity-0')
            }
          />
          <Wifi
            className={
              'pg-float-a absolute top-[52%] right-[6%] w-12 h-12 text-amber-500/[0.09] ' +
              (introPhase === 'assets' ? 'opacity-100' : 'opacity-0')
            }
          />
          <Smartphone
            className={
              'pg-float-b absolute bottom-[14%] left-[12%] w-12 h-12 text-orange-500/[0.08] ' +
              (introPhase === 'assets' ? 'opacity-100' : 'opacity-0')
            }
          />
          <Printer
            className={
              'pg-float-c absolute bottom-[8%] right-[14%] w-14 h-14 text-amber-600/[0.08] ' +
              (introPhase === 'assets' ? 'opacity-100' : 'opacity-0')
            }
          />
          <KeyRound
            className={
              'pg-float-a absolute top-[28%] right-[22%] w-10 h-10 text-orange-400/[0.09] ' +
              (introPhase === 'assets' ? 'opacity-100' : 'opacity-0')
            }
          />
          <Cpu
            className={
              'pg-float-b absolute bottom-[28%] left-[22%] w-11 h-11 text-amber-500/[0.08] ' +
              (introPhase === 'assets' ? 'opacity-100' : 'opacity-0')
            }
          />
        </div>

        {/* Company branding fades in after assets animation */}
        {introPhase === 'company' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <ProgienceLogo size="xl" className="mb-8" />
              <h1 className="text-5xl sm:text-6xl font-bold text-orange-900 mb-2">
                Progience ITAM
              </h1>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Track hardware inventory across offices, assign devices to employees, resolve maintenance tickets, and monitor software license spend from one unified workspace.
              </p>
            </div>
          </div>
        )}

        {/* CTA buttons appear after company branding */}
        {introPhase === 'cta' && (
          <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl font-bold text-orange-900 mb-4">
                Progience ITAM
              </h1>
              <p className="text-slate-600 text-lg mb-12 max-w-2xl">
                Track hardware inventory across offices, assign devices to employees, resolve maintenance tickets, and monitor software license spend from one unified workspace.
              </p>

              {/* IT Asset Rating Display */}
              {showRating && (
                <div className="mt-8 inline-block space-x-1">
                  <div className="flex text-2xl text-yellow-500">
                    <Star className="w-5 h-5" />
                    <Star className="w-5 h-5" />
                    <Star className="w-5 h-5" />
                    <Star className="w-5 h-5" />
                    <Star className="w-5 h-5" />
                  </div>
                  <p className="text-slate-600 text-sm mt-2">Average rating: 4.8/5</p>
                </div>
              )}

              {/* Call to Action Buttons */}
              <div className="mt-10 flex gap-4 flex-wrap justify-center">
                <a
                  href="/login"
                  className="pg-btn-primary text-sm font-semibold px-6 py-3 rounded-xl transition-colors hover:opacity-90"
                >
                  Sign in to your workspace
                </a>
                <a
                  href="/assets"
                  className="pg-btn-ghost text-sm font-semibold px-6 py-3 rounded-xl border border-orange-400 text-orange-600 transition-colors hover:bg-orange-50"
                >
                  Browse assets (demo)
                </a>
              </div>
            </div>
          </main>
        )}

        {/* Initial state: just show the floating assets */}
        {introPhase === 'assets' && (
          <div className="flex min-h-screen items-center justify-center px-4 py-12">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <Laptop className="pg-float-a absolute top-[7%] left-[8%] w-16 h-16 text-orange-500/[0.09]" />
              <Server className="pg-float-b absolute top-[14%] right-[10%] w-14 h-14 text-amber-500/[0.09]" />
              <Monitor className="pg-float-c absolute top-[44%] left-[4%] w-16 h-16 text-orange-600/[0.08]" />
              <Wifi className="pg-float-a absolute top-[52%] right-[6%] w-12 h-12 text-amber-500/[0.09]" />
              <Smartphone className="pg-float-b absolute bottom-[14%] left-[12%] w-12 h-12 text-orange-500/[0.08]" />
              <Printer className="pg-float-c absolute bottom-[8%] right-[14%] w-14 h-14 text-amber-600/[0.08]" />
              <KeyRound className="pg-float-a absolute top-[28%] right-[22%] w-10 h-10 text-orange-400/[0.09]" />
              <Cpu className="pg-float-b absolute bottom-[28%] left-[22%] w-11 h-11 text-amber-500/[0.08]" />
            </div>
          </div>
        )}
      </AppShell>
    </div>
  );
}