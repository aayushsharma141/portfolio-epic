import { useEffect, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CircleAlert,
  FolderKanban,
  Globe2,
  Inbox,
  LayoutDashboard,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  ShieldCheck,
  Sparkles,
  UserRound,
  Wrench,
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from './supabase';

interface Counts {
  projects: number | null;
  published: number | null;
  newMessages: number | null;
  skills: number | null;
}

const modules = [
  { label: 'Overview', icon: LayoutDashboard, active: true },
  { label: 'Projects', icon: FolderKanban, active: false },
  { label: 'Profile', icon: UserRound, active: false },
  { label: 'Skills', icon: Wrench, active: false },
  { label: 'Experience', icon: BriefcaseBusiness, active: false },
  { label: 'Enquiries', icon: Inbox, active: false },
];

export function AdminApp() {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isCheckingRole, setIsCheckingRole] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [counts, setCounts] = useState<Counts>({ projects: null, published: null, newMessages: null, skills: null });
  const [dataError, setDataError] = useState('');

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setAuthError('Could not restore your session. Please sign in again.');
      setSession(data.session);
      setIsLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setIsAdmin(false);
      setAuthError('');
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!supabase || !session) {
      setIsAdmin(false);
      setIsCheckingRole(false);
      return;
    }

    let active = true;
    setIsCheckingRole(true);
    supabase.rpc('is_site_admin').then(({ data, error }) => {
      if (!active) return;
      setIsAdmin(!error && data === true);
      if (error) setAuthError('Could not verify admin access. Apply the CMS database migration and try again.');
      setIsCheckingRole(false);
    });

    return () => { active = false; };
  }, [session]);

  useEffect(() => {
    if (!supabase || !session || !isAdmin) return;
    let active = true;

    async function loadCounts() {
      const [projects, published, messages, skills] = await Promise.all([
        supabase!.from('projects').select('id', { count: 'exact', head: true }),
        supabase!.from('projects').select('id', { count: 'exact', head: true }).eq('published', true),
        supabase!.from('messages').select('id', { count: 'exact', head: true }).eq('status', 'new'),
        supabase!.from('skills').select('id', { count: 'exact', head: true }),
      ]);

      if (!active) return;
      const firstError = projects.error || published.error || messages.error || skills.error;
      if (firstError) {
        setDataError('CMS tables are not available yet. Apply the checked-in Supabase migration to connect content.');
        return;
      }
      setCounts({
        projects: projects.count ?? 0,
        published: published.count ?? 0,
        newMessages: messages.count ?? 0,
        skills: skills.count ?? 0,
      });
      setDataError('');
    }

    void loadCounts();
    return () => { active = false; };
  }, [isAdmin, session]);

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setAuthError('');
    setIsSigningIn(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setAuthError('Sign in failed. Check your credentials and Supabase Auth configuration.');
    setIsSigningIn(false);
  }

  async function handleSignOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
  }

  if (isLoading || isCheckingRole) {
    return <main className="admin-loading"><LoaderCircle className="spin" aria-hidden="true" /><span>Securing your workspace…</span></main>;
  }

  if (!isSupabaseConfigured || !supabase) {
    return <SetupNotice />;
  }

  if (!session) {
    return (
      <main className="login-shell">
        <section className="login-card" aria-labelledby="admin-title">
          <div className="brand-mark"><ShieldCheck size={18} /><span>PRIVATE WORKSPACE</span></div>
          <p className="eyebrow">Aayush Sharma · CMS</p>
          <h1 id="admin-title">Your work,<br /><em>under your control.</em></h1>
          <p className="login-intro">Sign in with an authorized admin account to manage your public portfolio.</p>
          <form className="login-form" onSubmit={handleSignIn}>
            <label htmlFor="admin-email">Email</label>
            <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
            <label htmlFor="admin-password">Password</label>
            <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" />
            {authError && <p className="form-alert" role="alert"><CircleAlert size={16} />{authError}</p>}
            <button className="primary-button" type="submit" disabled={isSigningIn}>
              {isSigningIn ? <LoaderCircle size={17} className="spin" /> : <LockKeyhole size={17} />}
              {isSigningIn ? 'Signing in…' : 'Sign in securely'}
            </button>
          </form>
          <p className="security-note"><LockKeyhole size={14} /> Access is checked by Supabase Auth and database RLS policies.</p>
        </section>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="login-shell">
        <section className="login-card access-denied" aria-labelledby="access-title">
          <div className="denied-icon"><CircleAlert size={24} /></div>
          <p className="eyebrow">ACCOUNT VERIFIED · ACCESS NOT GRANTED</p>
          <h1 id="access-title">This account isn’t<br /><em>on the admin list.</em></h1>
          <p className="login-intro">Ask the site owner to add this account to the authorized admin allowlist in Supabase. A signed-in session alone never grants content access.</p>
          <button className="secondary-button full-width" type="button" onClick={handleSignOut}><LogOut size={16} /> Sign out</button>
        </section>
      </main>
    );
  }

  const publicSiteUrl = import.meta.env.VITE_PUBLIC_SITE_URL || 'https://aayushsharma.dev';
  const cards = [
    { label: 'Total projects', value: counts.projects, hint: 'All saved work', icon: FolderKanban },
    { label: 'Published', value: counts.published, hint: 'Visible to visitors', icon: Globe2 },
    { label: 'New enquiries', value: counts.newMessages, hint: 'Awaiting a reply', icon: Inbox },
    { label: 'Skills', value: counts.skills, hint: 'Across your categories', icon: Wrench },
  ];

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <a href={publicSiteUrl} className="admin-logo" aria-label="Aayush Sharma portfolio home" target="_blank" rel="noreferrer"><span className="logo-dot">a.</span><span>studio<span className="logo-muted">/admin</span></span></a>
        <div className="workspace-label">WORKSPACE</div>
        <nav aria-label="Admin navigation" className="admin-nav">
          {modules.map(({ label, icon: Icon, active }) => (
            <div key={label} className={`nav-entry${active ? ' nav-active' : ' nav-disabled'}`} aria-current={active ? 'page' : undefined}>
              <Icon size={17} aria-hidden="true" /><span>{label}</span>
              {!active && <span className="nav-soon">NEXT</span>}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="secure-indicator"><span className="secure-dot" />Protected by Supabase RLS</div>
          <button className="signout-button" type="button" onClick={handleSignOut}><LogOut size={16} />Sign out</button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div>
          <div className="user-chip"><span className="user-avatar">{session.user.email?.slice(0, 1).toUpperCase() ?? 'A'}</span><span>{session.user.email}</span><Check size={14} className="verified-check" aria-label="Authenticated" /></div>
        </header>

        <div className="dashboard-content">
          <div className="welcome-row">
            <div>
              <p className="eyebrow">CONTENT CONTROL CENTER</p>
              <h1>Good to have you here.</h1>
              <p className="welcome-subtitle">Your public site stays yours. This is where its content will live.</p>
            </div>
            <a className="view-site-button" href={publicSiteUrl} target="_blank" rel="noreferrer">View public site <ArrowUpRight size={15} /></a>
          </div>

          {dataError && <div className="dashboard-alert" role="status"><CircleAlert size={17} />{dataError}</div>}

          <section className="metrics-grid" aria-label="Content summary">
            {cards.map(({ label, value, hint, icon: Icon }) => (
              <article key={label} className="metric-card">
                <div className="metric-top"><span>{label}</span><Icon size={17} aria-hidden="true" /></div>
                <p className="metric-value">{value === null ? <span className="metric-skeleton" aria-label="Loading" /> : value}</p>
                <p className="metric-hint">{hint}</p>
              </article>
            ))}
          </section>

          <section className="next-step-card" aria-labelledby="next-step-title">
            <div className="next-step-icon"><Sparkles size={20} /></div>
            <div className="next-step-copy">
              <p className="eyebrow">PHASE 1 · FOUNDATION</p>
              <h2 id="next-step-title">The secure base is in place.</h2>
              <p>Authentication is active, your admin allowlist is checked against the database, and content tables are protected by row-level security. Project editing is the first CMS module to build next.</p>
            </div>
            <span className="phase-badge">FOUNDATION</span>
          </section>

          <section className="security-strip" aria-label="Security status">
            <div><ShieldCheck size={18} /><span><strong>Authenticated</strong><small>Supabase session</small></span></div>
            <div><LockKeyhole size={18} /><span><strong>Role verified</strong><small>Database allowlist</small></span></div>
            <div><Globe2 size={18} /><span><strong>Public site</strong><small>Reads published records only</small></span></div>
          </section>

          <footer className="dashboard-footer"><span>Personal brand platform</span><span>Private by default · Published by choice</span></footer>
        </div>
      </main>
    </div>
  );
}

function SetupNotice() {
  return (
    <main className="login-shell">
      <section className="login-card" aria-labelledby="setup-title">
        <div className="brand-mark"><ShieldCheck size={18} /><span>PRIVATE WORKSPACE</span></div>
        <p className="eyebrow">SETUP REQUIRED</p>
        <h1 id="setup-title">Connect your<br /><em>Supabase project.</em></h1>
        <p className="login-intro">Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> to the admin app environment, then apply the CMS migration. No private service-role key is needed in the browser.</p>
        <a className="secondary-button full-width" href="https://supabase.com/dashboard" target="_blank" rel="noreferrer">Open Supabase dashboard <ArrowUpRight size={15} /></a>
      </section>
    </main>
  );
}
