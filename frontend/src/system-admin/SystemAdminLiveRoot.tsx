import '../preview/styles/tokens.css';
import '../admin/styles/ui.css';
import '../admin/styles/pages.css';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ROLE_ADMINISTRATOR, SYSTEM_ADMIN_LIVE_BASE } from '../live/config';
import { SystemAdminProvider, useSystemAdmin } from './context/SystemAdminContext';
import { SystemAdminLayout } from './layout/SystemAdminLayout';
import { AuditLogsPage } from './pages/AuditLogsPage';
import { BackupRestorePage } from './pages/BackupRestorePage';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { MaintenancePage } from './pages/MaintenancePage';
import { StorageHealthPage } from './pages/StorageHealthPage';
import { UsersPage } from './pages/UsersPage';

function RequireSystemAdmin() {
  const { currentAdmin } = useSystemAdmin();
  if (!currentAdmin || currentAdmin.role_id !== ROLE_ADMINISTRATOR) {
    return <Navigate to={`${SYSTEM_ADMIN_LIVE_BASE}/login`} replace />;
  }
  return <SystemAdminLayout />;
}

export default function SystemAdminLiveRoot() {
  return (
    <SystemAdminProvider>
      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route element={<RequireSystemAdmin />}>
          <Route index element={<DashboardPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="maintenance" element={<MaintenancePage />} />
          <Route path="storage" element={<StorageHealthPage />} />
          <Route path="audit-logs" element={<AuditLogsPage />} />
          <Route path="backup" element={<BackupRestorePage />} />
        </Route>
        <Route path="*" element={<Navigate to={SYSTEM_ADMIN_LIVE_BASE} replace />} />
      </Routes>
    </SystemAdminProvider>
  );
}
