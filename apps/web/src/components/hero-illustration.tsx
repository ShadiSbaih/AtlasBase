'use client';

import { useState } from 'react';
import { Check, Copy, Terminal, Network, Code2, Database } from 'lucide-react';

const CODE_SNIPPETS = {
  sdk: `import { createClient } from '@atlasbase/sdk';

// Initialize with project URL and anonymous key
const atlas = createClient({
  projectUrl: 'https://api.atlasbase.io',
  anonKey: process.env.ATLASBASE_ANON_KEY!,
});

// Type-safe query with sub-millisecond execution
const { data, error } = await atlas
  .from('telemetry')
  .select('id, node_id, latency_ms, status')
  .order('created_at', { ascending: false })
  .limit(10);`,

  cli: `$ npx @atlasbase/cli init my-project
$ cd my-project && atlasbase dev

[engine] Connected to PostgreSQL 16.4 on port 5432
[gateway] REST API online at http://localhost:3000/api
[realtime] WebSocket daemon listening on ws://localhost:3000
[studio] Developer Console running at http://localhost:3001
[ready] Cluster online in 842ms`,

  sql: `SELECT
  projects.id,
  projects.name,
  projects.slug,
  COUNT(tables.id) AS table_count,
  ROUND(AVG(telemetry.latency_ms), 2) AS avg_latency_ms
FROM projects
LEFT JOIN tables ON tables.project_id = projects.id
LEFT JOIN telemetry ON telemetry.project_id = projects.id
WHERE projects.status = 'active'
GROUP BY projects.id, projects.name, projects.slug
ORDER BY avg_latency_ms ASC
LIMIT 5;`,
};

export function HeroIllustration() {
  const [activeTab, setActiveTab] = useState<'arch' | 'cli' | 'sdk' | 'sql'>('arch');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (activeTab === 'arch') return;
    await navigator.clipboard.writeText(CODE_SNIPPETS[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-[8px] border border-[#3a3a3a] bg-[#1f1f1c] shadow-2xl overflow-hidden font-mono">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between border-b border-[#3a3a3a] bg-[#151515] px-4 py-2.5">
        <div className="flex items-center gap-2">
          {/* Mac/Terminal Window Dots in Iron/Graphite */}
          <div className="flex items-center gap-1.5 mr-2">
            <span className="size-2.5 rounded-full bg-[#3a3a3a]" />
            <span className="size-2.5 rounded-full bg-[#3a3a3a]" />
            <span className="size-2.5 rounded-full bg-[#3a3a3a]" />
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('arch')}
              className={`flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                activeTab === 'arch'
                  ? 'bg-[#282828] text-[#faff69] font-semibold'
                  : 'text-[#a0a0a0] hover:text-[#e5e7eb] hover:bg-[#282828]/50'
              }`}
            >
              <Network size={12} />
              <span>architecture.svg</span>
            </button>
            <button
              onClick={() => setActiveTab('sdk')}
              className={`flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                activeTab === 'sdk'
                  ? 'bg-[#282828] text-[#faff69] font-semibold'
                  : 'text-[#a0a0a0] hover:text-[#e5e7eb] hover:bg-[#282828]/50'
              }`}
            >
              <Code2 size={12} />
              <span>atlasbase.ts</span>
            </button>
            <button
              onClick={() => setActiveTab('cli')}
              className={`flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                activeTab === 'cli'
                  ? 'bg-[#282828] text-[#faff69] font-semibold'
                  : 'text-[#a0a0a0] hover:text-[#e5e7eb] hover:bg-[#282828]/50'
              }`}
            >
              <Terminal size={12} />
              <span>quickstart.sh</span>
            </button>
            <button
              onClick={() => setActiveTab('sql')}
              className={`flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                activeTab === 'sql'
                  ? 'bg-[#282828] text-[#faff69] font-semibold'
                  : 'text-[#a0a0a0] hover:text-[#e5e7eb] hover:bg-[#282828]/50'
              }`}
            >
              <Database size={12} />
              <span>query.sql</span>
            </button>
          </div>
        </div>

        {/* Copy button for code tabs */}
        {activeTab !== 'arch' && (
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-[4px] px-2 py-0.5 text-[11px] text-[#a0a0a0] hover:text-[#ffffff] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check size={12} className="text-[#faff69]" />
                <span className="text-[#faff69]">Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} />
                <span>Copy</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Main Preview Area */}
      <div className="bg-[#151515] p-3 sm:p-5">
        {activeTab === 'arch' ? (
          <div className="relative w-full overflow-hidden rounded-[6px] border border-[#3a3a3a] bg-[#151515]">
            {/* High-Precision Phosphor Architecture SVG */}
            <svg
              viewBox="0 0 600 420"
              className="w-full h-auto select-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* 20px Grid Matrix Pattern */}
                <pattern
                  id="tech-grid"
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 20 0 L 0 0 0 20"
                    fill="none"
                    stroke="#282828"
                    strokeWidth="0.5"
                    strokeOpacity="0.6"
                  />
                </pattern>

                {/* Electric Lime Glow Linear Gradient */}
                <linearGradient id="lime-beam" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3a3a3a" />
                  <stop offset="50%" stopColor="#faff69" />
                  <stop offset="100%" stopColor="#3a3a3a" />
                </linearGradient>

                <linearGradient id="vertical-beam" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#faff69" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#3a3a3a" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Background Grid */}
              <rect width="600" height="420" fill="#151515" />
              <rect width="600" height="420" fill="url(#tech-grid)" />

              {/* ───────────────────────────────────────────────────────────── */}
              {/* TOP TIER: CLIENT APPLICATIONS */}
              {/* ───────────────────────────────────────────────────────────── */}
              <rect
                x="30"
                y="20"
                width="540"
                height="46"
                rx="6"
                fill="#1f1f1c"
                stroke="#3a3a3a"
                strokeWidth="1"
              />
              <text x="46" y="40" fill="#a0a0a0" fontSize="10" fontWeight="600" letterSpacing="0.1em">
                CLIENT APPLICATIONS &amp; SDKs
              </text>
              <g transform="translate(46, 48)">
                <text x="0" y="8" fill="#dfdfdf" fontSize="11" fontWeight="500">
                  Next.js App
                </text>
                <text x="120" y="8" fill="#3a3a3a" fontSize="11">|</text>
                <text x="136" y="8" fill="#dfdfdf" fontSize="11" fontWeight="500">
                  React Native
                </text>
                <text x="250" y="8" fill="#3a3a3a" fontSize="11">|</text>
                <text x="266" y="8" fill="#dfdfdf" fontSize="11" fontWeight="500">
                  Node / Go Workers
                </text>
                <text x="410" y="8" fill="#3a3a3a" fontSize="11">|</text>
                <text x="426" y="8" fill="#faff69" fontSize="11" fontWeight="600">
                  @atlasbase/sdk
                </text>
              </g>

              {/* Bus connecting Clients to Engine */}
              <line x1="120" y1="66" x2="120" y2="105" stroke="#3a3a3a" strokeWidth="1" />
              <line x1="300" y1="66" x2="300" y2="105" stroke="#faff69" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="480" y1="66" x2="480" y2="105" stroke="#3a3a3a" strokeWidth="1" />

              {/* Animated Data Packets descending */}
              <circle cx="300" cy="85" r="2.5" fill="#faff69">
                <animate attributeName="cy" from="66" to="105" dur="1.2s" repeatCount="indefinite" />
              </circle>

              {/* ───────────────────────────────────────────────────────────── */}
              {/* MIDDLE TIER: ATLASBASE GATEWAY SERVICES */}
              {/* ───────────────────────────────────────────────────────────── */}

              {/* 1. REST Gateway */}
              <rect
                x="30"
                y="105"
                width="165"
                height="80"
                rx="6"
                fill="#1f1f1c"
                stroke="#3a3a3a"
                strokeWidth="1"
              />
              <circle cx="46" cy="122" r="3" fill="#a0a0a0" />
              <text x="56" y="125" fill="#ffffff" fontSize="11" fontWeight="600">
                REST Gateway
              </text>
              <text x="46" y="146" fill="#a0a0a0" fontSize="9">
                • Auto CRUD generator
              </text>
              <text x="46" y="160" fill="#a0a0a0" fontSize="9">
                • Scoped JWT auth / keys
              </text>
              <text x="46" y="174" fill="#dfdfdf" fontSize="9">
                port :3000/api
              </text>

              {/* 2. Realtime Streamer (Highlighted Accent Node) */}
              <rect
                x="218"
                y="105"
                width="164"
                height="80"
                rx="6"
                fill="#161600"
                stroke="#4f5100"
                strokeWidth="1.2"
              />
              <circle cx="234" cy="122" r="3.5" fill="#faff69">
                <animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <text x="244" y="125" fill="#faff69" fontSize="11" fontWeight="700">
                Realtime Engine
              </text>
              <text x="234" y="146" fill="#faff69" fontSize="9" opacity="0.9">
                • WebSocket pub/sub
              </text>
              <text x="234" y="160" fill="#faff69" fontSize="9" opacity="0.9">
                • Sub-ms table streams
              </text>
              <text x="234" y="174" fill="#a0a0a0" fontSize="9">
                WAL live emitter
              </text>

              {/* 3. Object Storage */}
              <rect
                x="405"
                y="105"
                width="165"
                height="80"
                rx="6"
                fill="#1f1f1c"
                stroke="#3a3a3a"
                strokeWidth="1"
              />
              <circle cx="421" cy="122" r="3" fill="#a0a0a0" />
              <text x="431" y="125" fill="#ffffff" fontSize="11" fontWeight="600">
                Object Storage
              </text>
              <text x="421" y="146" fill="#a0a0a0" fontSize="9">
                • S3-compatible API
              </text>
              <text x="421" y="160" fill="#a0a0a0" fontSize="9">
                • Presigned direct uploads
              </text>
              <text x="421" y="174" fill="#dfdfdf" fontSize="9">
                Public &amp; private buckets
              </text>

              {/* Connections between Gateway and PostgreSQL Engine */}
              <line x1="112" y1="185" x2="112" y2="225" stroke="#3a3a3a" strokeWidth="1" />
              <line x1="300" y1="185" x2="300" y2="225" stroke="#faff69" strokeWidth="1.5" />
              <line x1="487" y1="185" x2="487" y2="225" stroke="#3a3a3a" strokeWidth="1" />

              {/* Circuit Junction points */}
              <circle cx="112" cy="225" r="3" fill="#3a3a3a" />
              <circle cx="300" cy="225" r="3.5" fill="#faff69" />
              <circle cx="487" cy="225" r="3" fill="#3a3a3a" />

              {/* ───────────────────────────────────────────────────────────── */}
              {/* BOTTOM TIER: POSTGRESQL CLUSTER CORE */}
              {/* ───────────────────────────────────────────────────────────── */}
              <rect
                x="30"
                y="225"
                width="540"
                height="135"
                rx="8"
                fill="#1f1f1c"
                stroke="#3a3a3a"
                strokeWidth="1"
              />

              {/* DB Header */}
              <rect x="30" y="225" width="540" height="28" rx="8" fill="#151515" />
              <line x1="30" y1="253" x2="570" y2="253" stroke="#3a3a3a" strokeWidth="1" />
              <text x="46" y="243" fill="#ffffff" fontSize="11" fontWeight="700">
                POSTGRESQL 16.4 CORE ENGINE
              </text>
              <text x="245" y="243" fill="#faff69" fontSize="9" fontWeight="600">
                [ACID STRICT]
              </text>
              <text x="330" y="243" fill="#a0a0a0" fontSize="9">
                SCHEMA ISOLATION: MULTI-TENANT
              </text>

              {/* DB Internals: 3 Sub-Blocks */}
              {/* Block A: Schema Engine */}
              <rect
                x="46"
                y="266"
                width="155"
                height="80"
                rx="4"
                fill="#151515"
                stroke="#282828"
                strokeWidth="1"
              />
              <text x="58" y="284" fill="#ffffff" fontSize="10" fontWeight="600">
                Tenant Schema
              </text>
              <text x="58" y="302" fill="#a0a0a0" fontSize="8.5">
                • Relational tables &amp; FKs
              </text>
              <text x="58" y="316" fill="#a0a0a0" fontSize="8.5">
                • B-Tree &amp; GIN indexes
              </text>
              <text x="58" y="330" fill="#faff69" fontSize="8.5">
                100% Native SQL
              </text>

              {/* Block B: Realtime WAL Emitter */}
              <rect
                x="222"
                y="266"
                width="156"
                height="80"
                rx="4"
                fill="#161600"
                stroke="#4f5100"
                strokeWidth="1"
              />
              <text x="234" y="284" fill="#faff69" fontSize="10" fontWeight="700">
                Logical WAL Emitter
              </text>
              <text x="234" y="302" fill="#faff69" fontSize="8.5" opacity="0.9">
                • Write-Ahead Log tap
              </text>
              <text x="234" y="316" fill="#faff69" fontSize="8.5" opacity="0.9">
                • pg_notify broadcast
              </text>
              <text x="234" y="330" fill="#dfdfdf" fontSize="8.5">
                Latency: &lt; 0.8ms
              </text>

              {/* Block C: Connection Pooler */}
              <rect
                x="398"
                y="266"
                width="156"
                height="80"
                rx="4"
                fill="#151515"
                stroke="#282828"
                strokeWidth="1"
              />
              <text x="410" y="284" fill="#ffffff" fontSize="10" fontWeight="600">
                PgBouncer Pool
              </text>
              <text x="410" y="302" fill="#a0a0a0" fontSize="8.5">
                • Transaction mode
              </text>
              <text x="410" y="316" fill="#a0a0a0" fontSize="8.5">
                • Up to 10k connections
              </text>
              <text x="410" y="330" fill="#a0a0a0" fontSize="8.5">
                Zero cold starts
              </text>

              {/* ───────────────────────────────────────────────────────────── */}
              {/* TELEMETRY STATUS LINE */}
              {/* ───────────────────────────────────────────────────────────── */}
              <rect x="30" y="375" width="540" height="30" rx="4" fill="#151515" stroke="#3a3a3a" strokeWidth="1" />
              <circle cx="48" cy="390" r="3.5" fill="#faff69">
                <animate attributeName="opacity" values="1;0.4;1" dur="1s" repeatCount="indefinite" />
              </circle>
              <text x="58" y="393" fill="#faff69" fontSize="10" fontWeight="700">
                LIVE ENGINE CLUSTER: ONLINE
              </text>
              <text x="240" y="393" fill="#a0a0a0" fontSize="9.5">
                p99: 0.74ms | tx/sec: 14,280 | durability: sync_commit
              </text>
              {/* Blinking Phosphor Lime Cursor */}
              <rect x="546" y="384" width="6" height="12" fill="#faff69">
                <animate attributeName="opacity" values="1;0;1" dur="0.9s" repeatCount="indefinite" />
              </rect>
            </svg>
          </div>
        ) : (
          <pre className="overflow-x-auto rounded-[6px] border border-[#3a3a3a] bg-[#151515] p-4 text-[13px] leading-[1.6] text-[#e5e7eb]">
            <code>
              {activeTab === 'cli' ? (
                <span>
                  <span className="text-[#faff69] font-bold">$ </span>
                  npx @atlasbase/cli init my-project
                  <br />
                  <span className="text-[#faff69] font-bold">$ </span>
                  cd my-project &amp;&amp; atlasbase dev
                  <br />
                  <br />
                  <span className="text-[#a0a0a0]">[engine] Connected to PostgreSQL 16.4 on port 5432</span>
                  <br />
                  <span className="text-[#a0a0a0]">[gateway] REST API online at http://localhost:3000/api</span>
                  <br />
                  <span className="text-[#a0a0a0]">[realtime] WebSocket daemon listening on ws://localhost:3000</span>
                  <br />
                  <span className="text-[#a0a0a0]">[studio] Developer Console running at http://localhost:3001</span>
                  <br />
                  <span className="text-[#faff69] font-semibold">[ready] Cluster online in 842ms</span>
                </span>
              ) : (
                CODE_SNIPPETS[activeTab]
              )}
            </code>
          </pre>
        )}
      </div>

      {/* Terminal Footer Bar */}
      <div className="flex items-center justify-between border-t border-[#3a3a3a] bg-[#151515] px-4 py-2 text-[11px] text-[#a0a0a0]">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-[#faff69]" />
          <span>atlasbase-daemon v1.0.4 (production)</span>
        </div>
        <div className="flex items-center gap-3">
          <span>PostgreSQL 16.4</span>
          <span className="text-[#3a3a3a]">|</span>
          <span className="text-[#faff69]">0.8ms WAL latency</span>
        </div>
      </div>
    </div>
  );
}

