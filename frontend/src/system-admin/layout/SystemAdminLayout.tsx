import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArchiveRestore,
  FileClock,
  HardDrive,
  LayoutDashboard,
  LogOut,
  Menu as MenuIcon,
  ShieldCheck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { SYSTEM_ADMIN_LIVE_BASE } from '../../live/config';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { useSystemAdmin } from '../context/SystemAdminContext';

const NAV_ITEMS = [
  { to: SYSTEM_ADMIN_LIVE_BASE, label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: `${SYSTEM_ADMIN_LIVE_BASE}/users`, label: 'User Accounts', icon: Users, end: false },
  { to: `${SYSTEM_ADMIN_LIVE_BASE}/maintenance`, label: 'System Maintenance', icon: Wrench, end: false },
  { to: `${SYSTEM_ADMIN_LIVE_BASE}/storage`, label: 'Storage & DB Health', icon: HardDrive, end: false },
  { to: `${SYSTEM_ADMIN_LIVE_BASE}/audit-logs`, label: 'Audit Logs', icon: FileClock, end: false },
  { to: `${SYSTEM_ADMIN_LIVE_BASE}/backup`, label: 'Backup & Restore', icon: ArchiveRestore, end: false },
];

export function SystemAdminLayout() {
  const { logout, maintenance, toasts, dismissToast } = useSystemAdmin();
  const [navOpen, setNavOpen] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const currentNav =
    NAV_ITEMS.find((item) =>
      item.end
        ? location.pathname === item.to || location.pathname === `${item.to}/`
        : location.pathname.startsWith(item.to)
    ) ?? NAV_ITEMS[0];

  const handleLogout = () => {
    setLogoutConfirmOpen(false);
    logout();
    navigate(`${SYSTEM_ADMIN_LIVE_BASE}/login`, { replace: true });
  };

  return (
    <div className="sa-root">
      <a className="sa-skip" href="#sysadmin-main">
        Skip to content
      </a>

      {/* Yellow Maintenance Mode Banner */}
      {maintenance.enabled ? (
        <div
          role="status"
          className="sticky top-0 z-40 flex flex-wrap items-center justify-center gap-2 border-b border-[#D99B1F]/40 bg-[#F5C65D]/45 px-4 py-2 text-xs font-medium text-[#5C4104]"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 text-[#9F6B06]" aria-hidden="true" />
          <span className="font-bold uppercase tracking-wide">Maintenance Mode Active:</span>
          <span>{maintenance.message}</span>
        </div>
      ) : null}

      {/* Official STRAYSAFE Admin Shell (.sa-shell / .sa-sidebar / .sa-topbar / .sa-page) */}
      <div className="sa-shell">
        <div
          className="sa-scrim"
          data-open={navOpen}
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />

        <aside className="sa-sidebar" data-open={navOpen} aria-label="Sidebar">
          <div className="flex items-start justify-between gap-2">
            <Link
              to={SYSTEM_ADMIN_LIVE_BASE}
              className="sa-brand"
              onClick={() => setNavOpen(false)}
            >
              <img src="/SSLOGO-128.png" alt="" />
              <span>
                <span className="sa-brand__name block">
                  Stray<span>Safe</span>
                </span>
                <span className="sa-brand__sub block">System Admin</span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setNavOpen(false)}
              aria-label="Close navigation menu"
              className="sa-btn sa-btn--ghost sa-btn--icon sa-btn--sm lg:hidden"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="sa-place">
            <ShieldCheck size={15} aria-hidden="true" />
            <span className="sa-clamp-1">System Maintenance</span>
          </div>

          <nav aria-label="Primary" className="sa-nav">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className="sa-nav__link"
                onClick={() => setNavOpen(false)}
              >
                <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="sa-sidebar__foot">
            <div className="sa-account" style={{ cursor: 'default' }}>
              <span className="sa-avatar sa-avatar--brand" aria-hidden="true">
                SA
              </span>
              <span className="min-w-0 flex-1">
                <span className="sa-account__name sa-clamp-1 block">System Admin</span>
                <span className="sa-account__role block">Maintenance Portal</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setNavOpen(false);
                setLogoutConfirmOpen(true);
              }}
              title="Sign out"
              aria-label="Sign out"
              className="sa-btn sa-btn--ghost sa-btn--icon sa-btn--sm shrink-0"
            >
              <LogOut size={16} aria-hidden="true" />
            </button>
          </div>
        </aside>

        {/* Main Column — matches AdminLayout.tsx (no extra desktop topbar; mobile .sa-topbar only) */}
        <div className="sa-main">
          <div className="sa-topbar">
            <button
              type="button"
              onClick={() => setNavOpen(true)}
              aria-label="Open menu"
              className="sa-btn sa-btn--ghost sa-btn--icon"
            >
              <MenuIcon size={20} aria-hidden="true" />
            </button>
            <Link to={SYSTEM_ADMIN_LIVE_BASE} className="sa-brand">
              <img src="/SSLOGO-128.png" alt="" />
              <span className="sa-brand__name">
                Stray<span>Safe</span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setLogoutConfirmOpen(true)}
              aria-label="Sign out"
              title="Sign out"
              className="sa-btn sa-btn--ghost sa-btn--icon"
            >
              <LogOut size={18} aria-hidden="true" />
            </button>
          </div>

          <main id="sysadmin-main" tabIndex={-1} className="sa-page outline-none">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h1 className="sa-h1">{currentNav.label}</h1>
              <span className="sa-badge sa-badge--brand">
                <ShieldCheck size={13} aria-hidden="true" />
                System Admin
              </span>
            </div>
            <Outlet />
          </main>
        </div>
      </div>

      {/* Toast Stack */}
      {toasts.length > 0 ? (
        <div
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0"
        >
          {toasts.map((t) => {
            const toneStyle =
              t.tone === 'success'
                ? 'border-[#3D8B68]/35 bg-white text-[#255C43]'
                : t.tone === 'warning'
                  ? 'border-[#D99B1F]/45 bg-white text-[#7A5908]'
                  : t.tone === 'danger'
                    ? 'border-[#DC4545]/35 bg-white text-[#A62828]'
                    : 'border-[#DCD6CE] bg-white text-[#292524]';
            return (
              <div
                key={t.id}
                className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium shadow-lg ${toneStyle}`}
              >
                <span>{t.text}</span>
                <button
                  type="button"
                  onClick={() => dismissToast(t.id)}
                  aria-label="Dismiss notification"
                  className="text-[#6B645F] hover:text-[#292524]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      ) : null}

      <ConfirmDialog
        open={logoutConfirmOpen}
        title="Sign out of System Admin?"
        description="Your current administrator session will be closed and you will return to the /system-admin/login screen."
        confirmLabel="Sign Out"
        tone="brand"
        onConfirm={handleLogout}
        onCancel={() => setLogoutConfirmOpen(false)}
      />
    </div>
  );
}
