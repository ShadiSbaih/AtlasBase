import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Database,
  FolderOpen,
  KeyRound,
  Radio,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { CopyInstallCommand } from '@/components/copy-install-command';

export const metadata: Metadata = {
  title: 'The developer workspace for PostgreSQL',
  description:
    'Build on standard PostgreSQL with generated REST APIs, realtime updates, authentication, and object storage in one developer workspace.',
};

const capabilities = [
  {
    icon: Code2,
    title: 'REST APIs',
    description:
      'CRUD endpoints come from your schema, with filtering, ordering, and pagination built in.',
  },
  {
    icon: Radio,
    title: 'Realtime',
    description:
      'Subscribe to table changes over WebSockets and keep connected clients up to date.',
  },
];

const supportingTools = [
  {
    icon: ShieldCheck,
    title: 'Authentication',
    description: 'Manage project users, OAuth providers, and access rules.',
  },
  {
    icon: FolderOpen,
    title: 'Object storage',
    description: 'Organize files in public or private buckets.',
  },
  {
    icon: Braces,
    title: 'TypeScript SDK',
    description: 'Use one client for queries, auth, realtime, and files.',
  },
];

const faqs = [
  {
    question: 'Does AtlasBase use standard PostgreSQL?',
    answer:
      'Yes. AtlasBase is built around PostgreSQL, so you can work with familiar SQL and relational tables.',
  },
  {
    question: 'Do I need to build my own CRUD API?',
    answer:
      'AtlasBase generates REST endpoints for your project tables. The endpoints support common filters, ordering, and pagination.',
  },
  {
    question: 'Can I still write SQL directly?',
    answer:
      'Yes. The SQL workbench lets you run queries and manage your schema directly.',
  },
  {
    question: 'Can I self-host AtlasBase?',
    answer:
      'Yes. AtlasBase is designed to be self-hosted, and its JavaScript SDK can also connect to your project from an app.',
  },
  {
    question: 'What can I do with the JavaScript SDK?',
    answer:
      'The SDK supports database queries, authentication, realtime subscriptions, and storage operations from JavaScript or TypeScript.',
  },
];

function ProjectPreview() {
  return (
    <figure className="project-preview" aria-label="AtlasBase project preview">
      <div className="preview-chrome">
        <div className="preview-window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="preview-path">
          <span>atlasbase</span>
          <span className="preview-path-divider">/</span>
          <span>field-notes</span>
        </div>
        <span className="preview-chrome-label">Workspace</span>
      </div>

      <div className="preview-workspace">
        <div className="preview-rail" aria-hidden="true">
          <div className="preview-rail-logo">
            <BrandLogo size={23} />
          </div>
          <span className="preview-rail-item preview-rail-item-active">
            <Database size={14} />
            Database
          </span>
          <span className="preview-rail-item">
            <Code2 size={14} />
            API
          </span>
          <span className="preview-rail-item">
            <Radio size={14} />
            Realtime
          </span>
          <span className="preview-rail-item">
            <KeyRound size={14} />
            Auth
          </span>
        </div>

        <div className="preview-main">
          <div className="preview-heading">
            <div>
              <p className="preview-breadcrumb">Database / Tables</p>
              <h2>field-notes</h2>
            </div>
            <span className="preview-project-chip">
              <span className="preview-status-dot" />
              Project
            </span>
          </div>

          <div className="preview-table-wrap">
            <div className="preview-table-title">
              <div className="preview-table-name">
                <Database size={14} />
                <span>public.tasks</span>
              </div>
              <span>3 columns</span>
            </div>
            <table className="preview-table">
              <thead>
                <tr>
                  <th>id</th>
                  <th>title</th>
                  <th>status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="preview-cell-muted">01</td>
                  <td>Sketch schema</td>
                  <td><span className="preview-state preview-state-active">in progress</span></td>
                </tr>
                <tr>
                  <td className="preview-cell-muted">02</td>
                  <td>Wire the API</td>
                  <td><span className="preview-state">queued</span></td>
                </tr>
                <tr>
                  <td className="preview-cell-muted">03</td>
                  <td>Stream updates</td>
                  <td><span className="preview-state">queued</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="preview-flow" aria-hidden="true">
            <span />
          </div>

          <div className="preview-destinations">
            <div className="preview-destination">
              <span className="destination-icon"><Code2 size={15} /></span>
              <span><strong>REST API</strong><small>Generated from schema</small></span>
              <Check size={14} className="destination-check" />
            </div>
            <div className="preview-destination">
              <span className="destination-icon"><Radio size={15} /></span>
              <span><strong>Realtime</strong><small>Table change events</small></span>
              <Check size={14} className="destination-check" />
            </div>
          </div>
        </div>
      </div>

      <figcaption className="preview-caption">
        <span><span className="preview-status-dot" /> Your schema is the starting point</span>
        <span>PostgreSQL <span aria-hidden="true">·</span> API <span aria-hidden="true">·</span> Realtime</span>
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="landing-container header-inner">
          <Link href="/" className="brand-link" aria-label="AtlasBase home">
            <BrandLogo size={30} withWordmark />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href="#platform">Platform</Link>
            <Link href="#features">Features</Link>
            <Link href="#faq">FAQs</Link>
            <Link href="/coming-soon?feature=docs">Docs</Link>
          </nav>

          <div className="header-actions">
            <Link href="/login" className="sign-in-link">Sign in</Link>
            <Link href="/register" className="button button-primary header-cta">
              Get started <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="landing-container hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-mark" /> The developer workspace for PostgreSQL</p>
            <h1 id="hero-title">
              Postgres at the core.
              <span>The rest comes connected.</span>
            </h1>
            <p className="hero-description">
              Shape your schema in a visual editor or SQL. Build on generated REST APIs,
              realtime updates, authentication, and storage from one project.
            </p>
            <div className="hero-actions">
              <Link href="/register" className="button button-primary button-large">
                Create your account <ArrowRight size={17} />
              </Link>
              <CopyInstallCommand />
            </div>
            <div className="hero-notes" aria-label="Platform capabilities">
              <span><Check size={14} /> Standard PostgreSQL</span>
              <span><Check size={14} /> Self-hostable</span>
              <span><Check size={14} /> TypeScript SDK</span>
            </div>
          </div>

          <div className="hero-artifact">
            <div className="artifact-index" aria-hidden="true"><span>01</span><i /></div>
            <ProjectPreview />
            <span className="artifact-note"><ArrowDownRight size={15} /> One schema, ready to build on</span>
          </div>
        </section>

        <section className="platform-section" id="platform" aria-labelledby="platform-title">
          <div className="landing-container platform-layout">
            <div className="platform-copy">
              <p className="section-kicker">The AtlasBase approach</p>
              <h2 id="platform-title">A backend that works from the data outward.</h2>
              <p>
                Keep PostgreSQL at the center of your project. AtlasBase brings the tools around it
                into one place, so the path from schema to application stays easy to follow.
              </p>
            </div>

            <div className="platform-steps">
              <article className="platform-step">
                <span className="step-icon"><Database size={18} /></span>
                <div><h3>Start with your schema</h3><p>Use the table editor or write SQL directly.</p></div>
                <span className="step-number">01</span>
              </article>
              <article className="platform-step">
                <span className="step-icon"><Code2 size={18} /></span>
                <div><h3>Build on generated APIs</h3><p>Work with your tables through REST or the SDK.</p></div>
                <span className="step-number">02</span>
              </article>
              <article className="platform-step">
                <span className="step-icon"><Radio size={18} /></span>
                <div><h3>Keep clients in sync</h3><p>Stream table changes to connected apps.</p></div>
                <span className="step-number">03</span>
              </article>
            </div>
          </div>
        </section>

        <section className="landing-container features-section" id="features" aria-labelledby="features-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">One project, connected tools</p>
              <h2 id="features-title">The pieces your backend needs.</h2>
            </div>
            <p>Use one developer workspace to move from your database to the rest of your application.</p>
          </div>

          <div className="capability-layout">
            <article className="database-capability">
              <div className="capability-topline">
                <span className="capability-icon"><Database size={19} /></span>
                <span className="capability-label">The source of truth</span>
              </div>
              <h3>PostgreSQL, with room to work your way.</h3>
              <p>Inspect and shape your schema visually, or open the SQL workbench when you want direct control.</p>
              <div className="sql-window" aria-label="Example SQL query">
                <div className="sql-window-bar"><span><Terminal size={13} /> query.sql</span><span>PostgreSQL</span></div>
                <pre><code><span className="sql-keyword">select</span> id, title, status{ '\n' }<span className="sql-keyword">from</span> public.tasks{ '\n' }<span className="sql-keyword">order by</span> created_at <span className="sql-keyword">desc</span>;</code></pre>
                <div className="sql-window-foot"><span>SQL workbench</span><span className="sql-foot-mark"><Check size={12} /> Ready for your query</span></div>
              </div>
            </article>

            <div className="capability-stack">
              {capabilities.map((capability) => {
                const Icon = capability.icon;
                return (
                  <article className="capability-brief" key={capability.title}>
                    <div className="capability-brief-heading">
                      <span className="capability-icon"><Icon size={18} /></span>
                      <h3>{capability.title}</h3>
                    </div>
                    <p>{capability.description}</p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="supporting-tools">
            {supportingTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <article className="supporting-tool" key={tool.title}>
                  <Icon size={17} />
                  <div><h3>{tool.title}</h3><p>{tool.description}</p></div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="faq-section" id="faq" aria-labelledby="faq-title">
          <div className="landing-container faq-layout">
            <div className="faq-heading">
              <p className="section-kicker">A few useful answers</p>
              <h2 id="faq-title">Good to know before you start.</h2>
              <Link href="/coming-soon?feature=docs" className="text-link">
                Browse developer docs <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <details className="faq-item" key={faq.question} open={index === 0}>
                  <summary>{faq.question}<span className="faq-toggle" aria-hidden="true" /></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-container closing-section" aria-labelledby="closing-title">
          <div className="closing-grid" aria-hidden="true" />
          <div className="closing-copy">
            <p className="section-kicker">Your next project starts here</p>
            <h2 id="closing-title">Bring your data. Build from there.</h2>
            <p>Open a project workspace for your database, APIs, and realtime features.</p>
          </div>
          <Link href="/register" className="button button-primary button-large closing-cta">
            Create your account <ArrowRight size={17} />
          </Link>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-container footer-main">
          <Link href="/" className="brand-link" aria-label="AtlasBase home"><BrandLogo size={27} withWordmark /></Link>
          <p>PostgreSQL and the tools around it.</p>
          <nav aria-label="Footer navigation">
            <Link href="#platform">Platform</Link>
            <Link href="#features">Features</Link>
            <Link href="/coming-soon?feature=docs">Documentation</Link>
            <Link href="/login">Sign in</Link>
          </nav>
        </div>
        <div className="landing-container footer-bottom">
          <span>© {new Date().getFullYear()} AtlasBase</span>
          <span>Released under Apache-2.0</span>
        </div>
      </footer>
    </div>
  );
}
