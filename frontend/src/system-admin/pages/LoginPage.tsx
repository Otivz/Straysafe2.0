import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { SYSTEM_ADMIN_LIVE_BASE } from '../../live/config';
import { useSystemAdmin } from '../context/SystemAdminContext';
import { DEMO_ADMIN_CREDENTIALS } from '../data/mockData';

const FLOW = ['Monitor', 'Manage', 'Maintain', 'Diagnose', 'Audit', 'Backup'];

export function LoginPage() {
  const { currentAdmin, login } = useSystemAdmin();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (currentAdmin) {
    return <Navigate to={SYSTEM_ADMIN_LIVE_BASE} replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await login(email, password);
      if (res.ok) {
        navigate(SYSTEM_ADMIN_LIVE_BASE, { replace: true });
      } else {
        setError(res.error);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="sa-root">
      <main className="sa-auth">
        {/* Exact STRAYSAFE AuthShell Orange Brand Half */}
        <div className="sa-auth__brand">
          <img className="sa-auth__watermark" src="/SSLOGO.png" alt="" aria-hidden="true" />
          <div className="sa-auth__brandbody">
            <img className="sa-auth__logo" src="/SSLOGO.png" alt="StraySafe" />
            <p className="sa-auth__product">
              Maintenance <br className="sa-auth__br" />
              Portal
            </p>
            <span className="sa-auth__rule" aria-hidden="true" />
            <p className="sa-auth__audience">System Administrators</p>
          </div>
        </div>

        {/* Exact STRAYSAFE AuthShell Light Form Half */}
        <div className="sa-auth__side">
          <div className="sa-auth__column">
            <img className="sa-auth__mark" src="/SSLOGO-128.png" alt="" />
            <div className="sa-auth__card">
              <h1 className="sa-auth__title">System Admin Sign In</h1>
              <p className="sa-text-2 sa-small">
                Sign in with your System Maintenance Administrator account.
              </p>

              {error ? (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#DC4545]/30 bg-[#DC4545]/8 px-3.5 py-3 text-xs leading-relaxed text-[#A62828]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} className="sa-auth__form" noValidate>
                <div className="sa-field">
                  <label htmlFor="sysadmin-email" className="sa-label">
                    Email address
                  </label>
                  <input
                    id="sysadmin-email"
                    type="email"
                    required
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sysadmin@straysafe.local"
                    className="sa-input"
                  />
                </div>

                <div className="sa-field">
                  <label htmlFor="sysadmin-password" className="sa-label">
                    Password
                  </label>
                  <div className="sa-pwd">
                    <input
                      id="sysadmin-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="sa-input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="sa-pwd__toggle"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="sa-btn sa-btn--primary sa-btn--block"
                >
                  {submitting ? 'Verifying credentials…' : 'Sign In'}
                </button>
              </form>
            </div>

            {/* Mock Preview Helper */}
            <div className="rounded-xl border border-[#DCD6CE] bg-[#F3F0EB]/70 p-3.5 text-xs text-[#57514C]">
              <p className="font-semibold text-[#292524]">Mock Preview Credentials</p>
              <p className="mt-1 font-mono text-[11px]">
                Email: {DEMO_ADMIN_CREDENTIALS.email}
                <br />
                Password: {DEMO_ADMIN_CREDENTIALS.password}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEmail(DEMO_ADMIN_CREDENTIALS.email);
                    setPassword(DEMO_ADMIN_CREDENTIALS.password);
                    setError(null);
                  }}
                  className="rounded-md border border-[#C65A17]/30 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#9F4410] hover:bg-[#C65A17]/8"
                >
                  Fill System Admin
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('elena.santos@selerahomes.ph');
                    setPassword('LeaderPass123!');
                    setError(null);
                  }}
                  className="rounded-md border border-[#DCD6CE] bg-white px-2.5 py-1 text-[11px] font-medium text-[#57514C] hover:bg-[#F3F0EB]"
                >
                  Test Non-Admin Rejection (Leader)
                </button>
              </div>
            </div>

            <p className="sa-auth__notice">
              This login portal is restricted to authorized System Maintenance Administrators.
              Unauthorized access is strictly prohibited.
            </p>

            <ul className="sa-flow" aria-label="System Maintenance scope">
              {FLOW.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
