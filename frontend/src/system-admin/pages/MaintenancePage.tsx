import { useEffect, useState, type FormEvent } from 'react';
import { Circle, MapContainer, Marker, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import { AlertTriangle, Check, MapPin, Save, SlidersHorizontal, Wrench } from 'lucide-react';
import { ConfirmDialog } from '../components/ConfirmDialog';
import {
  EmptyState,
  ErrorBanner,
  SectionCard,
  SkeletonCard,
  StatusBadge,
} from '../components/UiPrimitives';
import { useSystemAdmin } from '../context/SystemAdminContext';
import { formatDateTime } from '../utils/formatters';

const pinIcon = L.divIcon({
  className: '',
  html: `<div style="width:16px;height:16px;border-radius:9999px;background:#C65A17;border:3px solid #FFFFFF;box-shadow:0 2px 6px rgba(41,37,36,0.35);"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

function RecenterMap({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom(), { animate: true });
  }, [lat, lng, map]);
  return null;
}

export function MaintenancePage() {
  const {
    maintenance,
    featureToggles,
    subdivisions,
    updateMaintenance,
    toggleFeature,
    updateSubdivisionGeofence,
  } = useSystemAdmin();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Maintenance editor state
  const [noticeDraft, setNoticeDraft] = useState(maintenance.message);
  const [pendingMaintToggle, setPendingMaintToggle] = useState<boolean | null>(null);
  const [savingNotice, setSavingNotice] = useState(false);
  const [busy, setBusy] = useState(false);

  // Feature toggle busy key
  const [togglingKey, setTogglingKey] = useState<string | null>(null);

  // Subdivision geofence editor
  const [selectedSubdId, setSelectedSubdId] = useState<number>(
    subdivisions[0]?.subdivision_id ?? 1
  );
  const selectedSubd =
    subdivisions.find((s) => s.subdivision_id === selectedSubdId) ?? subdivisions[0];

  const [latStr, setLatStr] = useState(String(selectedSubd?.center_lat ?? 14.7824));
  const [lngStr, setLngStr] = useState(String(selectedSubd?.center_lng ?? 120.9852));
  const [radiusStr, setRadiusStr] = useState(String(selectedSubd?.radius_meters ?? 450));
  const [geoActive, setGeoActive] = useState(Boolean(selectedSubd?.is_active ?? true));
  const [geoError, setGeoError] = useState<string | null>(null);
  const [savingGeo, setSavingGeo] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 240);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!selectedSubd) return;
    setLatStr(String(selectedSubd.center_lat));
    setLngStr(String(selectedSubd.center_lng));
    setRadiusStr(String(selectedSubd.radius_meters));
    setGeoActive(selectedSubd.is_active);
    setGeoError(null);
  }, [selectedSubd]);

  const parsedLat = Number(latStr);
  const parsedLng = Number(lngStr);
  const parsedRadius = Number(radiusStr);
  const validCoords =
    Number.isFinite(parsedLat) &&
    Number.isFinite(parsedLng) &&
    parsedLat >= -90 &&
    parsedLat <= 90 &&
    parsedLng >= -180 &&
    parsedLng <= 180 &&
    Number.isFinite(parsedRadius) &&
    parsedRadius >= 50 &&
    parsedRadius <= 10000;

  const handleConfirmMaintenanceToggle = async () => {
    if (pendingMaintToggle === null) return;
    setBusy(true);
    setError(null);
    try {
      await updateMaintenance(pendingMaintToggle, noticeDraft || maintenance.message);
      setPendingMaintToggle(null);
    } catch {
      setError('Failed to update Maintenance Mode state.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveNoticeOnly = async (e: FormEvent) => {
    e.preventDefault();
    if (!noticeDraft.trim()) return;
    setSavingNotice(true);
    try {
      await updateMaintenance(maintenance.enabled, noticeDraft);
    } finally {
      setSavingNotice(false);
    }
  };

  const handleToggleFeature = async (settingKey: string, nextVal: boolean) => {
    setTogglingKey(settingKey);
    try {
      await toggleFeature(settingKey, nextVal);
    } finally {
      setTogglingKey(null);
    }
  };

  const handleSaveGeofence = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSubd) return;
    setGeoError(null);
    if (!validCoords) {
      setGeoError(
        'Enter valid coordinates (Lat -90..90, Lng -180..180) and a radius between 50 m and 10,000 m.'
      );
      return;
    }
    setSavingGeo(true);
    try {
      await updateSubdivisionGeofence(selectedSubd.subdivision_id, {
        center_lat: Number(parsedLat.toFixed(6)),
        center_lng: Number(parsedLng.toFixed(6)),
        radius_meters: Math.round(parsedRadius),
        is_active: geoActive,
      });
    } catch {
      setGeoError('Could not save geofence settings.');
    } finally {
      setSavingGeo(false);
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-sm text-[#57514C]">
        Control platform-wide Maintenance Mode, feature toggles, and subdivision reporting geofences.
      </p>

      {error ? <ErrorBanner message={error} onRetry={() => setError(null)} /> : null}

      {/* 1. Maintenance Mode */}
      {loading ? (
        <SkeletonCard lines={4} />
      ) : (
        <SectionCard
          title="Maintenance Mode"
          subtitle="When enabled, non-admin write requests return HTTP 503 and all portals display the notice banner."
          action={
            <StatusBadge tone={maintenance.enabled ? 'slow' : 'healthy'} dot>
              {maintenance.enabled ? 'Maintenance Active' : 'Normal Operation'}
            </StatusBadge>
          }
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DCD6CE] bg-[#FAFAF9] p-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5C65D]/35 text-[#7A5908]">
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#292524]">
                    Enable Platform Maintenance Mode
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B645F]">
                    Last updated {formatDateTime(maintenance.updated_at)} by {maintenance.updated_by}
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={maintenance.enabled}
                aria-label="Toggle Maintenance Mode"
                onClick={() => setPendingMaintToggle(!maintenance.enabled)}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors ${
                  maintenance.enabled
                    ? 'border-[#C65A17] bg-[#C65A17]'
                    : 'border-[#DCD6CE] bg-[#DCD6CE]'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                    maintenance.enabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <form onSubmit={handleSaveNoticeOnly} className="space-y-3">
              <div>
                <label
                  htmlFor="maintenance-message"
                  className="block text-xs font-semibold text-[#292524]"
                >
                  Maintenance Notice Message
                </label>
                <textarea
                  id="maintenance-message"
                  rows={2}
                  value={noticeDraft}
                  onChange={(e) => setNoticeDraft(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-2 text-sm text-[#292524] focus:border-[#C65A17] focus:outline-none focus:ring-2 focus:ring-[#E87830]/25"
                />
              </div>

              {/* Live Banner Preview */}
              <div>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6B645F]">
                  Live Banner Preview
                </p>
                <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#D99B1F]/40 bg-[#F5C65D]/40 px-3.5 py-2.5 text-xs font-medium text-[#5C4104]">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-[#9F6B06]" aria-hidden="true" />
                  <span className="font-bold uppercase tracking-wide">Maintenance Mode Active:</span>
                  <span>{noticeDraft.trim() || 'Enter a maintenance notice message above.'}</span>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={savingNotice || noticeDraft.trim() === maintenance.message}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD6CE] bg-white px-3.5 py-2 text-xs font-semibold text-[#292524] hover:bg-[#F3F0EB] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Save className="h-3.5 w-3.5 text-[#C65A17]" />
                  {savingNotice ? 'Saving…' : 'Save Notice Message'}
                </button>
              </div>
            </form>
          </div>
        </SectionCard>
      )}

      {/* 2. Feature Toggles */}
      <SectionCard
        title="System Feature Toggles"
        subtitle="Managed via system_settings. All changes are recorded in the system audit trail."
      >
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse rounded-lg bg-[#F3F0EB]" />
            ))}
          </div>
        ) : featureToggles.length === 0 ? (
          <EmptyState
            title="No feature toggles configured"
            description="System feature flags from system_settings will appear here."
          />
        ) : (
          <div className="divide-y divide-[#DCD6CE]/70 rounded-xl border border-[#DCD6CE]">
            {featureToggles.map((ft) => (
              <div
                key={ft.setting_key}
                className="flex flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:flex-nowrap"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#C65A17]" aria-hidden="true" />
                    <p className="text-sm font-semibold text-[#292524]">{ft.label}</p>
                    <StatusBadge tone="neutral">{ft.category}</StatusBadge>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#57514C]">{ft.description}</p>
                  <p className="mt-1 font-mono text-[11px] text-[#6B645F]">
                    key: {ft.setting_key} · updated {formatDateTime(ft.updated_at)}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={ft.is_enabled}
                  aria-label={`Toggle ${ft.label}`}
                  disabled={togglingKey === ft.setting_key}
                  onClick={() => void handleToggleFeature(ft.setting_key, !ft.is_enabled)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors disabled:opacity-50 ${
                    ft.is_enabled
                      ? 'border-[#3D8B68] bg-[#3D8B68]'
                      : 'border-[#DCD6CE] bg-[#DCD6CE]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                      ft.is_enabled ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        )}
      </SectionCard>

      {/* 3. Subdivision & Geofence Editor */}
      <SectionCard
        title="Subdivision & Geofence Coverage Editor"
        subtitle="Configure reporting radius boundaries (coverage_settings) enforced during resident report submission."
      >
        {loading ? (
          <div className="h-72 animate-pulse rounded-xl bg-[#F3F0EB]" />
        ) : subdivisions.length === 0 ? (
          <EmptyState
            title="No subdivisions configured"
            description="Registered subdivisions and their geofence circles will appear here."
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Subdivision List */}
            <div className="space-y-2 lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B645F]">
                Subdivisions ({subdivisions.length})
              </p>
              <div className="space-y-2">
                {subdivisions.map((s) => {
                  const selected = s.subdivision_id === selectedSubd?.subdivision_id;
                  return (
                    <button
                      key={s.subdivision_id}
                      type="button"
                      onClick={() => setSelectedSubdId(s.subdivision_id)}
                      className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                        selected
                          ? 'border-[#C65A17] bg-[#C65A17]/6'
                          : 'border-[#DCD6CE] bg-white hover:bg-[#FAFAF9]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#292524]">{s.name}</p>
                          <p className="truncate text-xs text-[#6B645F]">
                            {s.barangay}, {s.city}
                          </p>
                        </div>
                        <StatusBadge tone={s.is_active ? 'healthy' : 'neutral'} dot>
                          {s.is_active ? 'Active' : 'Inactive'}
                        </StatusBadge>
                      </div>
                      <p className="mt-2 text-[11px] text-[#57514C] tabular-nums">
                        Radius: {s.radius_meters} m · {s.leader_count} leaders · {s.resident_count}{' '}
                        residents
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Form + Map Preview */}
            {selectedSubd ? (
              <div className="space-y-4 lg:col-span-8">
                <form
                  onSubmit={handleSaveGeofence}
                  className="rounded-xl border border-[#DCD6CE] bg-[#FAFAF9] p-4 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#C65A17]" aria-hidden="true" />
                      <h3
                        className="text-sm font-bold text-[#292524]"
                        style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                      >
                        {selectedSubd.name}
                      </h3>
                    </div>
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#292524] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={geoActive}
                        onChange={(e) => setGeoActive(e.target.checked)}
                        className="h-4 w-4 rounded border-[#DCD6CE] accent-[#3D8B68]"
                      />
                      Active for Reporting
                    </label>
                  </div>

                  {geoError ? <ErrorBanner message={geoError} /> : null}

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label htmlFor="geo-lat" className="block text-xs font-semibold text-[#292524]">
                        Center Latitude
                      </label>
                      <input
                        id="geo-lat"
                        type="number"
                        step="0.0001"
                        value={latStr}
                        onChange={(e) => setLatStr(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-2 text-sm tabular-nums text-[#292524] focus:border-[#C65A17] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="geo-lng" className="block text-xs font-semibold text-[#292524]">
                        Center Longitude
                      </label>
                      <input
                        id="geo-lng"
                        type="number"
                        step="0.0001"
                        value={lngStr}
                        onChange={(e) => setLngStr(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-2 text-sm tabular-nums text-[#292524] focus:border-[#C65A17] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="geo-radius" className="block text-xs font-semibold text-[#292524]">
                        Radius (meters)
                      </label>
                      <input
                        id="geo-radius"
                        type="number"
                        min={50}
                        max={10000}
                        step={25}
                        value={radiusStr}
                        onChange={(e) => setRadiusStr(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#DCD6CE] bg-white px-3 py-2 text-sm tabular-nums text-[#292524] focus:border-[#C65A17] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={savingGeo || !validCoords}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#C65A17] px-4 py-2 text-xs font-semibold text-white hover:bg-[#A94A12] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Check className="h-3.5 w-3.5" />
                      {savingGeo ? 'Saving…' : 'Save Geofence Settings'}
                    </button>
                  </div>
                </form>

                {/* Simple Map Preview */}
                <div className="overflow-hidden rounded-xl border border-[#DCD6CE] bg-white">
                  <div className="flex items-center justify-between border-b border-[#DCD6CE]/70 bg-[#FAFAF9] px-3.5 py-2 text-xs text-[#57514C]">
                    <span className="font-semibold text-[#292524]">Geofence Map Preview</span>
                    <span className="tabular-nums">
                      {validCoords
                        ? `${parsedLat.toFixed(4)}, ${parsedLng.toFixed(4)} · ${Math.round(parsedRadius)} m`
                        : 'Invalid coordinates'}
                    </span>
                  </div>
                  <div className="h-64 w-full">
                    {validCoords ? (
                      <MapContainer
                        center={[parsedLat, parsedLng]}
                        zoom={15}
                        scrollWheelZoom={false}
                        className="h-full w-full z-0"
                      >
                        <TileLayer
                          attribution="&copy; OpenStreetMap contributors"
                          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <RecenterMap lat={parsedLat} lng={parsedLng} />
                        <Marker position={[parsedLat, parsedLng]} icon={pinIcon} />
                        <Circle
                          center={[parsedLat, parsedLng]}
                          radius={parsedRadius}
                          pathOptions={{
                            color: geoActive ? '#C65A17' : '#6B645F',
                            fillColor: geoActive ? '#E87830' : '#6B645F',
                            fillOpacity: 0.16,
                            weight: 2,
                          }}
                        />
                      </MapContainer>
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-[#6B645F]">
                        Enter valid latitude, longitude, and radius to preview the geofence.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </SectionCard>

      {/* Maintenance Mode Confirmation Dialog */}
      <ConfirmDialog
        open={pendingMaintToggle !== null}
        title={
          pendingMaintToggle ? 'Enable Maintenance Mode?' : 'Disable Maintenance Mode?'
        }
        description={
          pendingMaintToggle ? (
            <>
              Enabling Maintenance Mode will immediately display the yellow maintenance banner across
              all STRAYSAFE portals and return <strong>HTTP 503</strong> for non-admin write
              requests. System Maintenance Administrators can still access this portal.
            </>
          ) : (
            <>
              Disabling Maintenance Mode will remove the maintenance banner and restore normal
              reporting and case-management traffic for Residents and Subdivision Leaders.
            </>
          )
        }
        confirmLabel={pendingMaintToggle ? 'Enable Maintenance Mode' : 'Disable Maintenance Mode'}
        tone={pendingMaintToggle ? 'warning' : 'brand'}
        busy={busy}
        onConfirm={handleConfirmMaintenanceToggle}
        onCancel={() => setPendingMaintToggle(null)}
      />
    </div>
  );
}
