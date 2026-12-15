/**
 * The Admin UI's calls to the existing backend, and the shapes the backend answers with. Nothing here invents an endpoint:
 * every path below is one the backend already serves (routes/cases.py, reports.py, warnings.py, users.py, pets.py,
 * lost_pet_alerts.py, lost_found.py, announcements.py, notifications.py, analytics.py). Types only describe what the screens read.
 *
 * Type-only imports, so the pure adapters (adapters.ts) that share these types can run under `node --test`.
 */
import { httpDelete, httpDownloadBlob, httpGet, httpPatch, httpPost, httpPut, httpUpload } from '../../live/http';
import type {
  CategoryId, ClaimStatus, ComplianceResult, ContactMethod, DispositionId, EvidenceSufficiency, FollowUpKind, IdentityStatus,
  IncidentVerification, OutcomeGroup, OwnershipStatus, Priority, ReferralStatus, UrgencyLevel,
} from '../data/types';
import type { CaseStatus } from '../data/types';

// ------------------------------------------------------------------------------------------------------- the case
export interface ApiClosure {
  disposition: DispositionId | null;
  outcome: OutcomeGroup | null;
  label: string | null;
  reason: string | null;
  closed_at: string | null;
  closed_by: number | null;
  derived_from_legacy_status: boolean;
}

export interface ApiCaseSummary {
  report_id: number;
  reported_at: string;
  updated_at: string;
  last_event: { history_id: number; at: string; text: string; by_name: string | null } | null;
  subdivision_id: number;
  case_status: CaseStatus;
  priority: Priority;
  is_sensitive: boolean;
  category: { category_id: number; name: string | null; family: CategoryId; label: string };
  animal: { type: string | null; breed: string | null; color: string | null; size: string | null; count: number | null; description: string | null; condition: string | null };
  location: { landmark: string | null; latitude: number | null; longitude: number | null };
  reporter: { user_id: number | null; name: string | null; channel?: ReportChannel | null; channel_label?: string; contact?: string | null; filed_by_name?: string | null };
  assigned_leader_id: number | null;
  assigned_leader_name: string | null;
  assessment: { incident: IncidentVerification; evidence_sufficiency: EvidenceSufficiency; urgency: UrgencyLevel; urgency_note?: string | null; saved_at: string | null };
  identity_status: IdentityStatus;
  /** False while the status only comes from the reporter naming a registered pet (no Leader has decided the identity yet). */
  identity_decided?: boolean;
  ownership_status: OwnershipStatus;
  /** The resident confirmed as the owner, when there is one (so "confirmed owner in" works from the list alone). */
  ownership_owner_id: number | null;
  /** The registered pet the case is linked to (so a pet's related cases work from the list alone). */
  pet_id: number | null;
  closure: ApiClosure | null;
  reopened_count: number;
  merged_into_report_id: number | null;
  photo_count: number;
  thumbnail_url: string | null;
  photo_urls?: string[];
  /** A missing pet's unresolved QR tag messages (counts only); absent or null when there are none. `oldest_unseen_at` is UTC ("...Z"). */
  tag_messages?: { open: number; unseen: number; from_guest: number; oldest_unseen_at: string | null } | null;
}

export type AiEvidenceFlag = 'blurry' | 'no_animal' | 'contradicts_description';
export interface ApiAiEvidenceCheck {
  /** no_media: no photo to look at. unavailable: it could not be made (the rest of the insight is still good). */
  status: 'ok' | 'flag' | 'no_media' | 'unavailable';
  flags: AiEvidenceFlag[];
  summary: string;
  confidence: number;
}
/** A next step the AI may suggest: each opens an existing screen of the case page (never a warning or closing the case). */
export type AiGuidanceAction =
  | 'start_review' | 'record_assessment' | 'mark_in_progress' | 'request_more_evidence' | 'schedule_follow_up'
  | 'complete_follow_up' | 'create_referral' | 'review_possible_owners' | 'review_claim'
  // animal complaints (the complaint page)
  | 'verify_incident' | 'find_respondent'
  // missing pets and found animals (the monitored page)
  | 'review_possible_match' | 'review_sighting';
export interface ApiAiGuidance {
  /** none: made before guidance existed (Refresh makes it). unavailable: the AI gave nothing usable (the rest of the insight is fine). */
  status: 'ok' | 'unavailable' | 'none';
  /** Only steps that still fit the case as it is now. */
  next_steps: { action: AiGuidanceAction; label: string; reason: string | null }[];
  missing: string[];
  draft_question: string | null;
  /** A closed case only: what was decided and why, from the recorded closure. */
  decision?: string | null;
  /** An animal complaint with no rule chosen yet: up to 2 of the subdivision's confirmed rules the reported behaviour falls under. The Leader chooses. */
  rule_suggestions?: { id: string; title: string | null; reason: string | null }[];
  /** Suggestions were asked for (so an empty list means "no clear match", not "not asked"). */
  rules_asked?: boolean;
  recap: string | null;
  /** The case changed since this guidance was made. */
  stale: boolean;
}
/** One AI suggestion for a case (backend/app/services/case_ai_insights.py). Suggestions only: nothing here is applied by itself. */
export interface ApiAiInsight {
  summary: string;
  suggested_priority: 'Urgent' | 'High' | 'Normal';
  priority_confidence: 'high' | 'medium' | 'low' | null;
  priority_reason: string | null;
  category_check: { mismatch: boolean; suggested_category: CategoryId | null; suggested_category_label: string | null; reason: string | null };
  /** Advisory only: it never rejects a photo or changes the evidence sufficiency the Leader decides. */
  evidence_check: ApiAiEvidenceCheck;
  /** Next steps, missing information and a recap. Absent only from an older server. */
  guidance?: ApiAiGuidance;
  model: string | null;
  generated_at: string | null;
}
export interface ApiAiInsights {
  /** disabled: Gemini is OFF or not set up. unavailable: the last attempt failed (a cached insight may still come with it). */
  status: 'ready' | 'not_generated' | 'disabled' | 'unavailable' | 'not_applicable';
  message: string | null;
  insight: ApiAiInsight | null;
}

/** The Analytics page's AI trend and hotspot summary (backend/app/services/analytics_ai_summary.py). Advisory text only. */
export interface ApiAiSummary {
  /** disabled: AI is off or not set up. unavailable: the AI failed (a plain rule-based summary, or the last AI one, comes with it). */
  status: 'ready' | 'not_generated' | 'disabled' | 'unavailable' | 'insufficient_data';
  /** ai: written by Gemini. rules: a plain summary built from the same numbers, no AI. */
  source: 'ai' | 'rules' | null;
  message: string | null;
  range: { from: string; to: string };
  trend_summary: string;
  hotspot_explanation: string;
  repeat_patterns: string[];
  monthly_digest: string;
  model: string | null;
  generated_at: string | null;
}

export interface ApiSummaryPage { total: number; limit: number; offset: number; has_more: boolean; items: ApiCaseSummary[] }

export interface ApiReferralDocument { name: string; url: string; type?: string; uploaded_at?: string }
export interface ApiReferralUpdate {
  update_id: number; update_type: string; source: string; update_date: string | null; note: string | null; evidence_url: string | null;
  status_after: ReferralStatus | null; responder_name?: string | null; assistance_provided?: string | null; progress_notes?: string | null;
  follow_up_instructions?: string | null; additional_notes?: string | null; supporting_documents?: ApiReferralDocument[];
  recorded_by: number | null; recorded_by_name: string | null; recorded_at: string | null;
}
export interface ApiReferral {
  referral_id: number; report_id: number; org_type: string; org_name: string | null; status: ReferralStatus; is_open: boolean; is_urgent: boolean;
  priority_level?: 'normal' | 'high' | 'urgent' | null;
  reason: string | null; reference_no: string | null; contact_method: string | null; contact_person: string | null; contact_detail: string | null;
  referred_at: string | null; referred_by: number | null; referred_by_name: string | null;
  status_updated_at?: string | null; status_updated_by?: number | null; status_updated_by_name?: string | null;
  supporting_documents?: ApiReferralDocument[]; additional_notes?: string | null;
  assistance_provided?: string | null; actions_completed?: string | null;
  external_outcome: string | null; remaining_follow_up: string | null;
  follow_up_at: string | null;
  outcome_date?: string | null; outcome_note?: string | null; outcome_recorded_by?: number | null; outcome_recorded_by_name?: string | null; outcome_recorded_at?: string | null;
  updates: ApiReferralUpdate[];
}
export interface ApiFollowUp { followup_id: number; kind: FollowUpKind; title: string; notes: string | null; due_at: string | null; status: 'pending' | 'done' | 'cancelled'; referral_id: number | null; created_by: number | null; created_by_name: string | null; created_at: string | null; completed_at: string | null; completion_note: string | null; cancel_reason: string | null }
export interface ApiContact { log_id: number; method: ContactMethod; with_whom: string; summary: string; outcome: 'cooperative' | 'denied_ownership' | 'no_response' | 'other'; contact_at: string | null; logged_by: number | null; logged_by_name: string | null }
export interface ApiObservation { observation_id: number; warning_id: number; result: ComplianceResult | null; observed_at: string | null; notes: string; concluded: 'compliant' | 'non_compliant' | null; by: number | null; by_name: string | null; recorded_at: string | null }
export interface ApiWarning {
  warning_id: number; warning_level: string; violation_type: string; status: string; owner_user_id: number; owner_name: string | null; description: string | null;
  warning_category?: string | null; warning_subject?: string | null; additional_details?: string | null;
  supporting_documents?: ApiReferralDocument[]; admin_notes?: string | null; workflow_status?: string | null;
  pet_id?: number | null; pet_name?: string | null; acknowledged_at?: string | null;
  owner_response?: string | null; owner_responded_at?: string | null; thread_id?: number | null;
  rendered_subject?: string | null; rendered_body?: string | null;
  issued_by: number | null; issued_by_name: string | null; policy_id: string | null; policy_title: string | null; policy_reference: string | null;
  observation_days: number | null; follow_up_at: string | null; fine_amount: number; created_at: string | null;
  observations: ApiObservation[]; concluded: 'compliant' | 'non_compliant' | null; concluded_at: string | null;
  letter_id?: number | null; warning_reference?: string | null; template_name?: string | null; template_version_number?: number | null;
  notification_status?: string | null; notification_error?: string | null; viewed_at?: string | null;
}
export interface ApiClaim { claim_id: number; report_id: number; status: ClaimStatus | 'withdrawn'; statement: string; evidence: string[]; submitted_at: string | null; reviewed_at: string | null; review_note: string | null; claimant_user_id: number | null; claimant_name: string | null; claimed_pet_id: number | null; evidence_urls: string[]; reviewed_by: number | null }
export interface ApiLink { link_id: number; report_id: number; link_type: string; note: string | null; linked_at: string | null }

/** One sighting or possible-recovery report as the Leader reads it (the writer by name, the exact pin, the private care note). */
export interface ApiLostSighting {
  sighting_id: number; sighting_type: 'seen' | 'secured'; latitude: number | null; longitude: number | null; location_label: string | null;
  seen_at: string; submitted_at: string; description: string | null; photo_url: string | null; status: 'unverified' | 'verified' | 'dismissed';
  review_note: string | null; care_note: string | null; reviewed_by: string | null; reviewed_at: string | null; reported_by: string;
}
export interface ApiLostParty { user_id: number; name: string; first_name: string; phone?: string | null }
export interface ApiLostCoordination {
  coordination_id: number; alert_id: number; report_id: number; sighting_id: number; status: 'open' | 'resolved'; mode: 'none' | 'direct' | 'leader';
  owner_consent: boolean; finder_consent: boolean; mediation_requested_at: string | null; mediation_requested_by_role?: 'owner' | 'finder' | null;
  resolved_at: string | null; resolution_note: string | null; owner?: ApiLostParty | null; finder?: ApiLostParty | null;
}
/** `GET /cases/{id}` -> `lost_pet.alert` (the Leader's view of the notice, with every sighting, lead and conversation). */
export interface ApiLostAlert {
  alert_id: number; report_id: number; status: 'requested' | 'active' | 'closed';
  last_seen: { at: string | null; location: string | null; latitude: number | null; longitude: number | null };
  activated_at: string | null; closed_at: string | null; close_outcome: string | null; close_reason: string | null; residents_notified: number | null;
  recovered_at: string | null;
  recovery: { recovered_at: string; source?: 'owner_app' | 'phone' | 'in_person'; recorded_by?: number | null; confirmed_by?: number | null; recorded_at?: string | null; note?: string | null } | null;
  sightings?: ApiLostSighting[]; coordinations?: ApiLostCoordination[];
}

export interface ApiAuditEvent {
  log_id: number;
  action: string;
  description: string | null;
  old_values: Record<string, unknown> | null;
  new_values: Record<string, unknown> | null;
  actor_name: string | null;
  created_at: string | null;
}

export interface ApiCaseDetail {
  report_id: number;
  case_status: CaseStatus;
  priority: Priority;
  is_sensitive: boolean;
  category: { category_id: number; name: string | null; family: CategoryId; label: string };
  animal: ApiCaseSummary['animal'];
  location: ApiCaseSummary['location'];
  reported_at: string;
  subdivision_id: number;
  reporter: { user_id: number | null; name: string | null; channel?: ReportChannel | null; channel_label?: string; contact?: string | null; filed_by_name?: string | null };
  assigned_leader_id: number | null;
  assigned_leader_name: string | null;
  assessment: { incident: IncidentVerification; incident_basis: string | null; evidence_sufficiency: EvidenceSufficiency; evidence_reviewed: string[]; urgency: UrgencyLevel; urgency_note: string | null; notes: string | null; saved_at: string | null; saved_by: number | null; saved_by_name: string | null };
  identity: { status: IdentityStatus; note: string | null; pet_id: number | null; decided?: boolean };
  /** The registered pet this report names, as this Leader may see it. */
  pet?: ApiCasePet | null;
  /** The Lost Pet picture. Absent or null for every other kind of case; `alert` is null for a missing-pet report that has no notice. */
  lost_pet?: { alert: ApiLostAlert | null } | null;
  ownership: { status: OwnershipStatus; owner_user_id: number | null; owner_name: string | null; evidence: string[]; note: string | null; decided_at: string | null };
  closure: ApiClosure | null;
  reopened_count: number;
  referrals: ApiReferral[];
  followups: ApiFollowUp[];
  contacts: ApiContact[];
  warnings: ApiWarning[];
  claims: ApiClaim[];
  links: ApiLink[];
  duplicate_of_report_id?: number | null;
  concerns?: Array<{
    concern_id: number;
    master_report_id: number;
    source_report_id: number;
    source_reference: string;
    is_primary: boolean;
    concern_family: CategoryId;
    concern_label: string;
    original_status_id?: number | null;
    original_status_label?: string | null;
    status: 'ongoing_assessment' | 'in_progress' | 'resolved' | 'not_applicable';
    status_label: string;
    outcome?: string | null;
    threat_ongoing?: string | null;
    details?: Record<string, string>;
    resolution_notes?: string | null;
    resolved_at?: string | null;
    resolved_by?: number | null;
    resolved_by_name?: string | null;
    updated_at?: string | null;
    updated_by_name?: string | null;
  }>;
  open_concerns_count?: number;
  merged_reports?: Array<{
    report_id: number;
    reference: string;
    category_family?: CategoryId;
    category_label?: string | null;
    reporter_id?: number | null;
    reporter_name: string | null;
    reporter_phone?: string | null;
    reporter_email?: string | null;
    reporter_unit?: string | null;
    created_at: string | null;
    merged_at: string | null;
    merged_by_name: string | null;
    merge_notes: string | null;
    merged_into_label?: string | null;
    description: string | null;
    condition?: string | null;
    location_landmark?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    original_status_id?: number | null;
    original_status_label?: string | null;
    photo_count: number;
    media?: Array<{ media_id: number; file_url: string; media_type?: string | null }>;
  }>;
  /** Notification alerts sent or scheduled about this case (missing pet or found animal only). */
  alerts?: ApiCaseAlert[];
  /** The Leader's conversations on this case (missing pet or found animal only). */
  threads?: ApiThread[];
  allowed_moves: CaseStatus[];
  can_reopen: boolean;
  warning_eligibility: { ok: boolean; reason: string | null };
  audit_events?: ApiAuditEvent[];
}

/** What identifies a pet in the registry (the backend's `pet_facts`, also frozen into the report when it was filed). */
export interface ApiPetFacts {
  pet_id: number; reference_code: string | null; name: string; species: string | null; breed: string | null; sex: string | null; color: string | null;
  markings: string | null; age: string | null; photos: string[]; registered_at: string | null; registered_by_user_id: number | null; registered_by_name: string | null;
  declared_by_owner: boolean; owner_id: number | null; owner_name: string | null;
}
export interface ApiLastSeen { at: string | null; location: string | null; latitude: number | null; longitude: number | null }
/**
 * `GET /cases/{id}` -> `pet`: the registered pet a report names, for the Leader. Null for an older report with no pet link.
 * `available: false` says why the record is not shown: `removed` (it no longer exists) or `restricted` (another subdivision's pet).
 */
export interface ApiCasePet {
  pet_id: number;
  available: boolean;
  reason?: 'removed' | 'restricted';
  /** True until a Leader records the animal's identity: a report naming a pet is the reporter's say-so. */
  linked_by_reporter?: boolean;
  reporter_is_owner?: boolean;
  registry?: ApiPetFacts & { status: string | null; updated_at: string | null };
  registration?: { declared_by_owner: boolean; registered_at: string | null; registered_by_name: string | null; verified: boolean };
  owner?: { user_id?: number; name?: string; phone?: string | null; email?: string | null; address?: string | null; status?: string | null; emergency_contact_name?: string | null; emergency_contact_phone?: string | null } | null;
  as_reported: ApiPetFacts | null;
  snapshot_taken_at?: string | null;
  changed_since_report?: string[];
  last_seen: { as_filed: ApiLastSeen | null; notice: (ApiLastSeen & { status: string }) | null };
}

export interface ApiMedia { media_id: number; file_url: string; media_type: string; is_evidence?: boolean | null; uploaded_at: string }
export interface ApiHistory { history_id: number; remarks: string | null; created_at: string; updater_name: string | null }
/** `GET /reports/{id}` as staff get it: only the parts the case screen reads. */
export interface ApiReport { report_id: number; created_at: string; media: ApiMedia[]; history: ApiHistory[]; reporter_name: string | null }
export interface ApiNote { note_id: number; report_id: number; text: string; by: number | null; by_name: string | null; at: string }

export interface ApiQueue {
  followups: (ApiFollowUp & { report_id: number })[];
  claims: ApiClaim[];
  referrals: (Pick<ApiReferral, 'referral_id' | 'report_id' | 'org_type' | 'org_name' | 'status' | 'is_urgent' | 'reason' | 'referred_at' | 'follow_up_at' | 'contact_person' | 'contact_detail'> & { updated_at: string | null })[];
  warnings: { warning_id: number; report_id: number; owner_user_id: number; owner_name: string | null; policy_id: string | null; policy_title: string | null; policy_reference: string | null; observation_days: number | null; follow_up_at: string | null; status: string; created_at: string | null; description: string | null }[];
  /** An owner and a neighbour who asked the Leader to help them get in touch. */
  coordinations?: { coordination_id: number; report_id: number; alert_id: number; mode: string; status: string; requested_at: string | null; owner_name: string | null; finder_name: string | null }[];
}

// ------------------------------------------------------------------------------------- lost and found possible matches
/** One side of a possible match (routes/lost_found.py): who reported it, what it says, where and when. */
/** A conversation of a case (backend services/case_messaging.py). People are named in full: this is the Leader's view. */
export interface ApiThread {
  thread_id: number; kind: 'direct' | 'bridge'; status: 'open' | 'closed'; can_reply: boolean; ended_reason: string | null;
  report_id: number; related_report_id: number | null; match_id: number | null; link_id: number | null;
  unread: number; message_count: number; last_at: string | null; last_text: string; created_at: string | null;
  people: { user_id: number; role: 'leader' | 'owner' | 'finder' | 'reporter'; label: string; name: string; me: boolean; report_id: number | null }[];
}
export interface ApiThreadMessage {
  message_id: number; kind: 'message' | 'system'; sender_id: number | null; sender_name: string | null;
  sender_role: string; label: string; mine: boolean; body: string; at: string;
  delivery_status?: 'sent' | 'delivered' | 'read' | null;
}
export interface ApiThreadView extends ApiThread { messages: ApiThreadMessage[] }
/**
 * A resident conversation in the Messages inbox (backend services/case_messaging.py summary, 2026-11-19): a `direct` one about a report
 * (opened by the Leader or by the resident) or a resident's `general` one (no report). Kept apart from ApiThread, which the case screen's
 * lost/found conversations use.
 */
export interface ApiInboxThread {
  thread_id: number; kind: 'direct' | 'general'; status: 'open' | 'closed'; can_reply: boolean; ended_reason: string | null;
  report_id: number | null; title: string; subtitle: string; subject: string | null; report_ref: string | null; report_category: string | null;
  case_status: string | null; closed_at: string | null; close_trigger: 'case_closed' | 'link_removed' | 'manual' | null; started_by_resident: boolean;
  unread: number; message_count: number; last_at: string | null; last_text: string; created_at: string | null;
  people: { user_id: number; role: string; label: string; name: string; me: boolean; report_id: number | null }[];
}
export interface ApiInboxThreadView extends ApiInboxThread { messages: ApiThreadMessage[] }
export type InboxFilter = 'all' | 'unread' | 'open' | 'closed';
export interface ApiInbox { items: ApiInboxThread[]; counts: Record<InboxFilter, number> }
/** A notification alert (backend services/case_alerts.py alert_view). Times are naive server times. */
export interface ApiCaseAlert {
  alert_id: number; report_id: number; title: string; message: string; include_photo: boolean; destination: 'notice' | 'sighting' | 'claim' | 'inbox';
  audience: 'all' | 'helpers'; status: 'scheduled' | 'active' | 'paused' | 'finished' | 'stopped' | 'cancelled'; stop_reason: string | null;
  schedule: {
    mode: 'now' | 'later' | 'repeat'; repeat: 'every' | 'times' | null; every_minutes: number | null; times: string[]; start_at: string;
    end_kind: 'resolved' | 'date' | 'count' | null; end_at: string | null; max_sends: number | null
  };
  next_send_at: string | null; upcoming: string[]; sends_done: number; created_at: string; created_by: number | null; created_by_name: string | null; stopped_at: string | null;
  sends: { slot_at: string; sent_at: string; recipients: number; skipped_before: number }[];
}
export interface ApiAlertBody {
  title: string; message: string; include_photo: boolean; destination: string; audience: string; client_request_id?: string;
  schedule: {
    mode: string; at?: string | null; repeat?: string; every?: number; unit?: string; times?: string[]; start_at?: string | null; until?: string; until_at?: string | null;
    count?: number; latest_end?: string | null
  };
}

export interface ApiMatchSide {
  report_id: number; kind: 'lost' | 'found'; title: string; photo_url: string | null; species: string | null; breed: string | null;
  colors: string[]; size: string | null; features: string[]; collar: string | null; place: string | null; at: string | null; reported_at: string | null;
  words: string | null; open: boolean; reporter: { user_id: number; name: string; phone: string | null } | null;
}
export type ApiMatchStatus = 'pending' | 'under_review' | 'confirmed' | 'rejected' | 'moot';
export interface ApiMatch {
  match_id: number; subdivision_id: number; lost_report_id: number; found_report_id: number; score: number; level: 'strong' | 'possible' | 'manual' | 'low'; status: ApiMatchStatus;
  reasons: string[]; created_at: string | null; decided_at: string | null; decided_by: number | null; link_id: number | null; coordination_id: number | null;
  lost: ApiMatchSide; found: ApiMatchSide; coordination?: { coordination_id: number; mode: 'none' | 'direct' | 'leader'; status: 'open' | 'resolved' } | null;
  /** Only on the one-match read: the side-by-side rows and the reasons in favour. */
  rows?: ApiMatchRow[]; comparison_reasons?: string[];
  /** Multi-attribute matching (2026-11-19). On every read: */
  algorithm?: string | null; review_note?: string | null; has_photo_comparison?: boolean; classification?: ApiMatchAnalysis['classification'] | null; coverage?: number | null;
  /** On the one-match read: the stored breakdown, the earlier results, whether both reports have a photo. */
  analysis?: ApiMatchAnalysis; history?: ApiMatchHistory[]; can_compare_photos?: boolean;
}
export interface ApiMatchAttribute {
  score: number | null; verdict: 'match' | 'similar' | 'differs' | 'unknown'; explanation: string; label: string; weight: number; effective_weight: number;
  available: boolean; proximity?: string | null; distance_m?: number | null;
}
export interface ApiMatchAnalysis {
  algorithm: string; score: number; raw_score: number | null; coverage: number; attributes_compared: number; attributes_total: number;
  classification: 'strong' | 'potential' | 'low' | 'insufficient' | 'excluded'; classification_label: string;
  attributes: Record<'visual' | 'location' | 'breed' | 'coat' | 'description', ApiMatchAttribute>;
  explanations: string[]; unavailable: string[]; notes: string[]; disclaimer: string; computed_on_view?: boolean;
}
export interface ApiMatchHistory { at: string; score: number; level: string; algorithm: string; classification: string | null; replaced_because: string }
export interface ApiMatchRow { key: string; label: string; lost: string; found: string; verdict: 'match' | 'similar' | 'differs' | 'unknown'; note: string; reason: string | null }

export interface ApiQrCollarHistoryEntry {
  status: string;
  label: string;
  at: string;
  by_id?: number | null;
  by_name?: string | null;
  note?: string | null;
}

export interface ApiQrCollarRequest {
  request_id: number;
  reference: string;
  pet_id: number;
  pet_name: string;
  pet_reference: string | null;
  pet_type: string | null;
  pet_breed: string | null;
  pet_color: string | null;
  pet_size: string | null;
  pet_photo_url: string | null;
  resident_id: number;
  resident_name: string;
  resident_unit: string | null;
  subdivision_id: number;
  status: 'pending' | 'accepted' | 'ready_for_pickup' | 'completed';
  status_label: string;
  notes: string | null;
  admin_notes: string | null;
  thread_id: number | null;
  requested_at: string;
  accepted_at: string | null;
  accepted_by_name: string | null;
  ready_at: string | null;
  ready_by_name: string | null;
  completed_at: string | null;
  completed_by_name: string | null;
  updated_at: string;
  history: ApiQrCollarHistoryEntry[];
}

export interface ApiQrCollarRequestsResponse {
  items: ApiQrCollarRequest[];
  counts: {
    total: number;
    pending: number;
    accepted: number;
    ready_for_pickup: number;
    completed: number;
  };
}

// ----------------------------------------------------------------------------------------------------- directories
export interface ApiUser {
  user_id: number; name: string; email: string; phone: string | null; role_id: number; address: string | null; status: string | null; is_verified: boolean | null;
  created_at: string; last_login: string | null; position_name: string | null; subdivision_name: string | null; subdivision_id: number | null; role_name?: string | null;
}
export interface ApiPet {
  pet_id: number; pet_name: string; pet_type: string; breed: string | null; color_markings: string | null; colors?: string[] | null; primary_color: string | null; secondary_color: string | null;
  gender: string | null; estimated_age: string | null; birth_date: string | null; size_category: string | null; distinctive_markings: string | null;
  health_condition: string | null; notes: string | null; photo_url: string | null; photo_front_url: string | null; photo_left_url: string | null; photo_right_url: string | null;
  owner_id: number | null; created_at: string; is_vaccinated: boolean | null; vaccine_expiry: string | null; status: string | null;
  /** Who entered the record: the owner in their own account, or someone on the team for them. */
  registered_by_user_id?: number | null; registered_by_name?: string | null;
}

// ---------------------------------------------------------------------------------------------------------- notices
export interface ApiAlert {
  alert_id: number; report_id: number; status: 'requested' | 'active' | 'closed'; alert_type: 'lost_pet' | 'found_animal';
  pet: { name: string; photo_url: string | null; species: string | null; breed: string | null; color: string | null; description: string | null };
  last_seen: { at: string | null; location: string | null };
  owner_note: string | null; leader_message: string | null; requested_at: string | null; activated_at: string | null; closed_at: string | null;
  close_outcome: string | null; close_reason: string | null; requested_by: number | null; sighting_count: number;
}
export interface ApiAnnouncement {
  announcement_id: number; title: string; category: string; visibility: string; content: string; pinned: boolean; expiration: string | null;
  location: string | null; posted_by: string; posted_on: string; status: string; media: { media_id: number; file_url: string; media_type: string; caption: string | null }[];
}
export interface ApiNotification {
  notification_id: number; type: string | null; title: string; message: string | null; related_id: number | null; is_read: boolean; created_at: string;
  /** Where a tap goes, when the server says (a lost & found alert: its notice, the notice's form, or the alert itself). */
  link?: string | null;
}
export interface ApiNotificationPrefs {
  email_reports: boolean; email_rescues: boolean; email_pet_matches: boolean; email_claims: boolean; email_reminders: boolean;
  push_enabled: boolean; push_reports: boolean; push_rescues: boolean; push_pet_matches: boolean; push_claims: boolean; push_adoptions: boolean; push_messages: boolean; push_show_preview: boolean;
  /** Lost & found alerts from the Subdivision Leader (on unless the resident turned them off). */
  push_lost_found_alerts?: boolean;
}

// ---------------------------------------------------------------------------------------------------------- settings
export interface ApiPolicy { id: string; title: string; reference: string; summary: string; applies_to: CategoryId[]; observation_days: number | null; status: 'confirmed' | 'pending_confirmation'; fine_amount?: number | null; count_window_days?: number | null }
export interface ApiExternalAgency {
  id: string;
  name: string;
  agency_type: string;
  contact_person: string;
  phone: string;
  email: string;
  address: string;
}

export interface ApiCaseSettings {
  categories: Record<CategoryId, boolean>;
  policies: ApiPolicy[];
  followups: { default_days: number; min_days: number; max_days: number };
  publication: { lost_pet: 'immediate' | 'review'; found_animal: 'immediate' | 'review' };
  office: {
    administration_name?: string;
    contact_person?: string;
    address: string;
    phone: string;
    email: string;
    hours: string;
  };
  external_coordination?: {
    barangay_name: string;
    contact_person: string;
    phone: string;
    email: string;
    address: string;
    agencies?: ApiExternalAgency[];
  };
}
/** How a case reached the subdivision: NULL = the resident's app; the rest were filed by staff (backend utils/report_channel.py). */
export type ReportChannel = 'self' | 'call' | 'walk_in' | 'message' | 'other';

export interface ApiCategories { subdivision_id: number | null; subdivision: { name: string | null; city: string | null; office: ApiCaseSettings['office'] }; categories: { id: CategoryId; enabled: boolean; category_id?: number | null; label?: string }[] }

/** The reporting area the server holds (GET /reports/coverage-area): where the maps open, the outline they draw and the radius reports must fall in. */
export interface ApiCoverage { center_label: string; center_latitude: number; center_longitude: number; radius_meters: number; boundary_polygon: { lat: number; lng: number }[]; is_active: boolean }

export interface ApiLandmark {
  landmark_id: number;
  name: string;
  category: string;
  description: string | null;
  subdivision_id: number | null;
  barangay_id: number;
  latitude: number;
  longitude: number;
  is_holding_facility: boolean;
  status: string;
  subdivision_name?: string | null;
  barangay_name?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface ApiAnalytics {
  case_lifecycle: {
    received: number; closed: number; resolved_share: number | null; median_days_to_close: number | null;
    timeline: { start_date: string; received: number; closed: number }[];
    categories: { id: CategoryId; label: string; count: number }[];
    outcomes: { group: OutcomeGroup; count: number; items: { id: DispositionId; label: string; count: number }[] }[];
    referrals: { total: number; by_org: { name: string; count: number }[]; by_status: { status: ReferralStatus; count: number }[] };
  };
}

// ------------------------------------------------------------------------------------------------ warning templates & letters
/** `requirement`: required = always needed; conditional = needed when the template uses it; optional = may be blank; system = assigned when the letter is issued. */
export interface ApiPlaceholderDef { key: string; label: string; required: boolean; requirement: 'required' | 'conditional' | 'optional' | 'system'; example: string; description: string }
export interface ApiWarningTemplateVersion {
  version_id: number; template_id: number; version_number: number; subject_template: string; body_template: string;
  html_template: string | null; source_filename: string | null; has_docx: boolean; placeholders_used: string[];
  change_note: string | null; created_by: number | null; created_by_name: string | null; created_at: string | null;
}
export interface ApiWarningTemplate {
  template_id: number; subdivision_id: number | null; name: string; description: string | null;
  warning_level: string | null; source_type: 'editor' | 'docx_import'; status: 'active' | 'archived'; is_default: boolean;
  current_version_id: number | null; current_version_number: number; version_count: number;
  current_version: ApiWarningTemplateVersion | null; created_by_name: string | null; updated_by_name: string | null;
  created_at: string | null; updated_at: string | null; versions?: ApiWarningTemplateVersion[];
  /** Only on a DOCX import: what the on-screen preview and the PDF cannot show (tables, pictures, header/footer), and where the subject came from. */
  import_notes?: string[];
}
export interface ApiTemplatePreviewResult {
  subject: string; body: string; html: string; placeholders: Record<string, string>;
  /** `unknown`: the template uses a placeholder the system does not supply (fixed by editing the template, not by typing a value). */
  missing_fields: { key: string; label: string; required: boolean; unknown?: boolean; message: string }[];
  can_issue: boolean; template?: { template_id: number; name: string; version_number: number };
}
export interface ApiGeneratedWarningLetter {
  letter_id: number; warning_reference: string; subdivision_id: number | null; warning_id: number | null;
  subdivision_name?: string | null; subdivision_address?: string | null; subdivision_phone?: string | null; subdivision_email?: string | null;
  complaint_step_id: number | null; report_id: number | null; case_reference: string;
  recipient_user_id: number | null; recipient_name: string; recipient_address: string | null;
  pet_id: number | null; pet_name: string | null; pet_type: string | null;
  warning_level: string; warning_category?: string | null; warning_subject?: string | null;
  additional_details?: string | null; supporting_documents?: ApiReferralDocument[];
  workflow_status?: string | null; owner_response?: string | null; owner_responded_at?: string | null; thread_id?: number | null;
  policy_id: string | null; policy_reference: string | null;
  template_id: number | null; template_name: string; template_version_id: number | null; template_version_number: number;
  rendered_subject: string; rendered_body: string; rendered_html: string; placeholders: Record<string, string>;
  /** Issued before the layout marker existed: its old header/recipient/signature lines are hidden when shown (as before). */
  legacy_layout?: boolean;
  issued_by: number | null; issued_by_name: string; issuer_name?: string | null; issuer_role?: string | null; issued_at: string | null;
  warning_status: string | null; acknowledged_at: string | null;
  notification_id: number | null; notification_status: string; notification_error: string | null;
  notification_created_at: string | null; notification_sent_at: string | null;
  is_read: boolean; viewed_at: string | null; retry_count: number; last_retry_at: string | null;
  attachment_url?: string | null; attachment_name?: string | null;
}

/** A pet's QR tag as the Leader sees it (GET /pets/{id}/tag). The Leader can turn a tag off, never create or print one. */
export interface ApiPetTagInfo { pet_id: number; has_tag: boolean; tag_id: number | null; created_at: string | null; can_disable: boolean }
/** One "tell the owner" message from a tag scan. The Leader never gets the finder's phone number, only whether one was shared. */
export interface ApiTagFoundReport {
  scan_id: number; status: 'new' | 'seen_by_owner' | 'resolved' | 'returned' | 'dismissed'; created_at: string; location_label: string | null;
  latitude: number | null; longitude: number | null; note: string | null; photo_url: string | null;
  from_signed_in_resident: boolean; phone_shared: boolean; alert_id: number | null;
}

// ------------------------------------------------------------------------------------------------------------ calls
const PAGE = 200;
const MAX_CASES = 2000;       // a safety stop, not a business rule: the list is read in pages of 200 until the server says there is no more

// ---- Possible Pet Owner Verification (backend services/owner_verification.py, docs/01-system/POSSIBLE_OWNER_VERIFICATION.md)
export type ApiOwnerStatus = 'identified' | 'awaiting' | 'owner_confirmed' | 'owner_declined' | 'verified' | 'not_confirmed' | 'unable_to_contact';
export interface ApiOwnerEvent { kind: string; label: string; status: string | null; at: string; by: number | null; by_name: string | null; note?: string; attempt?: number; decision?: string }
export interface ApiOwnerRequest {
  request_id: number; raw_status: string; raw_status_label: string; requested_at: string | null; requested_by_name: string | null; message: string | null;
  follow_up_count: number; last_follow_up_at: string | null; owner_response: 'YES' | 'NO' | null; owner_note: string | null; owner_response_at: string | null;
  final_decision: string | null; final_label: string | null; final_by_name: string | null; final_at: string | null; cancel_reason: string | null;
  thread_id: number | null; thread_status: 'open' | 'closed' | null; unread: number; events: ApiOwnerEvent[];
}
export interface ApiOwnerMatchAttribute { key: string; label: string; score: number | null; available: boolean; verdict?: string | null; weight?: number | null; explanation: string | null }
export interface ApiPossibleOwner {
  pet_id: number; match_id: number | null;
  rank?: number;
  is_top_match?: boolean;
  resident: { user_id: number; name: string; phone?: string | null; email?: string | null; address?: string | null; subdivision: string | null };
  pet: { name: string; reference_code: string | null; species: string | null; breed: string | null; colour: string | null; size: string | null; markings: string | null; photo_url: string | null; status: string | null };
  registered_address: string | null;
  matching: {
    method: 'multi_attribute' | 'registry' | 'manual'; label: string; score: number | null; classification: string | null; classification_label: string | null;
    coverage: number | null; attributes: ApiOwnerMatchAttribute[]; reasons?: string[]; explanation: string | null;
    /** How the pet is related to the report (utils/owner_matching.py): 1 direct link ... 5 breed only. Since 2026-11-26. */
    group?: number; matched?: string[]; differs?: string[];
    /** Plain lines for the screen (components/ComparisonLines.tsx). */
    lines?: Array<{ kind: 'matched' | 'partial' | 'differs' | 'not_compared'; text: string }>
  } | null;
  status: ApiOwnerStatus; status_label: string;
  request: ApiOwnerRequest | null; earlier_requests: ApiOwnerRequest[];
  actions: { contact: boolean; follow_up: boolean; mark_unable: boolean; finalize: boolean; message_owner?: boolean; send_warning?: boolean };
}
export interface ApiPossibleOwners {
  applicable: boolean; reason: string | null; can_contact: boolean; blocked_reason: string | null; template: string | null;
  animal: { reference: string | null; animal_type: string | null; breed: string | null; colour: string | null; size: string | null; subdivision: string | null; reported_at: string | null; photo_count: number } | null;
  candidates: ApiPossibleOwner[]; request_id?: number;
  /** Why the list is empty (nothing in the report to match on, or no animal type). */
  empty_reason?: string | null;
}
/** One listed possible owner's phone and email: the list itself never carries them (2026-11-26). */
export interface ApiOwnerContact { pet_id: number; user_id: number; phone: string | null; email: string | null }

export const adminApi = {
  /** Every case summary the Leader may see, newest first (read in pages). `truncated` says the safety stop was reached. */
  async caseSummaries(): Promise<{ items: ApiCaseSummary[]; total: number; truncated: boolean }> {
    const items: ApiCaseSummary[] = [];
    let total = 0;
    for (let offset = 0; offset < MAX_CASES; offset += PAGE) {
      const page = await httpGet<ApiSummaryPage>('/cases/summaries', { limit: PAGE, offset });
      items.push(...page.items);
      total = page.total;
      if (!page.has_more) return { items, total, truncated: false };
    }
    return { items, total, truncated: true };
  },
  workQueue: () => httpGet<ApiQueue>('/cases/work-queue'),
  coverage: () => httpGet<ApiCoverage>('/reports/coverage-area'),
  caseDetail: (id: number) => httpGet<ApiCaseDetail>(`/cases/${id}`),
  report: (id: number) => httpGet<ApiReport>(`/reports/${id}`),
  notes: (id: number) => httpGet<{ notes: ApiNote[] }>(`/cases/${id}/notes`),
  addNote: (id: number, text: string) => httpPost<ApiNote>(`/cases/${id}/notes`, { text }),
  move: (id: number, to: CaseStatus, note?: string) => httpPost(`/cases/${id}/status`, { to, note: note || null }),
  priority: (id: number, priority: Priority, reason: string) => httpPut(`/cases/${id}/priority`, { priority, reason }),
  /** The Leader moves the case to another kind of concern (the AI category check only suggests it). */
  changeCategory: (id: number, category: CategoryId) => httpPut(`/cases/${id}/category`, { category }),
  /** The cached AI insight for the report as it is now. Never calls Gemini. */
  aiInsights: (id: number) => httpGet<ApiAiInsights>(`/cases/${id}/ai-insights`),
  /** Make or refresh the AI insight now. A failure is a normal answer (status 'unavailable'), not an error. */
  generateAiInsights: (id: number) => httpPost<ApiAiInsights>(`/cases/${id}/ai-insights`, undefined, { timeoutMs: 60_000 }),
  assessment: (id: number, body: Record<string, unknown>) => httpPut(`/cases/${id}/assessment`, body),
  updateConcern: (id: number, concernId: number, body: Record<string, unknown>) => httpPut(`/cases/${id}/concerns/${concernId}`, body),
  close: (id: number, body: Record<string, unknown>) => httpPost(`/cases/${id}/close`, body),
  reopen: (id: number, reason: string) => httpPost(`/cases/${id}/reopen`, { reason }),
  createReferral: (id: number, body: Record<string, unknown>) => httpPost(`/cases/${id}/referrals`, body),
  updateReferral: (id: number, referralId: number, body: Record<string, unknown>) => httpPost(`/cases/${id}/referrals/${referralId}/updates`, body),
  uploadReferralDocument: (id: number, file: File) => {
    const form = new FormData();
    form.append('file', file);
    return httpUpload<ApiReferralDocument>(`/cases/${id}/referrals/upload`, form);
  },
  createFollowUp: (id: number, body: Record<string, unknown>) => httpPost(`/cases/${id}/followups`, body),
  completeFollowUp: (id: number, followUpId: number, note?: string) => httpPost(`/cases/${id}/followups/${followUpId}/complete`, { note: note || null }),
  cancelFollowUp: (id: number, followUpId: number, reason?: string) => httpPost(`/cases/${id}/followups/${followUpId}/cancel`, { reason: reason || null }),
  addContact: (id: number, body: Record<string, unknown>) => httpPost(`/cases/${id}/contacts`, body),
  link: (id: number, body: Record<string, unknown>) => httpPost(`/cases/${id}/links`, body),
  unlink: (id: number, linkId: number, reason: string) => httpPost(`/cases/${id}/links/${linkId}/unlink`, { reason }),
  reviewClaim: (id: number, claimId: number, decision: string, note: string) => httpPost(`/cases/${id}/claims/${claimId}/review`, { decision, note: note || null }),
  recordCompliance: (id: number, warningId: number, body: Record<string, unknown>) => httpPost(`/cases/${id}/warnings/${warningId}/observations`, body),
  warningSuggestion: (params: { violation_type: string; report_id: number; owner_id: number; policy_id: string }) => httpGet<{ suggested_tier: string; instructions?: string }>('/warnings/suggestion', params),
  issueWarning: (body: Record<string, unknown>) => httpPost('/warnings/', body),
  updateWarningAdmin: (warningId: number, body: { workflow_status?: string; admin_notes?: string; follow_up_message?: string; client_request_id?: string }) =>
    httpPost(`/warnings/${warningId}/admin-update`, body),
  duplicates: (reportId: number) => httpGet<{
    report_id: number;
    candidates: Array<{
      report_id: number;
      reference: string;
      category: string | null;
      animal_type: string | null;
      breed: string | null;
      color: string | null;
      landmark: string | null;
      incident_at: string | null;
      created_at: string | null;
      reporter_name: string;
      description: string | null;
      condition: string | null;
      case_status: string;
      photo_urls: string[];
      combined_score: number;
      classification: string;
      species_status: string;
      location_class: string;
      distance_meters: number | null;
      scores: {
        location: number | null;
        breed: number | null;
        colour: number | null;
        description: number | null;
        date: number | null;
        time: number | null;
      };
      reasons: string[];
      /** Plain lines for Related Report Review, strongest first (backend utils/duplicate_detection.plain_lines). */
      lines?: Array<{ kind: 'matched' | 'partial' | 'differs' | 'not_compared'; text: string }>;
    }>;
  }>(`/cases/${reportId}/duplicates`),
  duplicateDecision: (reportId: number, body: { other_report_id: number; decision: 'not_duplicate' | 'defer'; reason?: string }) =>
    httpPost<{ ok: boolean }>(`/cases/${reportId}/duplicates/decision`, body),
  mergeReports: (body: { report_ids: number[]; notes: string; primary_report_id?: number }) =>
    httpPost('/reports/merge-group', body),
  unmergeReport: (reportId: number, reason: string) =>
    httpPost(`/reports/${reportId}/unmerge`, { reason }),

  warningTemplatePlaceholders: () => httpGet<{ placeholders: ApiPlaceholderDef[] }>('/warning-templates/placeholders'),
  warningTemplates: (status: 'all' | 'active' | 'archived' = 'all') => httpGet<{ items: ApiWarningTemplate[] }>('/warning-templates', { status }),
  warningTemplateDetail: (id: number) => httpGet<ApiWarningTemplate>(`/warning-templates/${id}`),
  createWarningTemplate: (body: Record<string, unknown>) => httpPost<ApiWarningTemplate>('/warning-templates', body),
  updateWarningTemplate: (id: number, body: Record<string, unknown>) => httpPut<ApiWarningTemplate>(`/warning-templates/${id}`, body),
  importWarningTemplateDocx: (form: FormData) => httpUpload<ApiWarningTemplate>('/warning-templates/import-docx', form),
  setDefaultWarningTemplate: (id: number) => httpPost<ApiWarningTemplate>(`/warning-templates/${id}/set-default`),
  setWarningTemplateStatus: (id: number, status: 'active' | 'archived') => httpPost<ApiWarningTemplate>(`/warning-templates/${id}/status`, { status }),
  previewWarningTemplate: (body: Record<string, unknown>) => httpPost<ApiTemplatePreviewResult>('/warning-templates/preview', body),

  caseWarningLetters: (reportId: number) => httpGet<{ items: ApiGeneratedWarningLetter[] }>(`/warning-letters/case/${reportId}`),
  warningLetterDetail: (letterId: number) => httpGet<ApiGeneratedWarningLetter>(`/warning-letters/${letterId}`),
  retryWarningNotification: (letterId: number) => httpPost<ApiGeneratedWarningLetter>(`/warning-letters/${letterId}/retry-notification`),
  downloadWarningLetter: (letterId: number, ref: string, format: 'pdf' | 'docx') => httpDownloadBlob(`/warning-letters/${letterId}/download`, `${ref}.${format}`, { format }),
  /** A report the Subdivision Leader files: their own sighting ('self') or for a person who called, walked in or sent a message. */
  createReport: (body: Record<string, unknown>) => httpPost<{ report_id: number; created_at: string | null }>('/reports/', body),
  uploadReportMedia: (reportId: number, file: File) => {
    const form = new FormData();
    form.append('file', file);
    form.append('is_evidence', 'true');
    return httpUpload<ApiMedia>(`/reports/${reportId}/media`, form);
  },
  uploadComplaintAttachment: (reportId: number, file: File) => {
    const form = new FormData();
    form.append('file', file);
    form.append('is_evidence', 'true');
    return httpUpload<ApiMedia>(`/reports/${reportId}/media`, form);
  },

  users: () => httpGet<ApiUser[]>('/users/'),
  user: (id: number) => httpGet<ApiUser>(`/users/${id}`),
  updateUser: (id: number, patch: Record<string, unknown>) => httpPut<ApiUser>(`/users/${id}`, patch),
  updateUserStatus: (id: number, status: 'Active' | 'Inactive' | 'Suspended') =>
    httpPatch<ApiUser>(`/users/${id}/status?status_in=${encodeURIComponent(status)}`),
  pets: (subdivisionId: number) => httpGet<ApiPet[]>(`/pets/subdivision/${subdivisionId}`),
  /** Ask a resident to confirm that a pet record is theirs. Nothing moves until they say yes; the Leader must say how they checked (at least 10 characters). */
  assignPetOwner: (petId: number, ownerId: number, evidenceNote: string) => httpPost<ApiPet>(`/pets/${petId}/assign-owner?owner_id=${ownerId}`, { evidence_note: evidenceNote }),

  // Pet QR tags (Phase 3 of the pet QR tags plan)
  taggedPetIds: () => httpGet<{ pet_ids: number[] }>('/pet-tags/active'),
  petTag: (petId: number) => httpGet<ApiPetTagInfo>(`/pets/${petId}/tag`),
  disablePetTag: (petId: number) => httpPost<ApiPetTagInfo>(`/pets/${petId}/tag/disable`),
  petTagScans: (petId: number) => httpGet<{ found_reports: ApiTagFoundReport[]; views: { count: number; last_at: string | null } }>(`/pets/${petId}/tag/scans`),
  qrCollarRequests: () => httpGet<ApiQrCollarRequestsResponse>('/qr-collar-requests/admin'),
  acceptQrCollarRequest: (requestId: number, adminNotes?: string) =>
    httpPost<ApiQrCollarRequest>(`/qr-collar-requests/${requestId}/accept`, { admin_notes: adminNotes?.trim() || null }),
  readyQrCollarRequest: (requestId: number, message?: string, adminNotes?: string) =>
    httpPost<ApiQrCollarRequest>(`/qr-collar-requests/${requestId}/ready`, {
      message: message?.trim() || null,
      admin_notes: adminNotes?.trim() || null,
    }),
  completeQrCollarRequest: (requestId: number, adminNotes?: string) =>
    httpPost<ApiQrCollarRequest>(`/qr-collar-requests/${requestId}/complete`, { admin_notes: adminNotes?.trim() || null }),
  alertTagScans: (alertId: number) => httpGet<{ alert_id: number; found_reports: ApiTagFoundReport[] }>(`/pet-tags/alerts/${alertId}/scans`),
  alerts: () => httpGet<{ total: number; results: ApiAlert[] }>('/lost-pet-alerts/all', { limit: PAGE }),
  requestAlert: (reportId: number, body: Record<string, unknown>) => httpPost<ApiAlert>(`/lost-pet-alerts/reports/${reportId}/request`, body),
  activateAlert: (alertId: number, body: Record<string, unknown>) => httpPost<ApiAlert>(`/lost-pet-alerts/${alertId}/activate`, body),
  updateAlert: (alertId: number, body: Record<string, unknown>) => httpPatch<ApiAlert>(`/lost-pet-alerts/${alertId}`, body),
  closeAlert: (alertId: number, outcome: string, reason: string) => httpPost<ApiAlert>(`/lost-pet-alerts/${alertId}/close`, { outcome, reason }),
  /** The Leader records that the OWNER confirmed (by phone or in person) that the pet is home: the one recovery operation, never the Leader's own say-so. */
  recordRecovery: (alertId: number, body: { source: 'phone' | 'in_person'; confirmed_at: string | null; note: string | null }) => httpPost(`/lost-pet-alerts/${alertId}/record-recovery`, body),
  reviewSighting: (sightingId: number, status: 'unverified' | 'verified' | 'dismissed', note: string | null) => httpPost(`/lost-pet-alerts/sightings/${sightingId}/review`, { status, note }),
  /** The Leader finished helping an owner and a neighbour get in touch. */
  resolveCoordination: (coordinationId: number, note: string | null) => httpPost(`/lost-pet-alerts/coordinations/${coordinationId}/resolve`, { note }),

  /** The possible matches of the Leader's subdivision between a lost-pet report and a found-animal report (waiting ones first). Nothing is told to a resident until a Leader confirms. */
  lostFoundMatches: () => httpGet<ApiMatch[]>('/lost-found/matches'),
  /** One match with the side-by-side comparison. */
  lostFoundMatch: (matchId: number) => httpGet<ApiMatch>(`/lost-found/matches/${matchId}`),
  /** confirm: link the two reports and tell both residents; reject: rule the pair out (nobody is told); reopen: review a ruled-out pair again. */
  decideMatch: (matchId: number, decision: 'under_review' | 'confirm' | 'reject' | 'reopen', note?: string | null) =>
    httpPost<ApiMatch>(`/lost-found/matches/${matchId}/decision`, { decision, note: note?.trim() || null }),
  /** Recalculate an undecided match from the reports as they are now (the earlier result is kept in its history). */
  rescoreMatch: (matchId: number) => httpPost<ApiMatch>(`/lost-found/matches/${matchId}/rescore`, {}),
  /** The AI photo comparison of the two reports (when the administrator has the AI on), then a recalculation. */
  compareMatchPhotos: (matchId: number) => httpPost<ApiMatch>(`/lost-found/matches/${matchId}/photo-comparison`, {}),
  /** Notification alerts of a case: residents reached by each choice; create, change, pause, resume, stop. They never touch the Community notice. */
  caseAlertAudience: (reportId: number) => httpGet<{ all: number; helpers: number; residents: number; turned_off: number; push_ready: boolean }>(`/case-alerts/reports/${reportId}/audience`),
  createCaseAlert: (reportId: number, body: ApiAlertBody) => httpPost<ApiCaseAlert>(`/case-alerts/reports/${reportId}`, body),
  updateCaseAlert: (alertId: number, body: ApiAlertBody) => httpPut<ApiCaseAlert>(`/case-alerts/${alertId}`, body),
  pauseCaseAlert: (alertId: number) => httpPost<ApiCaseAlert>(`/case-alerts/${alertId}/pause`),
  resumeCaseAlert: (alertId: number) => httpPost<ApiCaseAlert>(`/case-alerts/${alertId}/resume`),
  stopCaseAlert: (alertId: number) => httpPost<ApiCaseAlert>(`/case-alerts/${alertId}/stop`),
  /** Link a missing-pet report and a found-animal report by hand (either order): both residents are told and the conversation between them opens. */
  linkLostFound: (reportId: number, otherReportId: number) => httpPost<ApiMatch>('/lost-found/links', { report_id: reportId, other_report_id: otherReportId }),
  /** Remove a link a Leader made: the pair is ruled out (kept), its conversation closes, both residents are told. */
  unlinkMatch: (matchId: number) => httpPost<ApiMatch>(`/lost-found/matches/${matchId}/unlink`),

  /** "Contact the owner" / "Contact the reporter": the Leader's 1-to-1 conversation with one person of a report (the same one when opened again). */
  openReportThread: (reportId: number, party: 'owner' | 'reporter') => httpPost<ApiThreadView>(`/lost-found/reports/${reportId}/threads`, { party }),
  thread: (threadId: number) => httpGet<ApiThreadView>(`/case-messages/${threadId}`),
  sendThreadMessage: (threadId: number, body: string, clientRequestId: string) => httpPost<ApiThreadView>(`/case-messages/${threadId}/messages`, { body, client_request_id: clientRequestId }),
  /** The Messages inbox: resident conversations of this subdivision (all | unread | open | closed), searched by subject, reference or name. */
  inbox: (status: InboxFilter, q: string) => httpGet<ApiInbox>('/case-messages/inbox', q.trim() ? { status, q: q.trim() } : { status }),
  inboxThread: (threadId: number) => httpGet<ApiInboxThreadView>(`/case-messages/${threadId}`),
  sendInboxMessage: (threadId: number, body: string, clientRequestId: string) =>
    httpPost<ApiInboxThreadView>(`/case-messages/${threadId}/messages`, { body, client_request_id: clientRequestId }),
  closeInboxThread: (threadId: number, reason: string) => httpPost<ApiInboxThreadView>(`/case-messages/${threadId}/close`, { reason: reason.trim() || null }),
  messagesUnread: () => httpGet<{ conversations: number; messages: number }>('/case-messages/unread-count'),
  /** Possible Pet Owners of a case: registered pets the matching linked to it, their owner, what matched and the verification status. */
  possibleOwners: (reportId: number) => httpGet<ApiPossibleOwners>(`/owner-verification/reports/${reportId}`),
  /** Phone and email of one owner in that list, read only when the Leader opens them. */
  ownerContact: (reportId: number, petId: number) =>
    httpGet<ApiOwnerContact>(`/owner-verification/reports/${reportId}/owners/${petId}/contact`),
  /** Contact Possible Owner: the verification request and its conversation (tied to the case), with the Leader's edited message. */
  contactPossibleOwner: (reportId: number, petId: number, message: string, clientRequestId: string) =>
    httpPost<ApiPossibleOwners>(`/owner-verification/reports/${reportId}/contact`, { pet_id: petId, message, client_request_id: clientRequestId }),
  messagePossibleOwner: (
    reportId: number,
    petId: number,
    messageType: 'ownership_verification' | 'direct_message',
    message: string,
    clientRequestId: string,
    contactMethod?: string | null,
    contactDetail?: string | null,
  ) =>
    httpPost<ApiPossibleOwners & { thread_id?: number | null; mode?: string }>(
      `/owner-verification/reports/${reportId}/message`,
      {
        pet_id: petId,
        message_type: messageType,
        message,
        client_request_id: clientRequestId,
        contact_method: contactMethod ?? null,
        contact_detail: contactDetail ?? null,
      },
    ),
  followUpPossibleOwner: (requestId: number, message: string, clientRequestId: string) =>
    httpPost<ApiPossibleOwners>(`/owner-verification/requests/${requestId}/follow-up`, { message, client_request_id: clientRequestId }),
  markOwnerUnreachable: (requestId: number, note: string) => httpPost<ApiPossibleOwners>(`/owner-verification/requests/${requestId}/unable-to-contact`, { note }),
  /** The final verification after the owner's YES (or recording a NO): the existing staff decision, refused until the owner answered. */
  decideOwnership: (reportId: number, petId: number, decision: 'CONFIRMED_MATCH' | 'NOT_A_MATCH' | 'UNABLE_TO_VERIFY', notes: string) =>
    httpPost<{ message: string; status: string }>('/manual-matching/decisions', { report_a_id: reportId, pet_id: petId, decision, notes }),
  readThread: (threadId: number, throughMessageId?: number) => httpPost<ApiThread>(`/case-messages/${threadId}/read`, throughMessageId === undefined ? {} : { through_message_id: throughMessageId }),
  announcements: (subdivisionId: number) => httpGet<ApiAnnouncement[]>(`/announcements/subdivision/${subdivisionId}`),
  createAnnouncement: (body: Record<string, unknown>) => httpPost<ApiAnnouncement>('/announcements/', body),
  updateAnnouncement: (id: number, body: Record<string, unknown>) => httpPut<ApiAnnouncement>(`/announcements/${id}`, body),
  setAnnouncementStatus: (id: number, status: string) => httpPatch<ApiAnnouncement>(`/announcements/${id}/status`, { status }),
  deleteAnnouncement: (id: number) => httpDelete(`/announcements/${id}`),
  uploadAnnouncementMedia: (id: number, file: File) => { const form = new FormData(); form.append('file', file); return httpUpload(`/announcements/${id}/media`, form); },

  notifications: () => httpGet<ApiNotification[]>('/notifications/me'),
  markRead: (id: number) => httpPatch(`/notifications/${id}/read`, { is_read: true }),
  markAllRead: (userId: number) => httpPost(`/notifications/mark-all-read/${userId}`),
  preferences: () => httpGet<ApiNotificationPrefs>('/notifications/preferences'),
  savePreferences: (body: Partial<ApiNotificationPrefs>) => httpPut<ApiNotificationPrefs>('/notifications/preferences', body),

  settings: (subdivisionId: number) => httpGet<ApiCaseSettings>(`/cases/settings/${subdivisionId}`),
  saveSettings: (subdivisionId: number, body: ApiCaseSettings) => httpPut<ApiCaseSettings>(`/cases/settings/${subdivisionId}`, body),
  categories: () => httpGet<ApiCategories>('/cases/categories'),

  landmarks: (subdivisionId: number) => httpGet<ApiLandmark[]>('/landmarks', { subdivision_id: subdivisionId }),
  createLandmark: (body: { name: string; category?: string; description?: string | null; subdivision_id?: number | null; latitude: number; longitude: number }) =>
    httpPost<ApiLandmark>('/landmarks', body),
  updateLandmark: (id: number, body: { name?: string; category?: string; description?: string | null; latitude?: number; longitude?: number }) =>
    httpPut<ApiLandmark>(`/landmarks/${id}`, body),
  deleteLandmark: (id: number) => httpDelete<{ message: string; deleted_landmark_id: number }>(`/landmarks/${id}`),

  analytics: (startDate: string, endDate: string) => httpGet<ApiAnalytics>('/analytics/subdivision', { start_date: startDate, end_date: endDate, group_by: 'week' }),
  /** The cached AI trend and hotspot summary for a range (YYYY-MM-DD, both days included). Never calls Gemini. */
  aiSummary: (from: string, to: string) => httpGet<ApiAiSummary>('/analytics/ai-summary', { from, to }),
  /** The cached summary, or make it from aggregated, anonymised statistics; refresh makes it again. A failure is a normal answer. */
  generateAiSummary: (from: string, to: string, refresh: boolean) =>
    httpPost<ApiAiSummary>(`/analytics/ai-summary?from=${from}&to=${to}${refresh ? '&refresh=true' : ''}`, undefined, { timeoutMs: 60_000 }),
};
