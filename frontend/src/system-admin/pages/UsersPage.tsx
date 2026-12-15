import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Briefcase,
  KeyRound,
  LogOut,
  Plus,
  Search,
  ShieldBan,
  ShieldCheck,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import { ConfirmDialog } from '../components/ConfirmDialog';
import {
  EmptyState,
  ErrorBanner,
  PaginationBar,
  SectionCard,
  SkeletonTable,
  StatusBadge,
  type BadgeTone,
} from '../components/UiPrimitives';
import { useSystemAdmin } from '../context/SystemAdminContext';
import type { AccountStatus, SystemAdminUser } from '../types';
import { formatDateTime } from '../utils/formatters';

const PAGE_SIZE = 8;

type PendingConfirm =
  | { kind: 'status'; user: SystemAdminUser; nextStatus: AccountStatus }
  | { kind: 'invite'; user: SystemAdminUser }
  | { kind: 'revoke'; user: SystemAdminUser }
  | { kind: 'delete_position'; positionId: number; name: string }
  | null;

export function UsersPage() {
  const {
    currentAdmin,
    users,
    positions,
    subdivisions,
    addSubdivisionLeader,
    toggleUserStatus,
    resendInviteOrReset,
    revokeUserSessions,
    addPosition,
    deletePosition,
  } = useSystemAdmin();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | '1' | '2' | '4'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | AccountStatus>('all');
  const [subdivisionFilter, setSubdivisionFilter] = useState<string>('all');
  const [page, setPage] = useState(1);

  // Modals
  const [addLeaderOpen, setAddLeaderOpen] = useState(false);
  const [positionsOpen, setPositionsOpen] = useState(false);
  const [confirmState, setConfirmState] = useState<PendingConfirm>(null);
  const [actionBusy, setActionBusy] = useState(false);

  // Add Leader form
  const [leaderName, setLeaderName] = useState('');
  const [leaderEmail, setLeaderEmail] = useState('');
  const [leaderSubdivisionId, setLeaderSubdivisionId] = useState<string>(
    String(subdivisions[0]?.subdivision_id ?? '')
  );
  const [leaderPositionId, setLeaderPositionId] = useState<string>(
    String(positions[0]?.position_id ?? '')
  );
  const [leaderFormError, setLeaderFormError] = useState<string | null>(null);

  // Add Position form
  const [posName, setPosName] = useState('');
  const [posDesc, setPosDesc] = useState('');
  const [posError, setPosError] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 240);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      if (q && !u.name.toLowerCase().includes(q) && !u.email.toLowerCase().includes(q)) {
        return false;
      }
      if (roleFilter !== 'all' && String(u.role_id) !== roleFilter) return false;
      if (statusFilter !== 'all' && u.status !== statusFilter) return false;
      if (subdivisionFilter !== 'all' && String(u.subdivision_id ?? '') !== subdivisionFilter) {
        return false;
      }
      return true;
    });
  }, [users, search, roleFilter, statusFilter, subdivisionFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const resetFilters = () => {
    setSearch('');
    setRoleFilter('all');
    setStatusFilter('all');
    setSubdivisionFilter('all');
    setPage(1);
  };

  const handleCreateLeader = async (e: FormEvent) => {
    e.preventDefault();
    setLeaderFormError(null);
    if (!leaderName.trim() || !leaderEmail.trim()) {
      setLeaderFormError('Name and email address are required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leaderEmail.trim())) {
      setLeaderFormError('Please enter a valid email address.');
      return;
    }
    if (users.some((u) => u.email.toLowerCase() === leaderEmail.trim().toLowerCase())) {
      setLeaderFormError('An account with this email address already exists.');
      return;
    }
    setActionBusy(true);
    try {
      await addSubdivisionLeader({
        name: leaderName,
        email: leaderEmail,
        subdivision_id: Number(leaderSubdivisionId),
        position_id: Number(leaderPositionId),
      });
      setLeaderName('');
      setLeaderEmail('');
      setAddLeaderOpen(false);
    } catch {
      setLeaderFormError('Failed to create Subdivision Leader account.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleCreatePosition = async (e: FormEvent) => {
    e.preventDefault();
    setPosError(null);
    if (!posName.trim()) {
      setPosError('Position title is required.');
      return;
    }
    if (positions.some((p) => p.name.toLowerCase() === posName.trim().toLowerCase())) {
      setPosError('This position title already exists.');
      return;
    }
    setActionBusy(true);
    try {
      await addPosition(posName, posDesc || 'Subdivision leadership officer role.');
      setPosName('');
      setPosDesc('');
    } finally {
      setActionBusy(false);
    }
  };

  const handleExecuteConfirm = async () => {
    if (!confirmState) return;
    setActionBusy(true);
    setError(null);
    try {
      if (confirmState.kind === 'status') {
        await toggleUserStatus(confirmState.user.user_id, confirmState.nextStatus);
      } else if (confirmState.kind === 'invite') {
        await resendInviteOrReset(confirmState.user.user_id);
      } else if (confirmState.kind === 'revoke') {
        await revokeUserSessions(confirmState.user.user_id);
      } else if (confirmState.kind === 'delete_position') {
        await deletePosition(confirmState.positionId);
      }
      setConfirmState(null);
    } catch {
      setError('The requested account action could not be completed.');
    } finally {
      setActionBusy(false);
    }
  };

  const statusTone = (s: AccountStatus): BadgeTone =>
    s === 'Active' ? 'healthy' : s === 'Suspended' ? 'danger' : 'slow';

  const roleTone = (roleId: number): BadgeTone =>
    roleId === 4 ? 'brand' : roleId === 2 ? 'healthy' : 'neutral';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#57514C]">
          Manage Residents, Subdivision Leaders, and System Admin accounts across all subdivisions.
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setPositionsOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#DCD6CE] bg-white px-3.5 py-2 text-xs font-semibold text-[#292524] hover:bg-[#F3F0EB]"
          >
            <Briefcase className="h-3.5 w-3.5 text-[#6B645F]" />
            Manage Positions ({positions.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setLeaderFormError(null);
              setAddLeaderOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-[#C65A17] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#A94A12]"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Add Subdivision Leader
          </button>
        </div>
      </div>

      {error ? <ErrorBanner message={error} onRetry={() => setError(null)} /> : null}

      <SectionCard>
        {/* Filters */}
        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="user-search" className="sr-only">
              Search by name or email
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B645F]" />
              <input
                id="user-search"
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search name or email…"
                className="w-full rounded-lg border border-[#DCD6CE] bg-white py-2 pl-9 pr-3 text-sm text-[#292524] placeholder:text-[#6B645F]/70 focus:border-[#C65A17] focus:outline-none focus:ring-2 focus:ring-[#E87830]/25"
              />
            </div>
          </div>

          <div>
            <label htmlFor="filter-role" className="sr-only">
              Filter by role
            </label>
            <select
              id="filter-role"
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value as 'all' | '1' | '2' | '4');
                setPage(1);
              }}
              className="w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-2 text-sm text-[#292524] focus:border-[#C65A17] focus:outline-none focus:ring-2 focus:ring-[#E87830]/25"
            >
              <option value="all">All Roles</option>
              <option value="1">Resident</option>
              <option value="2">Subdivision Leader</option>
              <option value="4">System Admin</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-status" className="sr-only">
              Filter by status
            </label>
            <select
              id="filter-status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as 'all' | AccountStatus);
                setPage(1);
              }}
              className="w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-2 text-sm text-[#292524] focus:border-[#C65A17] focus:outline-none focus:ring-2 focus:ring-[#E87830]/25"
            >
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-subdivision" className="sr-only">
              Filter by subdivision
            </label>
            <select
              id="filter-subdivision"
              value={subdivisionFilter}
              onChange={(e) => {
                setSubdivisionFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-2 text-sm text-[#292524] focus:border-[#C65A17] focus:outline-none focus:ring-2 focus:ring-[#E87830]/25"
            >
              <option value="all">All Subdivisions</option>
              {subdivisions.map((s) => (
                <option key={s.subdivision_id} value={String(s.subdivision_id)}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <SkeletonTable rows={6} cols={6} />
        ) : paginated.length === 0 ? (
          <EmptyState
            title="No matching user accounts"
            description="Try adjusting your search query or role, status, and subdivision filters."
            action={
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-lg border border-[#DCD6CE] bg-white px-3 py-1.5 text-xs font-semibold text-[#292524] hover:bg-[#F3F0EB]"
              >
                Clear Filters
              </button>
            }
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#DCD6CE] text-xs font-semibold uppercase tracking-wider text-[#6B645F]">
                    <th className="py-2.5 pr-4">Account</th>
                    <th className="py-2.5 pr-4">Role &amp; Position</th>
                    <th className="py-2.5 pr-4">Subdivision</th>
                    <th className="py-2.5 pr-4">Status</th>
                    <th className="py-2.5 pr-4">Last Login</th>
                    <th className="py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCD6CE]/60">
                  {paginated.map((u) => {
                    const isSelf = currentAdmin?.user_id === u.user_id;
                    const nextStatus: AccountStatus = u.status === 'Suspended' ? 'Active' : 'Suspended';
                    return (
                      <tr key={u.user_id} className="hover:bg-[#FAFAF9]">
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-[#292524]">{u.name}</p>
                            {isSelf ? (
                              <span className="rounded bg-[#C65A17]/12 px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#9F4410]">
                                You
                              </span>
                            ) : null}
                          </div>
                          <p className="text-xs text-[#6B645F]">{u.email}</p>
                        </td>
                        <td className="py-3 pr-4">
                          <StatusBadge tone={roleTone(u.role_id)}>{u.role_label}</StatusBadge>
                          {u.position_name ? (
                            <p className="mt-1 text-xs text-[#6B645F]">{u.position_name}</p>
                          ) : null}
                        </td>
                        <td className="py-3 pr-4 text-xs text-[#57514C]">
                          {u.subdivision_name ?? 'System-wide'}
                        </td>
                        <td className="py-3 pr-4">
                          <StatusBadge tone={statusTone(u.status)} dot>
                            {u.status}
                          </StatusBadge>
                          <p className="mt-1 text-[11px] text-[#6B645F] tabular-nums">
                            {u.active_sessions} active session{u.active_sessions === 1 ? '' : 's'}
                          </p>
                        </td>
                        <td className="py-3 pr-4 text-xs text-[#57514C] whitespace-nowrap tabular-nums">
                          {formatDateTime(u.last_login_at)}
                        </td>
                        <td className="py-3 text-right">
                          <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                            <button
                              type="button"
                              disabled={isSelf}
                              title={
                                isSelf
                                  ? 'You cannot suspend your own administrator account'
                                  : u.status === 'Suspended'
                                    ? 'Activate account'
                                    : 'Suspend account'
                              }
                              onClick={() =>
                                setConfirmState({ kind: 'status', user: u, nextStatus })
                              }
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                                u.status === 'Suspended'
                                  ? 'border-[#3D8B68]/35 bg-[#3D8B68]/8 text-[#255C43] hover:bg-[#3D8B68]/15'
                                  : 'border-[#DC4545]/30 bg-[#DC4545]/8 text-[#A62828] hover:bg-[#DC4545]/15'
                              }`}
                            >
                              {u.status === 'Suspended' ? (
                                <>
                                  <ShieldCheck className="h-3.5 w-3.5" />
                                  Activate
                                </>
                              ) : (
                                <>
                                  <ShieldBan className="h-3.5 w-3.5" />
                                  Suspend
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => setConfirmState({ kind: 'invite', user: u })}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#DCD6CE] bg-white px-2.5 py-1.5 text-xs font-medium text-[#292524] hover:bg-[#F3F0EB]"
                            >
                              <KeyRound className="h-3.5 w-3.5 text-[#6B645F]" />
                              {u.last_login_at ? 'Reset Password' : 'Resend Invite'}
                            </button>

                            <button
                              type="button"
                              disabled={u.active_sessions === 0}
                              onClick={() => setConfirmState({ kind: 'revoke', user: u })}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#DCD6CE] bg-white px-2.5 py-1.5 text-xs font-medium text-[#57514C] hover:bg-[#F3F0EB] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <LogOut className="h-3.5 w-3.5 text-[#6B645F]" />
                              Revoke Sessions
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <PaginationBar
              page={safePage}
              totalPages={totalPages}
              totalItems={filtered.length}
              pageSize={PAGE_SIZE}
              onPageChange={setPage}
            />
          </>
        )}
      </SectionCard>

      {/* Add Subdivision Leader Modal */}
      {addLeaderOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292524]/45 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-leader-title"
          onClick={() => !actionBusy && setAddLeaderOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-[#DCD6CE] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#DCD6CE]/70 px-5 py-4">
              <h2
                id="add-leader-title"
                className="text-base font-bold text-[#292524]"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
              >
                Add Subdivision Leader
              </h2>
              <button
                type="button"
                onClick={() => setAddLeaderOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[#6B645F] hover:bg-[#F3F0EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateLeader} className="space-y-4 px-5 py-4">
              {leaderFormError ? <ErrorBanner message={leaderFormError} /> : null}

              <div>
                <label htmlFor="leader-name" className="block text-xs font-semibold text-[#292524]">
                  Full Name
                </label>
                <input
                  id="leader-name"
                  type="text"
                  required
                  value={leaderName}
                  onChange={(e) => setLeaderName(e.target.value)}
                  placeholder="e.g., Ma. Theresa Soriano"
                  className="mt-1.5 w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-2 text-sm text-[#292524] focus:border-[#C65A17] focus:outline-none focus:ring-2 focus:ring-[#E87830]/25"
                />
              </div>

              <div>
                <label htmlFor="leader-email" className="block text-xs font-semibold text-[#292524]">
                  Email Address
                </label>
                <input
                  id="leader-email"
                  type="email"
                  required
                  value={leaderEmail}
                  onChange={(e) => setLeaderEmail(e.target.value)}
                  placeholder="leader@subdivision.ph"
                  className="mt-1.5 w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-2 text-sm text-[#292524] focus:border-[#C65A17] focus:outline-none focus:ring-2 focus:ring-[#E87830]/25"
                />
              </div>

              <div>
                <label
                  htmlFor="leader-subdivision"
                  className="block text-xs font-semibold text-[#292524]"
                >
                  Subdivision
                </label>
                <select
                  id="leader-subdivision"
                  value={leaderSubdivisionId}
                  onChange={(e) => setLeaderSubdivisionId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-2 text-sm text-[#292524] focus:border-[#C65A17] focus:outline-none focus:ring-2 focus:ring-[#E87830]/25"
                >
                  {subdivisions.map((s) => (
                    <option key={s.subdivision_id} value={String(s.subdivision_id)}>
                      {s.name} ({s.barangay})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="leader-position"
                  className="block text-xs font-semibold text-[#292524]"
                >
                  Position
                </label>
                <select
                  id="leader-position"
                  value={leaderPositionId}
                  onChange={(e) => setLeaderPositionId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-2 text-sm text-[#292524] focus:border-[#C65A17] focus:outline-none focus:ring-2 focus:ring-[#E87830]/25"
                >
                  {positions.map((p) => (
                    <option key={p.position_id} value={String(p.position_id)}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <p className="rounded-lg bg-[#F3F0EB] px-3 py-2 text-xs text-[#57514C]">
                A single-use setup invite link (24-hour expiry) will be emailed so the leader can
                choose their own password.
              </p>

              <div className="flex justify-end gap-2 border-t border-[#DCD6CE]/70 pt-3">
                <button
                  type="button"
                  onClick={() => setAddLeaderOpen(false)}
                  disabled={actionBusy}
                  className="rounded-lg border border-[#DCD6CE] bg-white px-4 py-2 text-sm font-medium text-[#292524] hover:bg-[#F3F0EB]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionBusy}
                  className="rounded-lg bg-[#C65A17] px-4 py-2 text-sm font-semibold text-white hover:bg-[#A94A12] disabled:opacity-50"
                >
                  {actionBusy ? 'Provisioning…' : 'Create & Send Invite'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {/* Manage Positions Modal */}
      {positionsOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292524]/45 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="manage-positions-title"
          onClick={() => !actionBusy && setPositionsOpen(false)}
        >
          <div
            className="flex max-h-[85vh] w-full max-w-lg flex-col rounded-xl border border-[#DCD6CE] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#DCD6CE]/70 px-5 py-4">
              <div>
                <h2
                  id="manage-positions-title"
                  className="text-base font-bold text-[#292524]"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                >
                  Manage Subdivision Positions
                </h2>
                <p className="text-xs text-[#6B645F]">
                  Officer titles assignable to Subdivision Leader accounts
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPositionsOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[#6B645F] hover:bg-[#F3F0EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              <form
                onSubmit={handleCreatePosition}
                className="space-y-3 rounded-xl border border-[#DCD6CE] bg-[#FAFAF9] p-3.5"
              >
                <p className="text-xs font-semibold text-[#292524]">Add New Position</p>
                {posError ? <p className="text-xs text-[#A62828]">{posError}</p> : null}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pos-name" className="sr-only">
                      Position title
                    </label>
                    <input
                      id="pos-name"
                      type="text"
                      value={posName}
                      onChange={(e) => setPosName(e.target.value)}
                      placeholder="Position title"
                      className="w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-1.5 text-sm text-[#292524] focus:border-[#C65A17] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="pos-desc" className="sr-only">
                      Short description
                    </label>
                    <input
                      id="pos-desc"
                      type="text"
                      value={posDesc}
                      onChange={(e) => setPosDesc(e.target.value)}
                      placeholder="Short description (optional)"
                      className="w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-1.5 text-sm text-[#292524] focus:border-[#C65A17] focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={actionBusy}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#C65A17] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#A94A12] disabled:opacity-50"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Position
                </button>
              </form>

              <ul className="divide-y divide-[#DCD6CE]/60 rounded-xl border border-[#DCD6CE]">
                {positions.map((pos) => (
                  <li
                    key={pos.position_id}
                    className="flex items-start justify-between gap-3 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#292524]">{pos.name}</p>
                      <p className="text-xs text-[#6B645F]">{pos.description}</p>
                      <p className="mt-1 text-[11px] font-medium text-[#57514C] tabular-nums">
                        Assigned to {pos.assigned_count} leader
                        {pos.assigned_count === 1 ? '' : 's'}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={pos.assigned_count > 0}
                      title={
                        pos.assigned_count > 0
                          ? 'Cannot remove a position currently assigned to leaders'
                          : 'Remove position'
                      }
                      onClick={() =>
                        setConfirmState({
                          kind: 'delete_position',
                          positionId: pos.position_id,
                          name: pos.name,
                        })
                      }
                      className="rounded-lg p-1.5 text-[#A62828] hover:bg-[#DC4545]/10 disabled:cursor-not-allowed disabled:opacity-30"
                      aria-label={`Delete ${pos.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end border-t border-[#DCD6CE]/70 bg-[#FAFAF9] px-5 py-3 rounded-b-xl">
              <button
                type="button"
                onClick={() => setPositionsOpen(false)}
                className="rounded-lg border border-[#DCD6CE] bg-white px-4 py-1.5 text-xs font-semibold text-[#292524] hover:bg-[#F3F0EB]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Confirmation Dialog for Row Actions */}
      <ConfirmDialog
        open={confirmState !== null}
        title={
          confirmState?.kind === 'status'
            ? confirmState.nextStatus === 'Suspended'
              ? `Suspend ${confirmState.user.name}?`
              : `Activate ${confirmState.user.name}?`
            : confirmState?.kind === 'invite'
              ? `${confirmState.user.last_login_at ? 'Send Password Reset' : 'Resend Setup Invite'}?`
              : confirmState?.kind === 'revoke'
                ? `Revoke all sessions for ${confirmState.user.name}?`
                : confirmState?.kind === 'delete_position'
                  ? `Delete position "${confirmState.name}"?`
                  : ''
        }
        description={
          confirmState?.kind === 'status' ? (
            confirmState.nextStatus === 'Suspended' ? (
              <>
                Suspending <strong>{confirmState.user.email}</strong> will immediately block sign-in
                and revoke active sessions. This action is recorded in the security audit log.
              </>
            ) : (
              <>
                Reactivating <strong>{confirmState.user.email}</strong> will restore sign-in access
                for their assigned role ({confirmState.user.role_label}).
              </>
            )
          ) : confirmState?.kind === 'invite' ? (
            <>
              A fresh single-use link (24-hour expiry) will be sent to{' '}
              <strong>{confirmState.user.email}</strong>. Previous unused links will be invalidated.
            </>
          ) : confirmState?.kind === 'revoke' ? (
            <>
              All <strong>{confirmState.user.active_sessions}</strong> active refresh tokens for{' '}
              <strong>{confirmState.user.email}</strong> will be invalidated, requiring them to sign
              in again on all devices.
            </>
          ) : confirmState?.kind === 'delete_position' ? (
            <>
              The unused officer position <strong>{confirmState.name}</strong> will be removed from
              the subdivision leader directory.
            </>
          ) : null
        }
        confirmLabel={
          confirmState?.kind === 'status'
            ? confirmState.nextStatus === 'Suspended'
              ? 'Suspend Account'
              : 'Activate Account'
            : confirmState?.kind === 'invite'
              ? 'Send Email Link'
              : confirmState?.kind === 'revoke'
                ? 'Revoke Sessions'
                : 'Delete Position'
        }
        tone={
          confirmState?.kind === 'status' && confirmState.nextStatus === 'Active'
            ? 'brand'
            : confirmState?.kind === 'invite'
              ? 'brand'
              : 'danger'
        }
        busy={actionBusy}
        onConfirm={handleExecuteConfirm}
        onCancel={() => setConfirmState(null)}
      />
    </div>
  );
}
