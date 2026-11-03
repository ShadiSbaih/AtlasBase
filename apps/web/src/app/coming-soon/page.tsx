'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';

const FEATURE_NAMES: Record<string, string> = {
  pricing: 'Pricing & Plans',
  docs: 'Documentation',
  developers: 'Developer Portal',
  product: 'Product Overview',
  changelog: 'Changelog',
  database: 'Database Engine',
  auth: 'Authentication',
  realtime: 'Realtime Subscriptions',
  storage: 'File Storage',
  sdk: 'SDK Reference',
  cli: 'CLI Tooling',
  status: 'System Status',
  about: 'About',
  careers: 'Careers',
  contact: 'Contact',
  privacy: 'Privacy Policy',
  terms: 'Terms of Service',
  security: 'Security Center',
};

function ComingSoonContent() {
  const searchParams = useSearchParams();
  const featureParam = (searchParams.get('feature') ?? '').toLowerCase();
  const featureName = FEATURE_NAMES[featureParam] ?? 'This section';

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#151515] text-[#e5e7eb] font-sans selection:bg-[#faff69] selection:text-[#151515] flex flex-col justify-between">
      {/* Header */}
      <header className="h-16 border-b border-[#3a3a3a] bg-[#151515]">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2 group">
            <BrandLogo size={24} withWordmark />
          </Link>

          <Link
            href="/"
            className="flex items-center gap-1.5 text-[14px] font-medium text-[#a0a0a0] hover:text-[#ffffff] transition-colors"
          >
            <ArrowLeft size={14} />
            Back to home
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-[640px] px-6 py-20 text-center my-auto">
        {/* Pill Button: 9999px border-radius, Dark Olive (#4f5100) background, Electric Lime text */}
        <div className="inline-flex items-center rounded-full bg-[#4f5100]/40 border border-[#4f5100] px-3.5 py-1 text-[12px] font-semibold tracking-[0.1em] text-[#faff69] uppercase font-mono mb-8">
          {featureName}
        </div>

        {/* Display Headline */}
        <h1 className="text-4xl sm:text-5xl font-black text-[#ffffff] tracking-tight">
          Coming Soon
        </h1>

        {/* Subtext in Bone (#dfdfdf) */}
        <p className="mt-4 text-[16px] leading-[1.5] text-[#dfdfdf] max-w-md mx-auto">
          This surface is currently in active development. Enter your email to receive an update when the release drops.
        </p>

        {/* Form */}
        <div className="mt-8 max-w-md mx-auto">
          {!subscribed ? (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-center gap-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@example.com"
                className="w-full rounded-[4px] border border-[#414141] bg-[#1f1f1c] px-3.5 py-2.5 text-[14px] font-mono text-[#ffffff] placeholder:text-[#a0a0a0] focus:border-[#faff69] focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto shrink-0 rounded-[8px] bg-[#faff69] px-5 py-2.5 text-[14px] font-semibold text-[#151515] hover:bg-[#fbff46] transition-colors cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Notify me'}
              </button>
            </form>
          ) : (
            <div className="flex items-center justify-center gap-2 rounded-[8px] border border-[#3a3a3a] bg-[#1f1f1c] p-3 text-[14px] text-[#e5e7eb]">
              <Check size={16} className="text-[#faff69]" />
              <span>We will notify {email} when this section goes live.</span>
            </div>
          )}
        </div>

        <div className="mt-10">
          <Link
            href="/dashboard"
            className="text-[13px] font-mono text-[#a0a0a0] hover:text-[#faff69] transition-colors"
          >
            ← Return to Studio Console
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#3a3a3a] bg-[#151515] py-6">
        <div className="mx-auto max-w-[1200px] px-6 flex items-center justify-between text-[12px] text-[#a0a0a0]">
          <span>© {new Date().getFullYear()} AtlasBase.</span>
          <span className="font-mono text-[11px]">
            phosphor status: <span className="text-[#faff69]">ready</span>
          </span>
        </div>
      </footer>
    </div>
  );
}

export default function ComingSoonPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#151515] flex items-center justify-center text-xs text-[#a0a0a0] font-mono">
          loading terminal...
        </div>
      }
    >
      <ComingSoonContent />
    </Suspense>
  );
}
