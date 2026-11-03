'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Database,
  ShieldCheck,
  Radio,
  FolderOpen,
  Code2,
  Terminal,
  ArrowRight,
  Copy,
  Check,
} from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { SplashLoader } from '@/components/splash-loader';

const features = [
  {
    icon: Database,
    title: 'PostgreSQL Database Engine',
    description:
      'Full, standard PostgreSQL with connection pooling, visual schema editor, and direct SQL execution. No dialect compromises or vendor lock-in.',
    exploreText: 'View database architecture →',
  },
  {
    icon: Code2,
    title: 'Instant Type-Safe REST APIs',
    description:
      'Automated CRUD endpoints generated dynamically for every relation in your schema, complete with granular filtering, ordering, pagination, and scoped keys.',
    exploreText: 'Explore REST endpoints →',
  },
  {
    icon: Radio,
    title: 'Realtime WebSocket Channels',
    description:
      'Subscribe to live database mutations with low latency. Stream INSERT, UPDATE, and DELETE events isolated by table and client authority.',
    exploreText: 'Inspect realtime channels →',
  },
  {
    icon: FolderOpen,
    title: 'High-Throughput Object Storage',
    description:
      'Provision public or private asset buckets with fine-grained access policies, direct presigned uploads, and ultra-fast edge delivery.',
    exploreText: 'Configure storage buckets →',
  },
  {
    icon: ShieldCheck,
    title: 'Turnkey Auth & Access Control',
    description:
      'Production-grade identity management with JWT token rotation, session tokens, OAuth providers, and cryptographically signed anon and service keys.',
    exploreText: 'Review auth policies →',
  },
  {
    icon: Terminal,
    title: 'Interactive SQL Workbench',
    description:
      'Embedded query studio powered by Monaco. Execute arbitrary DDL and DML queries with syntax highlighting, schema introspection, and execution history.',
    exploreText: 'Launch SQL editor →',
  },
];

export default function Home() {
  const [copiedCli, setCopiedCli] = useState(false);

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText('npx atlasbase init');
      setCopiedCli(true);
      setTimeout(() => setCopiedCli(false), 2000);
    } catch {
      // clipboard write fallback
    }
  };

  return (
    <div className="min-h-screen bg-[#151515] text-[#e5e7eb] font-sans selection:bg-[#faff69] selection:text-[#151515] flex flex-col justify-between">
      {/* Premium Startup Splash Overlay */}
      <SplashLoader />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 h-16 border-b border-[#3a3a3a] bg-[#151515]/95 backdrop-blur-xs">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6">
          <div className="flex items-center gap-10">
            {/* Wordmark Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <BrandLogo size={26} withWordmark />
            </Link>

            {/* Nav links */}
            <nav className="hidden items-center gap-8 text-[14px] font-medium text-[#a0a0a0] md:flex">
              <Link
                href="/coming-soon?feature=product"
                className="hover:text-[#ffffff] transition-colors"
              >
                Product
              </Link>
              <Link
                href="/coming-soon?feature=developers"
                className="hover:text-[#ffffff] transition-colors"
              >
                Developers
              </Link>
              <Link
                href="/coming-soon?feature=pricing"
                className="hover:text-[#ffffff] transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="/coming-soon?feature=docs"
                className="hover:text-[#ffffff] transition-colors"
              >
                Docs
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-[14px] font-medium text-[#dfdfdf] hover:text-[#ffffff] transition-colors px-2 py-1"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="rounded-[8px] bg-[#faff69] px-4 py-2 text-[14px] font-semibold text-[#151515] shadow-xs hover:bg-[#fbff46] transition-colors"
            >
              Start free trial
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section: Centered & Minimalist */}
        <section className="relative isolate overflow-hidden px-6 pt-20 pb-20 sm:pt-28 sm:pb-32">
          {/* Subtle Ambient Radial Glow in Electric Lime */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[360px] sm:w-[820px] sm:h-[460px] bg-[#faff69]/[0.055] blur-[140px] rounded-full -z-10"
          />

          <div className="mx-auto max-w-[940px] text-center flex flex-col items-center">
            {/* Announcement / Status Pill Badge */}
            <Link
              href="/coming-soon?feature=v1"
              className="inline-flex items-center gap-2 rounded-full border border-[#3a3a3a] bg-[#1f1f1c]/90 px-3.5 py-1 text-xs text-[#a0a0a0] backdrop-blur-xs transition-colors hover:border-[#faff69]/40 hover:text-[#ffffff] group mb-8"
            >
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#faff69]" />
              <span className="font-mono font-medium text-[#faff69]">AtlasBase 1.0</span>
              <span className="text-[#a0a0a0]">is now live</span>
              <ArrowRight size={12} className="text-[#a0a0a0] transition-transform group-hover:translate-x-0.5 group-hover:text-[#faff69]" />
            </Link>

            {/* Display Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-[#ffffff] tracking-tight leading-[1.08] text-balance">
              Production Postgres.
              <br />
              Instant APIs &amp;{' '}
              <span className="text-[#faff69]">Realtime Streams</span>.
            </h1>

            {/* Subtext: Concise 1-2 sentence description */}
            <p className="mt-6 text-[17px] sm:text-[19px] leading-[1.6] text-[#bcbcbb] max-w-2xl text-balance">
              Deploy dedicated PostgreSQL clusters with automated schema-to-REST generation,
              sub-millisecond WebSocket channels, and turnkey access control — zero boilerplate.
            </p>

            {/* CTA Row */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#faff69] px-6 py-3 text-[15px] sm:text-[16px] font-semibold text-[#151515] shadow-xs hover:bg-[#fbff46] transition-colors"
              >
                <span>Deploy Free Project</span>
                <ArrowRight size={16} />
              </Link>

              <button
                type="button"
                onClick={handleCopyCli}
                className="inline-flex items-center gap-3 rounded-[8px] border border-[#3a3a3a] bg-[#1f1f1c] px-4 py-3 font-mono text-[13px] sm:text-[14px] text-[#e5e7eb] hover:border-[#525252] hover:bg-[#282828] transition-colors cursor-pointer group"
                title="Copy command to clipboard"
              >
                <span className="text-[#a0a0a0] select-none">$</span>
                <span>npx atlasbase init</span>
                <span className="ml-1 flex items-center text-[#a0a0a0] group-hover:text-[#faff69] transition-colors">
                  {copiedCli ? (
                    <Check size={15} className="text-[#faff69]" />
                  ) : (
                    <Copy size={15} />
                  )}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Feature Cards Section */}
        <section className="mx-auto max-w-[1200px] px-6 py-24 sm:py-28">
          <div className="mb-12">
            <span className="text-[12px] font-semibold tracking-[0.1em] text-[#faff69] uppercase font-mono">
              SYSTEM ARCHITECTURE
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#ffffff]">
              Enterprise-grade PostgreSQL infrastructure, packaged for developer velocity.
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-[8px] border border-[#3a3a3a] bg-[#1f1f1c] p-7 flex flex-col justify-between"
                >
                  <div>
                    {/* 56px square with lime-outlined icon (2px stroke #faff69) */}
                    <div className="h-14 w-14 rounded-[8px] border border-[#3a3a3a] bg-[#151515] flex items-center justify-center text-[#faff69] mb-6">
                      <Icon size={24} strokeWidth={2} />
                    </div>

                    <h3 className="text-[20px] font-semibold text-[#ffffff] tracking-tight">
                      {feature.title}
                    </h3>

                    <p className="mt-3 text-[14px] leading-[1.5] text-[#dfdfdf]">
                      {feature.description}
                    </p>
                  </div>

                  {/* Lime link footer */}
                  <div className="mt-6 pt-4 border-t border-[#282828]">
                    <Link
                      href="/coming-soon?feature=docs"
                      className="text-[14px] font-medium text-[#faff69] hover:underline inline-flex items-center gap-1"
                    >
                      {feature.exploreText}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Final CTA / Install Section */}
        <section className="mx-auto max-w-[1200px] px-6 pb-24">
          <div className="rounded-[8px] border border-[#3a3a3a] bg-[#1f1f1c] p-8 sm:p-14 text-center">
            <span className="text-[12px] font-semibold tracking-[0.1em] text-[#faff69] uppercase font-mono">
              INSTANT PROVISIONING
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[#ffffff] tracking-tight">
              Deploy your{' '}
              <span className="bg-[#faff69] text-[#151515] px-2 py-0.5 rounded-[4px]">
                AtlasBase
              </span>{' '}
              cloud in seconds.
            </h2>
            <p className="mt-4 text-[16px] text-[#dfdfdf] max-w-xl mx-auto">
              Self-host with full autonomy or connect in milliseconds with our isomorphic TypeScript SDK.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/register"
                className="rounded-[8px] bg-[#faff69] px-6 py-3 text-[16px] font-semibold text-[#151515] shadow-xs hover:bg-[#fbff46] transition-colors"
              >
                Create Developer Account
              </Link>
              <Link
                href="/coming-soon?feature=docs"
                className="rounded-[8px] border border-[#3a3a3a] bg-transparent px-6 py-3 text-[16px] font-semibold text-[#e5e7eb] hover:bg-[#282828] transition-colors"
              >
                Read documentation
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#3a3a3a] bg-[#151515] py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <BrandLogo size={20} withWordmark />
              <span className="text-[12px] text-[#a0a0a0] ml-2">
                — High-Performance Developer Cloud for PostgreSQL
              </span>
            </div>

            <nav className="flex flex-wrap items-center gap-6 text-[13px] text-[#a0a0a0]">
              <Link href="/coming-soon?feature=docs" className="hover:text-[#ffffff] transition-colors">
                Documentation
              </Link>
              <Link href="/coming-soon?feature=pricing" className="hover:text-[#ffffff] transition-colors">
                Pricing
              </Link>
              <Link href="/coming-soon?feature=terms" className="hover:text-[#ffffff] transition-colors">
                Terms of Service
              </Link>
              <Link href="/coming-soon?feature=privacy" className="hover:text-[#ffffff] transition-colors">
                Privacy Policy
              </Link>
            </nav>
          </div>

          <div className="mt-8 border-t border-[#282828] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#a0a0a0]">
            <span>© {new Date().getFullYear()} AtlasBase. Released under Apache-2.0.</span>
            <span className="font-mono text-[11px] text-[#a0a0a0]">
              terminal mode: <span className="text-[#faff69]">online</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
