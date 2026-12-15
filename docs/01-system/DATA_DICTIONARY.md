# Data Dictionary

**StraySafe 2.0**, database `straysafe_subdivision` (MySQL)

This data dictionary lists the 78 tables and 1,177 fields of the database, grouped by module. The structure was read from the development database on November 30, 2026.

## How to read the tables

| Column | Meaning |
|---|---|
| Field | Name of the field in the table |
| Data type | Type and size of the value. `BOOLEAN` is stored by MySQL as `TINYINT(1)` |
| Required | **Yes** if the field cannot be empty |
| Key | **PK** primary key, **FK** foreign key (the table it refers to follows), **UQ** unique. **FK\*** means the application treats the field as a reference but the database does not enforce it |
| Description | What the field holds |

A table marked **Reserved: not used by the current screens** is part of the database and the server program, but no screen in the current application opens it.

## List of tables

| No. | Table | Module | Fields | Description |
|---:|---|---|---:|---|
| 1 | `roles` | Users, roles and subdivisions | 2 | User roles of the system. |
| 2 | `positions` | Users, roles and subdivisions | 2 | Positions that an officer may hold. |
| 3 | `barangays` | Users, roles and subdivisions | 7 | Barangays where the subdivisions are located. |
| 4 | `subdivisions` | Users, roles and subdivisions | 4 | Subdivisions covered by the system. |
| 5 | `users` | Users, roles and subdivisions | 20 | Accounts of the people who use the system. |
| 6 | `coverage_settings` | Users, roles and subdivisions | 10 | The area where reports are accepted. |
| 7 | `landmarks` | Users, roles and subdivisions | 16 | Known places used on the map and in locations. |
| 8 | `system_settings` | Users, roles and subdivisions | 7 | System-wide settings, such as the AI switch. |
| 9 | `resident_applications` | Resident registration | 17 | Self-registrations of residents waiting for or given approval. |
| 10 | `resident_import_batches` | Resident registration | 16 | Uploaded files of the official resident list. |
| 11 | `resident_import_rows` | Resident registration | 11 | Checking result of each row in an uploaded file. |
| 12 | `official_resident_records` | Resident registration | 17 | The official list of residents of a subdivision. |
| 13 | `resident_invitations` | Resident registration | 12 | Account activation invitations sent to residents. |
| 14 | `otp_verifications` | Resident registration | 11 | One-time codes used to verify an action. |
| 15 | `revoked_tokens` | Resident registration | 6 | Sign-in tokens that may no longer be used. |
| 16 | `pets` | Pets and QR tags | 53 | Registered pets and animal records. |
| 17 | `pet_history` | Pets and QR tags | 15 | Timeline of important events of a pet. |
| 18 | `pet_tags` | Pets and QR tags | 9 | The QR tag of each registered pet. |
| 19 | `pet_tag_scans` | Pets and QR tags | 15 | Scans of a QR tag and messages sent to the owner. |
| 20 | `qr_collar_requests` | Pets and QR tags | 17 | Requests for a physical QR collar. |
| 21 | `pet_owner_confirmations` | Pets and QR tags | 11 | Proposals that ask a resident to accept ownership of a pet. |
| 22 | `report_categories` | Reports (the case) | 3 | Kinds of concern a report can be filed under. |
| 23 | `report_status` | Reports (the case) | 2 | List of report statuses. |
| 24 | `reports` | Reports (the case) | 116 | Animal reports. Each report is one case. The fields are grouped by purpose in the order stored. |
| 25 | `status_history` | Reports (the case) | 10 | Every status change and update of a report. |
| 26 | `report_media` | Reports (the case) | 13 | Photos, videos and documents of a report. |
| 27 | `case_links` | Reports (the case) | 10 | Reports linked to each other as related. |
| 28 | `case_concerns` | Reports (the case) | 17 | Separate concerns tracked inside a merged case. |
| 29 | `report_returns` | Reports (the case) | 19 | Official record that an animal was returned to its owner. |
| 30 | `report_disputes` | Reports (the case) | 16 | Objections of a resident to a report or a match. Reserved: not used by the current screens. |
| 31 | `lost_pet_alerts` | Lost pets and sightings | 30 | Community notices for lost pets and found animals. |
| 32 | `lost_pet_sightings` | Lost pets and sightings | 21 | Sightings sent by residents about a notice. |
| 33 | `lost_pet_coordinations` | Lost pets and sightings | 17 | Arrangement for the owner and finder to get in touch. |
| 34 | `lost_pet_coordination_messages` | Lost pets and sightings | 7 | Private messages between the owner and the finder. |
| 35 | `ownership_claims` | Lost pets and sightings | 15 | Claims of residents that a found animal is theirs. |
| 36 | `lost_found_matches` | Matching | 18 | Possible matches between a lost pet report and a found animal report. |
| 37 | `report_matches` | Matching | 24 | Possible matches of a report with a pet or another report. |
| 38 | `manual_match_decisions` | Matching | 13 | Record of each matching decision made by staff. |
| 39 | `leader_identity_verifications` | Matching | 9 | Identity of an animal verified by the Leader. Reserved: not used by the current screens. |
| 40 | `pet_match_confirmation_requests` | Matching | 23 | Requests asking an owner whether a reported animal is their pet. |
| 41 | `referrals` | Case work: referrals, follow-ups and alerts | 29 | Referrals of a case to outside organisations. |
| 42 | `referral_updates` | Case work: referrals, follow-ups and alerts | 16 | Updates recorded on a referral. |
| 43 | `case_followups` | Case work: referrals, follow-ups and alerts | 15 | Follow-up tasks of a case. |
| 44 | `case_contact_logs` | Case work: referrals, follow-ups and alerts | 10 | Contacts made about a case. |
| 45 | `case_alerts` | Case work: referrals, follow-ups and alerts | 26 | Notification alerts a Leader schedules for a lost or found case. |
| 46 | `case_alert_sends` | Case work: referrals, follow-ups and alerts | 7 | Each time a scheduled alert was sent. |
| 47 | `complaint_respondents` | Complaints, enforcement and warning letters | 7 | People confirmed as responsible for an animal. |
| 48 | `complaint_findings` | Complaints, enforcement and warning letters | 20 | The Leader's findings on an animal complaint. |
| 49 | `complaint_offenses` | Complaints, enforcement and warning letters | 16 | Counted offenses of a person under a rule. |
| 50 | `enforcement_steps` | Complaints, enforcement and warning letters | 10 | Actions the rule requires for a counted offense. |
| 51 | `enforcement_step_events` | Complaints, enforcement and warning letters | 9 | Events recorded on an enforcement step. |
| 52 | `owner_warnings` | Complaints, enforcement and warning letters | 28 | Official warnings issued to pet owners. |
| 53 | `warning_letter_templates` | Complaints, enforcement and warning letters | 13 | Warning letter templates of a subdivision. |
| 54 | `warning_letter_template_versions` | Complaints, enforcement and warning letters | 12 | Saved versions of each letter template. |
| 55 | `generated_warning_letters` | Complaints, enforcement and warning letters | 37 | Warning letters as they were issued. |
| 56 | `owner_followups` | Owner observation follow-up | 32 | Observation periods given to pet owners. |
| 57 | `followup_contact_logs` | Owner observation follow-up | 12 | Monitoring and contact records of an observation. Reserved: not used by the current screens. |
| 58 | `followup_repeated_incidents` | Owner observation follow-up | 8 | New incidents logged during an observation. Reserved: not used by the current screens. |
| 59 | `owner_observation_updates` | Owner observation follow-up | 14 | Compliance updates sent by the pet owner. Reserved: not used by the current screens. |
| 60 | `owner_observation_update_photos` | Owner observation follow-up | 4 | Photos attached to an owner's update. Reserved: not used by the current screens. |
| 61 | `case_message_threads` | Messaging and chat | 15 | Conversations between residents and the subdivision office. |
| 62 | `case_message_members` | Messaging and chat | 8 | People taking part in a conversation. |
| 63 | `case_messages` | Messaging and chat | 7 | Messages in a conversation. |
| 64 | `chat_threads` | Messaging and chat | 9 | Chat threads about reports and direct matches. |
| 65 | `chat_messages` | Messaging and chat | 8 | Messages of a chat thread. |
| 66 | `announcement_categories` | Announcements and notifications | 4 | Kinds of announcements. |
| 67 | `announcements` | Announcements and notifications | 14 | Announcements and advisories posted to residents. |
| 68 | `announcement_media` | Announcements and notifications | 7 | Files attached to announcements. |
| 69 | `notifications` | Announcements and notifications | 9 | Notifications shown inside the app. |
| 70 | `user_notification_preferences` | Announcements and notifications | 16 | Notification choices of each user. |
| 71 | `push_subscriptions` | Announcements and notifications | 11 | Devices that can receive push notifications. |
| 72 | `push_deliveries` | Announcements and notifications | 9 | Each push notification to one device. |
| 73 | `email_logs` | Announcements and notifications | 18 | E-mails sent or waiting to be sent. |
| 74 | `ai_jobs` | AI and audit | 14 | AI work waiting to run or already run. |
| 75 | `ai_vision_comparisons` | AI and audit | 3 | Stored AI comparisons of two photos. |
| 76 | `case_ai_insights` | AI and audit | 15 | Stored AI Insights of a report. |
| 77 | `analytics_ai_summaries` | AI and audit | 12 | Stored AI summaries of the analytics page. |
| 78 | `audit_logs` | AI and audit | 12 | Permanent record of who did what. |

## 1. Users, roles and subdivisions

### Table 1. roles

User roles of the system.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `role_id` | INT | Yes | PK | Unique ID of the role (numbered automatically) |
| `role_name` | VARCHAR(50) | Yes | UQ | Name of the role (for example Citizen or Subdivision Leader) |

### Table 2. positions

Positions that an officer may hold.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `position_id` | INT | Yes | PK | Unique ID of the position (numbered automatically) |
| `position_name` | VARCHAR(100) | Yes | UQ | Name of the position |

### Table 3. barangays

Barangays where the subdivisions are located.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `barangay_id` | INT | Yes | PK | Unique ID of the barangay (numbered automatically) |
| `barangay_name` | VARCHAR(100) | Yes | UQ | Name of the barangay |
| `city` | VARCHAR(100) | Yes |  | City or municipality |
| `contact_no` | VARCHAR(20) | No |  | Contact number of the barangay |
| `hq_plus_code` | VARCHAR(20) | No |  | Plus Code of the barangay hall |
| `hq_lat` | DECIMAL(10,8) | No |  | Latitude of the barangay hall |
| `hq_lng` | DECIMAL(11,8) | No |  | Longitude of the barangay hall |

### Table 4. subdivisions

Subdivisions covered by the system.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `subdivision_id` | INT | Yes | PK | Unique ID of the subdivision (numbered automatically) |
| `barangay_id` | INT | Yes | FK → barangays | Barangay the subdivision belongs to |
| `subdivision_name` | VARCHAR(100) | Yes |  | Name of the subdivision |
| `boundary_polygon` | JSON | No |  | Map boundary of the subdivision |

### Table 5. users

Accounts of the people who use the system.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `user_id` | INT | Yes | PK | Unique ID of the account (numbered automatically) |
| `name` | VARCHAR(100) | Yes |  | Full name of the user |
| `email` | VARCHAR(100) | Yes | UQ | E-mail address used to sign in |
| `password` | VARCHAR(255) | Yes |  | Hashed password (the plain password is not stored) |
| `phone` | VARCHAR(20) | No |  | Contact number |
| `role_id` | INT | Yes | FK → roles | Role of the user |
| `position_id` | INT | No | FK → positions | Position of the user, if any |
| `subdivision_id` | INT | No | FK → subdivisions | Subdivision the user belongs to |
| `barangay_id` | INT | No | FK → barangays | Barangay where the user lives |
| `is_head_officer` | BOOLEAN | No |  | Kept from an earlier design and not part of the current roles |
| `address` | VARCHAR(255) | No |  | Home address |
| `latitude` | DECIMAL(10,8) | No |  | Latitude of the home location |
| `longitude` | DECIMAL(11,8) | No |  | Longitude of the home location |
| `profile_picture` | VARCHAR(255) | No |  | Link to the profile photo |
| `status` | ENUM | No |  | Account status. Allowed values: Active, Inactive, Suspended |
| `is_verified` | BOOLEAN | No |  | Whether the account has been verified |
| `last_login` | TIMESTAMP | No |  | Date and time of the last sign-in |
| `password_changed_at` | DATETIME | No |  | Date and time the password was last changed |
| `created_at` | TIMESTAMP | No |  | Date and time the record was created |
| `updated_at` | TIMESTAMP | No |  | Date and time the record was last changed |

### Table 6. coverage_settings

The area where reports are accepted.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `id` | INT | Yes | PK | Unique ID of the setting (numbered automatically) |
| `subdivision_id` | INT | No | FK → subdivisions | Subdivision the coverage area belongs to |
| `center_label` | VARCHAR(100) | Yes |  | Name of the centre point |
| `center_latitude` | DECIMAL(10,8) | Yes |  | Latitude of the centre point |
| `center_longitude` | DECIMAL(11,8) | Yes |  | Longitude of the centre point |
| `radius_meters` | INT | Yes |  | Radius of the coverage area in metres |
| `boundary_polygon` | JSON | No |  | Optional drawn boundary of the area |
| `is_active` | BOOLEAN | Yes |  | Whether this coverage setting is in use |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |
| `updated_by` | INT | No | FK → users | User who last changed the setting |

### Table 7. landmarks

Known places used on the map and in locations.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `landmark_id` | INT | Yes | PK | Unique ID of the landmark (numbered automatically) |
| `name` | VARCHAR(150) | Yes |  | Name of the landmark |
| `category` | VARCHAR(50) | Yes |  | Kind of place |
| `description` | TEXT | No |  | Description of the place |
| `subdivision_id` | INT | No | FK → subdivisions | Subdivision the record belongs to |
| `barangay_id` | INT | Yes | FK → barangays | Barangay where the place is |
| `latitude` | DECIMAL(10,8) | Yes |  | Latitude of the place |
| `longitude` | DECIMAL(11,8) | Yes |  | Longitude of the place |
| `is_holding_facility` | BOOLEAN | Yes |  | Whether the place was marked as an animal holding facility (older feature) |
| `facility_type` | VARCHAR(50) | No |  | Kind of facility (older feature) |
| `capacity` | INT | No |  | Number of animals the facility can hold (older feature) |
| `contact_person` | VARCHAR(100) | No |  | Contact person of the place |
| `contact_number` | VARCHAR(20) | No |  | Contact number of the place |
| `status` | ENUM | Yes |  | Status of the landmark. Allowed values: Active, Inactive |
| `created_at` | TIMESTAMP | No |  | Date and time the record was created |
| `updated_at` | TIMESTAMP | No |  | Date and time the record was last changed |

### Table 8. system_settings

System-wide settings, such as the AI switch.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `id` | INT | Yes | PK | Unique ID of the setting (numbered automatically) |
| `setting_key` | VARCHAR(100) | Yes | UQ | Name of the setting |
| `setting_value` | TEXT | No |  | Value of the setting |
| `is_enabled` | BOOLEAN | Yes |  | Whether the setting is turned on |
| `description` | VARCHAR(255) | No |  | What the setting does |
| `updated_at` | DATETIME | No |  | Date and time the record was last changed |
| `updated_by` | INT | No | FK → users | User who last changed the setting |

## 2. Resident registration

### Table 9. resident_applications

Self-registrations of residents waiting for or given approval.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `application_id` | INT | Yes | PK | Unique ID of the application (numbered automatically) |
| `user_id` | INT | Yes | FK → users, UQ | Account created for the applicant |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `full_name` | VARCHAR(150) | Yes |  | Applicant's full name |
| `email` | VARCHAR(100) | Yes |  | Applicant's e-mail address |
| `contact_number` | VARCHAR(20) | No |  | Applicant's contact number |
| `block_number` | VARCHAR(30) | Yes |  | Block number of the home |
| `lot_number` | VARCHAR(30) | Yes |  | Lot number of the home |
| `status` | VARCHAR(40) | Yes |  | Stage of the application |
| `email_verified_at` | DATETIME | No |  | Date and time the e-mail address was verified |
| `reviewed_by` | INT | No | FK → users | User who reviewed the application |
| `reviewed_at` | DATETIME | No |  | Date and time of the review |
| `rejection_reason` | TEXT | No |  | Reason the application was rejected |
| `resubmit_count` | INT | Yes |  | Number of times the application was sent again |
| `resubmitted_at` | DATETIME | No |  | Date and time it was last sent again |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |

### Table 10. resident_import_batches

Uploaded files of the official resident list.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `batch_id` | INT | Yes | PK | Unique ID of the upload (numbered automatically) |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `uploaded_by` | INT | No | FK → users | User who uploaded the file |
| `filename` | VARCHAR(255) | Yes |  | Name of the uploaded file |
| `file_sha256` | VARCHAR(64) | Yes |  | Fingerprint of the file, used to recognise the same file |
| `status` | VARCHAR(20) | Yes |  | Validated, Imported or Discarded |
| `total_rows` | INT | Yes |  | Number of rows in the file |
| `valid_rows` | INT | Yes |  | Number of valid rows |
| `duplicate_rows` | INT | Yes |  | Number of duplicate rows |
| `invalid_rows` | INT | Yes |  | Number of invalid rows |
| `missing_rows` | INT | Yes |  | Number of rows with missing information |
| `imported_rows` | INT | Yes |  | Number of rows imported |
| `linked_existing_rows` | INT | Yes |  | Number of rows linked to existing accounts |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `confirmed_at` | DATETIME | No |  | Date and time the import was confirmed |
| `confirmed_by` | INT | No | FK → users | User who confirmed the import |

### Table 11. resident_import_rows

Checking result of each row in an uploaded file.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `row_id` | INT | Yes | PK | Unique ID of the row (numbered automatically) |
| `batch_id` | INT | Yes | FK → resident_import_batches | Upload the row came from |
| `row_number` | INT | Yes |  | Row number in the file |
| `full_name` | VARCHAR(150) | No |  | Name in the row |
| `email` | VARCHAR(100) | No |  | E-mail address in the row |
| `block_number` | VARCHAR(30) | No |  | Block number in the row |
| `lot_number` | VARCHAR(30) | No |  | Lot number in the row |
| `contact_number` | VARCHAR(20) | No |  | Contact number in the row |
| `result` | VARCHAR(12) | Yes |  | valid, duplicate, invalid or missing |
| `reason` | VARCHAR(255) | No |  | Why the row got that result |
| `existing_user_id` | INT | No |  | Existing account that matches the row |

### Table 12. official_resident_records

The official list of residents of a subdivision.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `record_id` | INT | Yes | PK | Unique ID of the resident record (numbered automatically) |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `full_name` | VARCHAR(150) | Yes |  | Resident's full name |
| `name_key` | VARCHAR(150) | Yes |  | Name in a standard form, used for matching |
| `email` | VARCHAR(100) | Yes |  | Resident's e-mail address |
| `block_number` | VARCHAR(30) | Yes |  | Block number of the home |
| `block_key` | VARCHAR(30) | Yes |  | Block number in a standard form |
| `lot_number` | VARCHAR(30) | Yes |  | Lot number of the home |
| `lot_key` | VARCHAR(30) | Yes |  | Lot number in a standard form |
| `contact_number` | VARCHAR(20) | No |  | Resident's contact number |
| `registration_status` | VARCHAR(30) | Yes |  | Registration status of the record |
| `user_id` | INT | No | FK → users, UQ | Account linked to the record |
| `imported_batch_id` | INT | No | FK → resident_import_batches | Upload that added the record |
| `registered_at` | DATETIME | No |  | Date and time the account was activated |
| `deactivated_at` | DATETIME | No |  | Date and time the record was deactivated |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |

### Table 13. resident_invitations

Account activation invitations sent to residents.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `invitation_id` | INT | Yes | PK | Unique ID of the invitation (numbered automatically) |
| `record_id` | INT | Yes | FK → official_resident_records, UQ | Resident record the invitation is for |
| `user_id` | INT | No | FK → users | Account the invitation activates |
| `token_hash` | VARCHAR(64) | No | UQ | Hashed code of the invitation link |
| `expires_at` | DATETIME | No |  | Date and time the link expires |
| `delivery_status` | VARCHAR(20) | Yes |  | Whether the invitation was delivered |
| `send_count` | INT | Yes |  | Number of times it was sent |
| `last_error` | VARCHAR(255) | No |  | Last sending error |
| `last_sent_at` | DATETIME | No |  | Date and time it was last sent |
| `claimed_at` | DATETIME | No |  | Date and time the invitation was used |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |

### Table 14. otp_verifications

One-time codes used to verify an action.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `otp_id` | INT | Yes | PK | Unique ID of the code (numbered automatically) |
| `user_id` | INT | Yes | FK → users | Account the code belongs to |
| `email` | VARCHAR(100) | Yes |  | E-mail address the code was sent to |
| `phone` | VARCHAR(20) | No |  | Phone number the code was sent to |
| `otp_code` | VARCHAR(10) | Yes |  | The verification code |
| `purpose` | VARCHAR(50) | Yes |  | What the code is for |
| `is_used` | BOOLEAN | Yes |  | Whether the code was already used |
| `attempts` | INT | Yes |  | Number of tries made |
| `max_attempts` | INT | Yes |  | Highest number of tries allowed |
| `expires_at` | DATETIME | Yes |  | Date and time the code expires |
| `created_at` | DATETIME | No |  | Date and time the record was created |

### Table 15. revoked_tokens

Sign-in tokens that may no longer be used.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `id` | INT | Yes | PK | Unique ID of the entry (numbered automatically) |
| `jti` | VARCHAR(255) | Yes | UQ | Unique ID of the revoked token |
| `token_type` | VARCHAR(50) | Yes |  | Kind of token |
| `user_id` | INT | No |  | Account the token belonged to |
| `revoked_at` | DATETIME | Yes |  | Date and time it was revoked |
| `expires_at` | DATETIME | Yes |  | Date and time the token would have expired |

## 3. Pets and QR tags

### Table 16. pets

Registered pets and animal records.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `pet_id` | INT | Yes | PK | Unique ID of the pet (numbered automatically) |
| `owner_id` | INT | No | FK → users | Resident who owns the pet |
| `pet_name` | VARCHAR(100) | Yes |  | Name of the pet |
| `reference_code` | VARCHAR(16) | No | UQ | Permanent visible reference code of the animal |
| `pet_type` | ENUM | Yes |  | Kind of animal (dog or cat). Allowed values: Dog, Cat |
| `breed` | VARCHAR(100) | No |  | Breed of the pet |
| `color_markings` | VARCHAR(255) | No |  | Colour and markings in words |
| `colors` | JSON | No |  | List of coat colours |
| `primary_color` | VARCHAR(100) | No |  | Main coat colour |
| `secondary_color` | VARCHAR(100) | No |  | Second coat colour |
| `tertiary_color` | VARCHAR(100) | No |  | Third coat colour |
| `distinctive_markings` | TEXT | No |  | Marks that identify the pet |
| `gender` | ENUM | No |  | Sex of the pet. Allowed values: Male, Female, Unknown |
| `birth_date` | DATE | No |  | Date of birth |
| `estimated_age` | VARCHAR(50) | No |  | Estimated age |
| `weight` | DECIMAL(5,2) | No |  | Weight of the pet |
| `size_category` | ENUM | No |  | Size group. Allowed values: Small, Medium, Large |
| `photo_url` | VARCHAR(255) | No |  | Link to the main photo |
| `photo_front_url` | VARCHAR(255) | No |  | Link to the front photo |
| `photo_left_url` | VARCHAR(255) | No |  | Link to the left side photo |
| `photo_right_url` | VARCHAR(255) | No |  | Link to the right side photo |
| `vaccine_card_url` | VARCHAR(255) | No |  | Link to the photo of the vaccination card |
| `health_condition` | TEXT | No |  | Health condition |
| `is_vaccinated` | BOOLEAN | No |  | Whether the pet is vaccinated |
| `vaccination_date` | DATE | No |  | Date of vaccination |
| `vaccine_expiry` | DATE | No |  | Date the vaccination expires |
| `is_neutered` | BOOLEAN | No |  | Whether the pet is neutered or spayed |
| `temperament` | ENUM | No |  | Usual behaviour. Allowed values: Friendly, Aggressive, Anxious, Scared, Protective |
| `has_bite_history` | BOOLEAN | No |  | Whether verified reports show the pet has bitten |
| `bite_incident_count` | INT | No |  | Number of verified bite incidents |
| `chase_behavior` | BOOLEAN | No |  | Whether verified reports show the pet chases |
| `chase_incident_count` | INT | No |  | Number of verified chasing incidents |
| `declared_bite_history` | BOOLEAN | Yes |  | Bite history as stated by the owner or registering officer |
| `declared_chase_behavior` | BOOLEAN | Yes |  | Chasing behaviour as stated by the owner or registering officer |
| `notes` | TEXT | No |  | Other notes |
| `status` | ENUM | No |  | Current status of the pet (for example Active or Lost). Allowed values: Active, Lost, Found, Rescued, Deceased, Archived, Inactive |
| `is_verified` | BOOLEAN | No |  | Whether the record has been verified |
| `last_seen_lat` | DECIMAL(10,8) | No |  | Latitude where the pet was last seen |
| `last_seen_lng` | DECIMAL(11,8) | No |  | Longitude where the pet was last seen |
| `last_seen_at` | TIMESTAMP | No |  | Date and time the pet was last seen |
| `emergency_contact_name` | VARCHAR(100) | No |  | Name of the emergency contact |
| `emergency_contact_phone` | VARCHAR(20) | No |  | Phone number of the emergency contact |
| `registered_address` | VARCHAR(255) | No |  | Address where the pet is registered |
| `registered_latitude` | DECIMAL(10,8) | No |  | Latitude of the registered address |
| `registered_longitude` | DECIMAL(11,8) | No |  | Longitude of the registered address |
| `registered_by_user_id` | INT | No | FK → users | User who registered the pet |
| `registered_by_name` | VARCHAR(100) | No |  | Name of the person who registered the pet |
| `photo_check_status` | VARCHAR(30) | No |  | Result of the AI check of the pet's photos |
| `merged_into_pet_id` | INT | No |  | Pet record this duplicate was merged into |
| `ai_detection_confidence` | DECIMAL(4,3) | No |  | Confidence (0 to 1) that a dog or cat was found in the photo |
| `photo_check_details` | TEXT | No |  | Details of the photo check |
| `created_at` | TIMESTAMP | No |  | Date and time the record was created |
| `updated_at` | TIMESTAMP | No |  | Date and time the record was last changed |

### Table 17. pet_history

Timeline of important events of a pet.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `history_id` | INT | Yes | PK | Unique ID of the entry (numbered automatically) |
| `pet_id` | INT | Yes | FK → pets | Pet the event belongs to |
| `event_type` | VARCHAR(100) | Yes |  | Kind of event |
| `title` | VARCHAR(150) | Yes |  | Short title of the event |
| `description` | TEXT | No |  | Description of the event |
| `recovery_method` | VARCHAR(50) | No |  | How the pet was recovered |
| `actor_id` | INT | No | FK → users | User who did the action |
| `actor_name` | VARCHAR(100) | No |  | Name of the person who did the action |
| `actor_role` | VARCHAR(50) | No |  | Role of that person |
| `previous_status` | VARCHAR(50) | No |  | Pet status before the event |
| `new_status` | VARCHAR(50) | No |  | Pet status after the event |
| `location_name` | VARCHAR(255) | No |  | Place of the event |
| `latitude` | DECIMAL(10,8) | No |  | Latitude of the event |
| `longitude` | DECIMAL(11,8) | No |  | Longitude of the event |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |

### Table 18. pet_tags

The QR tag of each registered pet.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `tag_id` | INT | Yes | PK | Unique ID of the tag (numbered automatically) |
| `pet_id` | INT | Yes | FK → pets, UQ | Pet the tag belongs to |
| `token` | VARCHAR(32) | Yes | UQ | Random code inside the QR link |
| `status` | VARCHAR(20) | Yes |  | Status of the tag |
| `created_by` | INT | No | FK → users | User who created the tag |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `last_scanned_at` | DATETIME | No |  | Date and time of the last scan |
| `disabled_at` | DATETIME | No |  | Date and time the tag was disabled |
| `disabled_by` | INT | No | FK → users | User who disabled the tag |

### Table 19. pet_tag_scans

Scans of a QR tag and messages sent to the owner.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `scan_id` | INT | Yes | PK | Unique ID of the scan (numbered automatically) |
| `tag_id` | INT | Yes | FK → pet_tags | QR tag that was scanned |
| `pet_id` | INT | Yes | FK → pets | Pet of the tag |
| `kind` | VARCHAR(20) | Yes |  | Kind of entry: a page view or a "found" message |
| `scanner_user_id` | INT | No | FK → users | Signed-in user who scanned, if any |
| `latitude` | DECIMAL(10,8) | No |  | Latitude given by the finder |
| `longitude` | DECIMAL(11,8) | No |  | Longitude given by the finder |
| `location_label` | VARCHAR(255) | No |  | Place described by the finder |
| `note` | VARCHAR(500) | No |  | Message from the finder |
| `finder_phone` | VARCHAR(20) | No |  | Finder's phone number, stored only with consent |
| `share_contact` | BOOLEAN | Yes |  | Whether the finder agreed to share the number |
| `photo_url` | VARCHAR(500) | No |  | Link to the finder's photo |
| `alert_id` | INT | No | FK → lost_pet_alerts | Lost pet notice the message was filed under |
| `status` | VARCHAR(20) | Yes |  | State of the message (for example new, seen or resolved) |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |

### Table 20. qr_collar_requests

Requests for a physical QR collar.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `request_id` | INT | Yes | PK | Unique ID of the request (numbered automatically) |
| `pet_id` | INT | Yes | FK → pets | Pet the collar is for |
| `resident_id` | INT | Yes | FK → users | Resident who asked |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `status` | VARCHAR(30) | Yes |  | Stage of the request |
| `notes` | VARCHAR(500) | No |  | Notes from the resident |
| `admin_notes` | VARCHAR(500) | No |  | Notes from the subdivision office |
| `thread_id` | INT | No | FK → case_message_threads | Conversation about the request |
| `history` | JSON | Yes |  | Record of the changes made to the request |
| `requested_at` | DATETIME | Yes |  | Date and time of the request |
| `accepted_at` | DATETIME | No |  | Date and time it was accepted |
| `accepted_by` | INT | No | FK → users | User who accepted it |
| `ready_at` | DATETIME | No |  | Date and time the collar became ready for pickup |
| `ready_by` | INT | No | FK → users | User who marked it ready |
| `completed_at` | DATETIME | No |  | Date and time the collar was picked up |
| `completed_by` | INT | No | FK → users | User who completed the request |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |

### Table 21. pet_owner_confirmations

Proposals that ask a resident to accept ownership of a pet.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `confirmation_id` | INT | Yes | PK | Unique ID of the proposal (numbered automatically) |
| `pet_id` | INT | Yes | FK → pets | Pet concerned |
| `proposed_owner_id` | INT | Yes | FK → users | Resident proposed as owner |
| `proposed_by` | INT | No | FK → users | User who made the proposal |
| `previous_owner_id` | INT | No | FK → users | Owner before the proposal |
| `source` | VARCHAR(30) | Yes |  | Where the proposal came from (assign or returned to owner) |
| `report_id` | INT | No | FK → reports | Related report |
| `status` | ENUM | Yes |  | State of the proposal. Allowed values: Pending, Accepted, Rejected, Cancelled |
| `reject_reason` | TEXT | No |  | Reason the resident rejected it |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `responded_at` | DATETIME | No |  | Date and time of the resident's answer |

## 4. Reports (the case)

### Table 22. report_categories

Kinds of concern a report can be filed under.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `category_id` | INT | Yes | PK | Unique ID of the category (numbered automatically) |
| `category_name` | VARCHAR(100) | Yes | UQ | Name of the category |
| `description` | TEXT | No |  | Description of the category |

### Table 23. report_status

List of report statuses.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `status_id` | INT | Yes | PK | Unique ID of the status (numbered automatically) |
| `status_name` | VARCHAR(50) | Yes | UQ | Name of the status |

### Table 24. reports

Animal reports. Each report is one case. The fields are grouped by purpose in the order stored.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `report_id` | INT | Yes | PK | Unique ID of the report (numbered automatically) |
| `user_id` | INT | Yes | FK → users | User who filed the report |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `category_id` | INT | Yes | FK → report_categories | Kind of concern |
| `pet_id` | INT | No | FK → pets | Registered pet linked to the report |
| `pet_inherited_from_match_id` | INT | No |  | Match from which the pet link was inherited |
| `identity_rechecked_by` | INT | No |  | User who rechecked an inherited pet identity |
| `identity_rechecked_at` | DATETIME | No |  | Date and time of that recheck |
| `identity_recheck_note` | TEXT | No |  | Note on that recheck |
| `separate_incident_reason` | TEXT | No |  | Why the report is treated as a separate incident |
| `separate_incident_by` | INT | No |  | User who marked it as separate |
| `separate_incident_at` | DATETIME | No |  | Date and time it was marked as separate |
| `animal_type` | VARCHAR(100) | No |  | Kind of animal reported |
| `animal_breed` | VARCHAR(100) | No |  | Breed reported |
| `animal_color` | VARCHAR(255) | No |  | Colour reported, in words |
| `animal_colors` | JSON | No |  | List of reported colours |
| `estimated_size` | ENUM | No |  | Estimated size of the animal. Allowed values: Small, Medium, Large |
| `description` | TEXT | No |  | What the reporter described |
| `condition` | TEXT | No |  | Condition or appearance of the animal |
| `latitude` | DECIMAL(10,8) | Yes |  | Latitude of the incident |
| `longitude` | DECIMAL(11,8) | Yes |  | Longitude of the incident |
| `initial_latitude` | DECIMAL(10,8) | No |  | Latitude first reported |
| `initial_longitude` | DECIMAL(11,8) | No |  | Longitude first reported |
| `initial_landmark` | VARCHAR(255) | No |  | Landmark first reported |
| `facility_id` | INT | No | FK → landmarks | Facility linked to the report (older holding feature) |
| `custody_status` | VARCHAR(50) | No |  | Custody state of the animal (older holding feature) |
| `animal_count` | INT | No |  | Number of animals in the report |
| `landmark` | VARCHAR(255) | No |  | Landmark or place description |
| `priority_level` | ENUM | No |  | Priority of the case. Allowed values: Low, Medium, High |
| `visibility` | ENUM | No |  | Who can see the report. Allowed values: Public, Private, Pending Review |
| `visibility_decided_by` | INT | No | FK → users | User who decided the visibility |
| `visibility_decided_at` | DATETIME | No |  | Date and time of that decision |
| `visibility_reason` | TEXT | No |  | Reason for the visibility decision |
| `is_possible_owned` | BOOLEAN | No |  | Whether the animal may have an owner |
| `current_status_id` | INT | No | FK → report_status | Current report status |
| `ai_animal_type` | VARCHAR(50) | No |  | Animal type suggested by AI |
| `ai_dominant_color` | VARCHAR(100) | No |  | Main colour suggested by AI |
| `ai_coat_pattern` | VARCHAR(50) | No |  | Coat pattern suggested by AI |
| `ai_estimated_size` | VARCHAR(50) | No |  | Size suggested by AI |
| `ai_possible_breed` | VARCHAR(100) | No |  | Possible breed suggested by AI |
| `ai_suggested_risk_level` | VARCHAR(50) | No |  | Risk level suggested by AI |
| `ai_suggested_priority` | VARCHAR(50) | No |  | Priority suggested by AI |
| `ai_suggested_priority_reason` | TEXT | No |  | Reason for the suggested priority |
| `ai_behavior_chasing` | BOOLEAN | No |  | AI found chasing in the description |
| `ai_behavior_actual_bite` | BOOLEAN | No |  | AI found an actual bite in the description |
| `ai_behavior_attempted_bite` | BOOLEAN | No |  | AI found an attempted bite in the description |
| `ai_behavior_injury` | BOOLEAN | No |  | AI found an injury in the description |
| `ai_behavior_aggressive` | BOOLEAN | No |  | AI found aggression in the description |
| `ai_behavior_explanation` | TEXT | No |  | AI explanation of the behaviour found |
| `assigned_leader_id` | INT | No | FK → users | Subdivision Leader handling the case |
| `claimed_at` | TIMESTAMP | No |  | Date and time the case was claimed |
| `unassigned_notified` | BOOLEAN | Yes |  | Whether a reminder about the unclaimed case was sent |
| `verification_status` | ENUM | No |  | Verification result of the report. Allowed values: unverified, verified_true, false_alarm, disputed |
| `false_alarm_reason` | VARCHAR(100) | No |  | Why the report was judged a false alarm |
| `verification_notes` | TEXT | No |  | Notes on the verification |
| `verified_by_user_id` | INT | No | FK → users | User who verified the report |
| `verified_at` | TIMESTAMP | No |  | Date and time of verification |
| `verified_actual_bite` | BOOLEAN | No |  | Actual bite confirmed by staff |
| `verified_chasing` | BOOLEAN | No |  | Chasing confirmed by staff |
| `verified_attempted_bite` | BOOLEAN | No |  | Attempted bite confirmed by staff |
| `verified_injury` | BOOLEAN | No |  | Injury confirmed by staff |
| `verified_aggressive` | BOOLEAN | No |  | Aggression confirmed by staff |
| `behavior_finding` | VARCHAR(100) | No |  | Staff finding on the behaviour |
| `pending_transfer_to_id` | INT | No | FK → users | Officer the case is being transferred to |
| `pending_transfer_from_id` | INT | No | FK → users | Officer transferring the case |
| `pending_transfer_notes` | TEXT | No |  | Notes on the transfer |
| `pending_transfer_created_at` | TIMESTAMP | No |  | Date and time the transfer was requested |
| `duplicate_of_report_id` | INT | No | FK → reports | Main report this duplicate was merged into |
| `split_from_report_id` | INT | No | FK → reports | Report this one was split from |
| `merged_at` | TIMESTAMP | No |  | Date and time of the merge |
| `merged_by` | INT | No | FK → users | User who merged it |
| `merge_notes` | TEXT | No |  | Notes on the merge |
| `created_at` | TIMESTAMP | No |  | Date and time the record was created |
| `ai_photo_likelihood` | DECIMAL(5,2) | No |  | Estimated likelihood that the photo is AI-generated |
| `ai_photo_status` | VARCHAR(100) | No |  | Result of the photo authenticity check |
| `ai_detection_confidence` | DECIMAL(4,3) | No |  | Confidence (0 to 1) that a dog or cat was found |
| `ai_description_confidence` | JSON | No |  | AI confidence for each suggested field |
| `ai_photo_recommendation` | TEXT | No |  | Recommendation from the photo check |
| `ai_photo_details` | TEXT | No |  | Details of the photo check |
| `case_status` | VARCHAR(20) | No |  | Current stage of the case |
| `incident_verification` | VARCHAR(20) | No |  | Whether the incident was confirmed |
| `incident_basis` | TEXT | No |  | Basis of that finding |
| `evidence_sufficiency` | VARCHAR(20) | No |  | Whether the evidence is enough |
| `evidence_reviewed` | JSON | No |  | Whether the evidence was reviewed |
| `urgency_level` | VARCHAR(20) | No |  | Urgency found in the assessment |
| `urgency_note` | TEXT | No |  | Note on the urgency |
| `assessment_notes` | TEXT | No |  | Notes of the assessment |
| `assessed_at` | DATETIME | No |  | Date and time of the assessment |
| `assessed_by` | INT | No | FK → users | User who assessed the case |
| `identity_status` | VARCHAR(20) | No |  | State of the animal's identification |
| `identity_note` | TEXT | No |  | Note on the identification |
| `ownership_status` | VARCHAR(20) | No |  | State of the ownership finding |
| `ownership_owner_id` | INT | No | FK → users | User found to be the owner |
| `ownership_evidence` | JSON | No |  | Evidence of ownership |
| `ownership_note` | TEXT | No |  | Note on the ownership finding |
| `ownership_decided_by` | INT | No | FK → users | User who decided ownership |
| `ownership_decided_at` | DATETIME | No |  | Date and time of that decision |
| `closure_disposition` | VARCHAR(40) | No |  | How the case ended |
| `closure_reason` | TEXT | No |  | Reason for closing |
| `closed_at` | DATETIME | No |  | Date and time the case was closed |
| `closed_by` | INT | No | FK → users | User who closed the case |
| `reopened_count` | INT | Yes |  | Number of times the case was reopened |
| `last_reopened_at` | DATETIME | No |  | Date and time it was last reopened |
| `last_reopened_by` | INT | No | FK → users | User who last reopened it |
| `last_reopen_reason` | TEXT | No |  | Reason it was last reopened |
| `is_sensitive` | BOOLEAN | Yes |  | Whether the case is marked sensitive |
| `pet_snapshot` | JSON | No |  | Copy of the pet's details when the report was filed |
| `client_request_id` | VARCHAR(64) | No |  | Code that prevents a repeated submission |
| `seen_at` | DATETIME | No |  | Date and time the animal was seen |
| `suspected_owner_name` | VARCHAR(150) | No |  | Name of the suspected owner |
| `suspected_owner_address` | VARCHAR(255) | No |  | Address of the suspected owner |
| `suspected_owner_details` | TEXT | No |  | Other details of the suspected owner |
| `report_channel` | VARCHAR(10) | No |  | How the report reached the office (empty means filed in the app) |
| `reported_by_name` | VARCHAR(150) | No |  | Name of the person who told the Leader |
| `reported_by_contact` | VARCHAR(30) | No |  | Contact of that person |
| `reported_on_behalf_of` | INT | No | FK → users | Resident the report was filed for |

### Table 25. status_history

Every status change and update of a report.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `history_id` | INT | Yes | PK | Unique ID of the entry (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | Report that changed |
| `report_status_id` | INT | No | FK → report_status | Status after the change |
| `updated_by` | INT | No | FK → users | User who made the change |
| `latitude` | DECIMAL(10,8) | No |  | Latitude recorded with the update |
| `longitude` | DECIMAL(11,8) | No |  | Longitude recorded with the update |
| `landmark` | VARCHAR(255) | No |  | Place recorded with the update |
| `facility_id` | INT | No | FK → landmarks | Facility recorded with the update (older holding feature) |
| `remarks` | TEXT | No |  | Remarks on the change |
| `created_at` | TIMESTAMP | No |  | Date and time the record was created |

### Table 26. report_media

Photos, videos and documents of a report.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `media_id` | INT | Yes | PK | Unique ID of the file (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | Report the file belongs to |
| `history_id` | INT | No | FK → status_history | Status entry the file was added with |
| `status_id` | INT | No | FK → report_status | Report status when the file was added |
| `file_url` | VARCHAR(255) | Yes |  | Link to the file |
| `media_type` | ENUM | Yes |  | Kind of file. Allowed values: Image, Video, Document |
| `animal_type` | ENUM | No |  | Animal type found in the file. Allowed values: Dog, Cat, Unknown |
| `dominant_color` | VARCHAR(100) | No |  | Main colour found in the file |
| `is_evidence` | BOOLEAN | No |  | Whether the file is kept as evidence |
| `uploaded_at` | TIMESTAMP | No |  | Date and time of upload |
| `ai_photo_likelihood` | DECIMAL(5,2) | No |  | Estimated likelihood that the photo is AI-generated |
| `ai_photo_status` | VARCHAR(100) | No |  | Result of the photo check |
| `ai_detection_confidence` | DECIMAL(4,3) | No |  | Confidence (0 to 1) that a dog or cat was found |

### Table 27. case_links

Reports linked to each other as related.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `link_id` | INT | Yes | PK | Unique ID of the link (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | First report |
| `related_report_id` | INT | Yes | FK → reports | Related report |
| `link_type` | VARCHAR(20) | Yes |  | Kind of relationship |
| `note` | TEXT | No |  | Note on the link |
| `linked_by` | INT | No | FK → users | User who linked them |
| `linked_at` | DATETIME | Yes |  | Date and time linked |
| `unlinked_at` | DATETIME | No |  | Date and time unlinked |
| `unlinked_by` | INT | No | FK → users | User who unlinked them |
| `unlink_reason` | TEXT | No |  | Reason for unlinking |

### Table 28. case_concerns

Separate concerns tracked inside a merged case.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `concern_id` | INT | Yes | PK | Unique ID of the concern (numbered automatically) |
| `master_report_id` | INT | Yes | FK → reports | Main report of the merged case |
| `source_report_id` | INT | Yes | FK → reports | Report the concern came from |
| `concern_family` | VARCHAR(30) | Yes |  | Group of the concern |
| `concern_label` | VARCHAR(120) | Yes |  | Name of the concern |
| `original_status_id` | INT | No |  | Status of the source report before merging |
| `original_status_label` | VARCHAR(60) | No |  | Name of that status |
| `status` | VARCHAR(30) | Yes |  | Progress of the concern |
| `outcome` | VARCHAR(160) | No |  | Outcome of the concern |
| `threat_ongoing` | VARCHAR(10) | No |  | Whether a threat is still ongoing |
| `details` | JSON | No |  | Details of the concern |
| `resolution_notes` | TEXT | No |  | Notes on how it was resolved |
| `resolved_at` | DATETIME | No |  | Date and time resolved |
| `resolved_by` | INT | No | FK → users | User who resolved it |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |
| `updated_by` | INT | No | FK → users | User who last updated it |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |

### Table 29. report_returns

Official record that an animal was returned to its owner.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `return_id` | INT | Yes | PK | Unique ID of the return (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | Report of the animal |
| `pet_id` | INT | No | FK → pets | Pet that was returned |
| `has_account` | BOOLEAN | Yes |  | Whether the owner has an account |
| `owner_user_id` | INT | No | FK → users | Owner's account, if any |
| `owner_name` | VARCHAR(150) | Yes |  | Owner's name at the time |
| `owner_phone` | VARCHAR(30) | No |  | Owner's phone number |
| `owner_email` | VARCHAR(120) | No |  | Owner's e-mail address |
| `owner_address` | VARCHAR(255) | No |  | Owner's address |
| `relationship_to_animal` | VARCHAR(60) | No |  | Relationship of the receiver to the animal |
| `id_presented` | VARCHAR(120) | No |  | Whether an ID was shown |
| `id_type` | VARCHAR(60) | No |  | Kind of ID shown |
| `id_last4` | VARCHAR(4) | No |  | Last four characters of the ID |
| `ownership_verified_by_record` | BOOLEAN | Yes |  | Whether ownership was confirmed from the records |
| `handover_photo_url` | VARCHAR(255) | No |  | Link to the handover photo |
| `ownership_proof_urls` | JSON | No |  | Links to proof of ownership |
| `notes` | TEXT | No |  | Notes on the return |
| `returned_by` | INT | No | FK → users | Officer who recorded the return |
| `returned_at` | DATETIME | Yes |  | Date and time of the return |

### Table 30. report_disputes

Objections of a resident to a report or a match. Reserved: not used by the current screens.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `dispute_id` | INT | Yes | PK | Unique ID of the dispute (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | Report disputed |
| `resident_user_id` | INT | Yes | FK → users | Resident who disputes |
| `pet_id` | INT | No | FK → pets | Pet concerned |
| `dispute_reason` | TEXT | Yes |  | Reason given |
| `vaccination_card_url` | VARCHAR(255) | No |  | Link to the vaccination card sent as proof |
| `supporting_photo_url` | VARCHAR(255) | No |  | Link to a supporting photo |
| `status` | ENUM | Yes |  | State of the dispute. Allowed values: Pending, Accepted, Rejected, Upheld, Reversed |
| `dispute_type` | VARCHAR(30) | Yes |  | Kind of dispute (false report or wrong identity) |
| `merged_into_report_id` | INT | No |  | Report it had been merged into |
| `contested_pet_id` | INT | No |  | Pet identity being contested |
| `match_id` | INT | No |  | Match the dispute is about |
| `reviewer_id` | INT | No | FK → users | User who reviewed it |
| `reviewer_notes` | TEXT | No |  | Notes of the reviewer |
| `created_at` | TIMESTAMP | No |  | Date and time the record was created |
| `resolved_at` | TIMESTAMP | No |  | Date and time resolved |

## 5. Lost pets and sightings

### Table 31. lost_pet_alerts

Community notices for lost pets and found animals.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `alert_id` | INT | Yes | PK | Unique ID of the notice (numbered automatically) |
| `report_id` | INT | Yes | FK → reports, UQ | Report of the notice |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `pet_id` | INT | No | FK → pets | Lost pet |
| `owner_id` | INT | No | FK → users | Owner of the lost pet |
| `status` | VARCHAR(20) | Yes |  | State of the notice |
| `alert_type` | VARCHAR(20) | Yes |  | Lost pet or found animal |
| `last_seen_at` | DATETIME | No |  | Date and time last seen |
| `last_seen_location` | VARCHAR(255) | No |  | Place last seen |
| `last_seen_lat` | DECIMAL(10,8) | No |  | Latitude last seen |
| `last_seen_lng` | DECIMAL(11,8) | No |  | Longitude last seen |
| `contact_preference` | VARCHAR(30) | Yes |  | How neighbours should reach the owner |
| `owner_note` | TEXT | No |  | Message of the owner |
| `leader_message` | TEXT | No |  | Message of the Leader |
| `requested_by` | INT | No | FK → users | User who requested the notice |
| `requested_at` | DATETIME | Yes |  | Date and time requested |
| `activated_by` | INT | No | FK → users | User who published the notice |
| `activated_at` | DATETIME | No |  | Date and time published |
| `residents_notified` | INT | Yes |  | Number of residents notified |
| `close_outcome` | VARCHAR(30) | No |  | How the notice ended |
| `close_reason` | TEXT | No |  | Reason for closing |
| `closed_by` | INT | No | FK → users | User who closed it |
| `closed_at` | DATETIME | No |  | Date and time closed |
| `recovered_at` | DATETIME | No |  | Date and time the owner confirmed the pet is home |
| `recovery_source` | VARCHAR(20) | No |  | How the recovery was confirmed |
| `recovery_confirmed_by` | INT | No | FK → users | Owner who confirmed the recovery |
| `recovery_recorded_by` | INT | No | FK → users | User who recorded it |
| `recovery_recorded_at` | DATETIME | No |  | Date and time it was recorded |
| `recovery_note` | TEXT | No |  | Note on the recovery |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |

### Table 32. lost_pet_sightings

Sightings sent by residents about a notice.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `sighting_id` | INT | Yes | PK | Unique ID of the sighting (numbered automatically) |
| `alert_id` | INT | Yes | FK → lost_pet_alerts | Notice the sighting is about |
| `report_id` | INT | Yes | FK → reports | Report of the notice |
| `reporter_id` | INT | No | FK → users | Resident who sent it |
| `latitude` | DECIMAL(10,8) | Yes |  | Latitude of the sighting |
| `longitude` | DECIMAL(11,8) | Yes |  | Longitude of the sighting |
| `location_source` | VARCHAR(20) | Yes |  | Chosen on the map or taken from the device |
| `location_label` | VARCHAR(255) | No |  | Place described |
| `seen_at` | DATETIME | Yes |  | Date and time the animal was seen |
| `submitted_at` | DATETIME | Yes |  | Date and time it was sent |
| `description` | TEXT | No |  | What was seen |
| `photo_url` | VARCHAR(500) | No |  | Link to a photo |
| `accuracy_confirmed` | BOOLEAN | Yes |  | Whether the sender confirmed the information |
| `status` | VARCHAR(20) | Yes |  | unverified, verified or dismissed |
| `review_note` | TEXT | No |  | Note of the reviewer |
| `reviewed_by` | INT | No | FK → users | User who reviewed it |
| `reviewed_at` | DATETIME | No |  | Date and time of review |
| `client_request_id` | VARCHAR(64) | No | UQ | Code that prevents a repeated submission |
| `sighting_type` | VARCHAR(20) | Yes |  | Seen, or safely kept by the sender |
| `on_behalf` | BOOLEAN | Yes |  | Whether it was told to the sender by someone else |
| `care_note` | TEXT | No |  | Private note on how the animal is being kept |

### Table 33. lost_pet_coordinations

Arrangement for the owner and finder to get in touch.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `coordination_id` | INT | Yes | PK | Unique ID of the arrangement (numbered automatically) |
| `alert_id` | INT | Yes | FK → lost_pet_alerts | Related notice |
| `report_id` | INT | Yes | FK → reports | Related report |
| `sighting_id` | INT | Yes | FK → lost_pet_sightings, UQ | Sighting that reported the pet is safe |
| `owner_id` | INT | No | FK → users | Owner of the pet |
| `finder_id` | INT | No | FK → users | Person who has the pet |
| `mode` | VARCHAR(10) | Yes |  | How they communicate |
| `owner_consent` | BOOLEAN | Yes |  | Whether the owner agreed to direct contact |
| `finder_consent` | BOOLEAN | Yes |  | Whether the finder agreed to direct contact |
| `mediation_requested_by` | INT | No | FK → users | User who asked the Leader to mediate |
| `mediation_requested_at` | DATETIME | No |  | Date and time mediation was asked |
| `status` | VARCHAR(10) | Yes |  | Open or resolved |
| `resolved_at` | DATETIME | No |  | Date and time resolved |
| `resolved_by` | INT | No | FK → users | User who resolved it |
| `resolution_note` | TEXT | No |  | Note on the resolution |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |

### Table 34. lost_pet_coordination_messages

Private messages between the owner and the finder.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `message_id` | INT | Yes | PK | Unique ID of the message (numbered automatically) |
| `coordination_id` | INT | Yes | FK → lost_pet_coordinations | Arrangement the message belongs to |
| `sender_id` | INT | No | FK → users | User who sent it |
| `message_text` | TEXT | Yes |  | Text of the message |
| `sent_at` | DATETIME | Yes |  | Date and time sent |
| `is_read` | BOOLEAN | Yes |  | Whether it was read |
| `client_request_id` | VARCHAR(64) | No | UQ | Code that prevents a repeated message |

### Table 35. ownership_claims

Claims of residents that a found animal is theirs.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `claim_id` | INT | Yes | PK | Unique ID of the claim (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | Found animal report |
| `alert_id` | INT | No | FK → lost_pet_alerts | Found animal notice |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `claimant_user_id` | INT | No | FK → users | Resident who claims |
| `claimed_pet_id` | INT | No | FK → pets | Registered pet claimed |
| `statement` | TEXT | Yes |  | Statement of the claimant |
| `evidence` | JSON | No |  | Kinds of proof the claimant can show |
| `evidence_urls` | JSON | No |  | Links to uploaded proof |
| `status` | VARCHAR(16) | Yes |  | State of the claim |
| `review_note` | TEXT | No |  | Note of the reviewer |
| `reviewed_by` | INT | No | FK → users | User who reviewed it |
| `reviewed_at` | DATETIME | No |  | Date and time of review |
| `submitted_at` | DATETIME | Yes |  | Date and time submitted |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |

## 6. Matching

### Table 36. lost_found_matches

Possible matches between a lost pet report and a found animal report.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `match_id` | INT | Yes | PK | Unique ID of the match (numbered automatically) |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `lost_report_id` | INT | Yes | FK → reports | Lost pet report |
| `found_report_id` | INT | Yes | FK → reports | Found animal report |
| `score` | INT | Yes |  | Similarity score from 0 to 100 (not a probability) |
| `level` | VARCHAR(10) | Yes |  | Strength of the match |
| `reasons` | JSON | No |  | Reasons that support the match |
| `status` | VARCHAR(12) | Yes |  | State of the review |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `decided_by` | INT | No | FK → users | User who decided |
| `decided_at` | DATETIME | No |  | Date and time of the decision |
| `link_id` | INT | No |  | Case link created on confirmation |
| `coordination_id` | INT | No |  | Owner and finder arrangement created on confirmation |
| `analysis` | JSON | No |  | Detailed comparison of each attribute |
| `algorithm` | VARCHAR(40) | No |  | Version of the scoring method |
| `history` | JSON | No |  | Earlier results of the match |
| `visual` | JSON | No |  | Stored AI photo comparison |
| `review_note` | TEXT | No |  | Note of the reviewer |

### Table 37. report_matches

Possible matches of a report with a pet or another report.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `match_id` | INT | Yes | PK | Unique ID of the match (numbered automatically) |
| `source_report_id` | INT | Yes | FK → reports | Report being matched |
| `matched_report_id` | INT | No | FK → reports | Matching report, if any |
| `matched_pet_id` | INT | No | FK → pets | Matching registered pet, if any |
| `similarity_score` | INT | Yes |  | Similarity score from 0 to 100 |
| `status` | VARCHAR(50) | Yes |  | State of the match |
| `ai_explanation` | TEXT | No |  | Explanation of the match |
| `ai_evidence` | JSON | No |  | Details used for the score |
| `owner_confirmation_status` | VARCHAR(50) | Yes |  | Answer of the pet owner |
| `owner_notes` | TEXT | No |  | Notes of the pet owner |
| `owner_dispute_count` | INT | Yes |  | Times the owner asked for another review |
| `covered_by_match_id` | INT | No |  | Confirmed match that already covers this one |
| `owner_verification_requested_at` | DATETIME | No |  | Date and time the owner was asked to check |
| `owner_verification_requested_by` | INT | No |  | User who asked |
| `owner_verification_note` | TEXT | No |  | Note sent to the owner |
| `owner_verification_answer` | VARCHAR(10) | No |  | Owner's answer (yes, no or unsure) |
| `owner_verification_answer_note` | TEXT | No |  | Note with the answer |
| `owner_verification_answered_at` | DATETIME | No |  | Date and time of the answer |
| `reviewed_by` | INT | No | FK → users | User who reviewed the match |
| `reviewer_role` | VARCHAR(50) | No |  | Role of the reviewer |
| `verification_notes` | TEXT | No |  | Notes on the verification |
| `verified_at` | DATETIME | No |  | Date and time of verification |
| `created_at` | DATETIME | No |  | Date and time the record was created |
| `updated_at` | DATETIME | No |  | Date and time the record was last changed |

### Table 38. manual_match_decisions

Record of each matching decision made by staff.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `decision_id` | INT | Yes | PK | Unique ID of the decision (numbered automatically) |
| `match_id` | INT | No | FK → report_matches | Related match |
| `report_a_id` | INT | Yes |  | First report compared |
| `report_b_id` | INT | No |  | Second report compared, if any |
| `pet_id` | INT | No |  | Pet compared, if any |
| `decision` | VARCHAR(30) | Yes |  | Decision made |
| `previous_status` | VARCHAR(50) | No |  | State before the decision |
| `notes` | TEXT | Yes |  | Notes of the decision |
| `staff_id` | INT | No | FK → users | Staff member who decided |
| `staff_role` | VARCHAR(50) | No |  | Role of the staff member |
| `linked_case_id` | INT | No |  | Case the reports were linked to |
| `ai_state` | VARCHAR(30) | No |  | State of the AI service at that time |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |

### Table 39. leader_identity_verifications

Identity of an animal verified by the Leader. Reserved: not used by the current screens.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `verification_id` | INT | Yes | PK | Unique ID of the verification (numbered automatically) |
| `match_id` | INT | Yes | FK → report_matches, UQ | Related match |
| `report_id` | INT | Yes | FK → reports | Related report |
| `pet_id` | INT | Yes | FK → pets | Pet identified |
| `leader_id` | INT | No | FK → users | Leader who verified |
| `method` | VARCHAR(50) | Yes |  | How it was verified |
| `reason` | TEXT | Yes |  | Reason for the decision |
| `trigger` | VARCHAR(30) | Yes |  | Why the owner's answer could not settle it |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |

### Table 40. pet_match_confirmation_requests

Requests asking an owner whether a reported animal is their pet.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `request_id` | INT | Yes | PK | Unique ID of the request (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | Reported animal |
| `pet_id` | INT | Yes | FK → pets | Registered pet |
| `owner_id` | INT | No | FK → users | Owner who was asked |
| `requested_by` | INT | No | FK → users | Staff member who asked |
| `requested_at` | DATETIME | Yes |  | Date and time asked |
| `staff_message` | TEXT | No |  | Message sent to the owner |
| `status` | VARCHAR(40) | Yes |  | State of the request |
| `owner_response` | VARCHAR(10) | No |  | Owner's answer (yes or no) |
| `owner_note` | TEXT | No |  | Owner's note |
| `owner_response_at` | DATETIME | No |  | Date and time of the answer |
| `cancelled_by` | INT | No | FK → users | User who cancelled it |
| `cancelled_at` | DATETIME | No |  | Date and time cancelled |
| `cancel_reason` | TEXT | No |  | Reason for cancelling |
| `final_decision` | VARCHAR(30) | No |  | Final decision of the staff |
| `final_by` | INT | No | FK → users | Staff member who made the final decision |
| `final_at` | DATETIME | No |  | Date and time of the final decision |
| `match_id` | INT | No | FK → report_matches | Related match |
| `thread_id` | INT | No |  | Conversation with the owner |
| `follow_up_count` | INT | Yes |  | Number of follow-up messages |
| `last_follow_up_at` | DATETIME | No |  | Date and time of the last follow-up |
| `events` | JSON | No |  | History of the request |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |

## 7. Case work: referrals, follow-ups and alerts

### Table 41. referrals

Referrals of a case to outside organisations.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `referral_id` | INT | Yes | PK | Unique ID of the referral (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | Referred case |
| `barangay_id` | INT | No | FK → barangays | Related location record, if any |
| `referred_by` | INT | No | FK → users | User who made the referral |
| `referred_at` | DATETIME | Yes |  | Date and time referred |
| `reason` | TEXT | Yes |  | Reason for the referral |
| `reference_no` | VARCHAR(100) | No |  | Reference number |
| `contact_method` | VARCHAR(20) | Yes |  | How the organisation was contacted |
| `final_outcome` | VARCHAR(20) | No |  | Final outcome reported |
| `outcome_date` | DATE | No |  | Date of the outcome |
| `outcome_note` | TEXT | No |  | Note on the outcome |
| `outcome_recorded_by` | INT | No | FK → users | User who recorded the outcome |
| `outcome_recorded_at` | DATETIME | No |  | Date and time it was recorded |
| `org_type` | VARCHAR(20) | No |  | Kind of organisation |
| `org_name` | VARCHAR(150) | No |  | Name of the organisation |
| `contact_person` | VARCHAR(150) | No |  | Contact person |
| `contact_detail` | VARCHAR(255) | No |  | Contact information |
| `is_urgent` | BOOLEAN | Yes |  | Whether the referral is urgent |
| `referral_status` | VARCHAR(20) | No |  | Progress of the referral |
| `status_updated_at` | DATETIME | No |  | Date and time of the last status change |
| `status_updated_by` | INT | No | FK → users | User who changed the status |
| `external_outcome` | TEXT | No |  | What the organisation reports it did |
| `remaining_follow_up` | TEXT | No |  | What the subdivision still has to do |
| `follow_up_at` | DATETIME | No |  | Date and time of the next follow-up |
| `priority_level` | VARCHAR(20) | No |  | Priority of the referral |
| `supporting_documents` | TEXT | No |  | Attached documents |
| `additional_notes` | TEXT | No |  | Other notes |
| `assistance_provided` | TEXT | No |  | Help given by the organisation |
| `actions_completed` | TEXT | No |  | Actions completed |

### Table 42. referral_updates

Updates recorded on a referral.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `update_id` | INT | Yes | PK | Unique ID of the update (numbered automatically) |
| `referral_id` | INT | Yes | FK → referrals | Referral updated |
| `update_type` | VARCHAR(20) | Yes |  | Kind of update |
| `source` | VARCHAR(20) | Yes |  | Source of the information |
| `update_date` | DATE | Yes |  | Date of the update |
| `note` | TEXT | No |  | Content of the update |
| `evidence_url` | VARCHAR(500) | No |  | Link to evidence |
| `status_after` | VARCHAR(20) | No |  | Referral status after the update |
| `responder_name` | VARCHAR(150) | No |  | Name of the responder |
| `assistance_provided` | TEXT | No |  | Help given |
| `progress_notes` | TEXT | No |  | Notes on progress |
| `follow_up_instructions` | TEXT | No |  | Instructions for follow-up |
| `additional_notes` | TEXT | No |  | Other notes |
| `supporting_documents` | TEXT | No |  | Attached documents |
| `recorded_by` | INT | No | FK → users | User who recorded it |
| `recorded_at` | DATETIME | Yes |  | Date and time recorded |

### Table 43. case_followups

Follow-up tasks of a case.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `followup_id` | INT | Yes | PK | Unique ID of the follow-up (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | Case |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `kind` | VARCHAR(20) | Yes |  | Kind of follow-up |
| `title` | VARCHAR(200) | Yes |  | Title of the task |
| `notes` | TEXT | No |  | Notes |
| `due_at` | DATETIME | No |  | Due date and time |
| `status` | VARCHAR(12) | Yes |  | pending, done or cancelled |
| `referral_id` | INT | No | FK → referrals | Related referral |
| `created_by` | INT | No | FK → users | User who created it |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `completed_at` | DATETIME | No |  | Date and time completed |
| `completed_by` | INT | No | FK → users | User who completed it |
| `completion_note` | TEXT | No |  | Note on completion |
| `cancel_reason` | VARCHAR(255) | No |  | Why it was cancelled |

### Table 44. case_contact_logs

Contacts made about a case.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `log_id` | INT | Yes | PK | Unique ID of the entry (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | Case |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `method` | VARCHAR(12) | Yes |  | How the contact was made |
| `with_whom` | VARCHAR(200) | Yes |  | Person contacted |
| `summary` | TEXT | Yes |  | What was discussed |
| `outcome` | VARCHAR(20) | Yes |  | Result of the contact |
| `contact_at` | DATETIME | Yes |  | Date and time of the contact |
| `logged_by` | INT | No | FK → users | User who recorded it |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |

### Table 45. case_alerts

Notification alerts a Leader schedules for a lost or found case.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `alert_id` | INT | Yes | PK | Unique ID of the alert (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | Case of the alert |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `title` | VARCHAR(80) | Yes |  | Title of the notification |
| `message` | VARCHAR(300) | Yes |  | Message of the notification |
| `include_photo` | BOOLEAN | Yes |  | Whether the animal's photo is included |
| `destination` | VARCHAR(12) | Yes |  | Page opened when tapped |
| `audience` | VARCHAR(10) | Yes |  | Who receives it |
| `mode` | VARCHAR(8) | Yes |  | Send now, later or repeatedly |
| `repeat_kind` | VARCHAR(8) | No |  | How it repeats |
| `every_minutes` | INT | No |  | Minutes between repeats |
| `times_of_day` | VARCHAR(120) | No |  | Times of day to send |
| `start_at` | DATETIME | Yes |  | Date and time to start |
| `end_kind` | VARCHAR(10) | No |  | What ends the repetition |
| `end_at` | DATETIME | No |  | Date and time it ends |
| `max_sends` | INT | No |  | Highest number of sends |
| `status` | VARCHAR(10) | Yes |  | State of the alert |
| `next_send_at` | DATETIME | No |  | Date and time of the next send |
| `sends_done` | INT | Yes |  | Number of sends made |
| `stop_reason` | VARCHAR(255) | No |  | Why it stopped |
| `client_request_id` | VARCHAR(64) | No | UQ | Code that prevents a repeated submission |
| `created_by` | INT | No | FK → users | User who created it |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |
| `stopped_at` | DATETIME | No |  | Date and time stopped |
| `stopped_by` | INT | No | FK → users | User who stopped it |

### Table 46. case_alert_sends

Each time a scheduled alert was sent.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `send_id` | INT | Yes | PK | Unique ID of the send (numbered automatically) |
| `alert_id` | INT | Yes | FK → case_alerts | Alert sent |
| `slot_at` | DATETIME | Yes |  | Planned date and time |
| `status` | VARCHAR(10) | Yes |  | Result of the send |
| `recipients` | INT | Yes |  | Number of recipients |
| `skipped_before` | INT | Yes |  | Number of earlier planned sends that were skipped |
| `sent_at` | DATETIME | Yes |  | Date and time sent |

## 8. Complaints, enforcement and warning letters

### Table 47. complaint_respondents

People confirmed as responsible for an animal.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `respondent_id` | INT | Yes | PK | Unique ID of the person (numbered automatically) |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `user_id` | INT | No | FK → users | Resident account, if any |
| `name` | VARCHAR(150) | Yes |  | Name of the person |
| `address` | VARCHAR(255) | Yes |  | House address |
| `created_by` | INT | No | FK → users | User who recorded the person |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |

### Table 48. complaint_findings

The Leader's findings on an animal complaint.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `report_id` | INT | Yes | PK, FK → reports | Complaint report |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `policy_id` | VARCHAR(60) | No |  | Subdivision rule that was broken |
| `policy_title` | VARCHAR(200) | No |  | Title of the rule |
| `policy_reference` | VARCHAR(200) | No |  | Reference of the rule |
| `no_rule` | BOOLEAN | Yes |  | Whether no rule applies |
| `respondent_id` | INT | No | FK → complaint_respondents | Person responsible |
| `respondent_evidence` | JSON | No |  | Evidence for naming the person |
| `respondent_note` | TEXT | No |  | Note on the person |
| `respondent_by` | INT | No | FK → users | User who named the person |
| `respondent_at` | DATETIME | No |  | Date and time named |
| `check_note` | TEXT | No |  | Note on what was checked |
| `check_by` | INT | No | FK → users | User who checked |
| `check_at` | DATETIME | No |  | Date and time checked |
| `ruled_out` | JSON | No |  | People or pets ruled out |
| `separate_from_report_id` | INT | No | FK → reports | Report it was judged separate from |
| `separate_by` | INT | No | FK → users | User who judged it |
| `separate_at` | DATETIME | No |  | Date and time of that judgement |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |

### Table 49. complaint_offenses

Counted offenses of a person under a rule.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `offense_id` | INT | Yes | PK | Unique ID of the offense (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | Complaint report |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `respondent_id` | INT | Yes | FK → complaint_respondents | Person responsible |
| `policy_id` | VARCHAR(60) | Yes |  | Rule broken |
| `policy_title` | VARCHAR(200) | Yes |  | Title of the rule |
| `policy_reference` | VARCHAR(200) | No |  | Reference of the rule |
| `counted` | BOOLEAN | Yes |  | Whether it counts as an offense |
| `offense_number` | INT | No |  | First, second or later offense |
| `incident_at` | DATETIME | Yes |  | Date and time of the incident |
| `note` | TEXT | No |  | Reason or note |
| `confirmed_by` | INT | No | FK → users | User who confirmed it |
| `confirmed_at` | DATETIME | Yes |  | Date and time confirmed |
| `voided_at` | DATETIME | No |  | Date and time it was cancelled |
| `voided_by` | INT | No | FK → users | User who cancelled it |
| `void_reason` | TEXT | No |  | Reason for cancelling |

### Table 50. enforcement_steps

Actions the rule requires for a counted offense.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `step_id` | INT | Yes | PK | Unique ID of the step (numbered automatically) |
| `offense_id` | INT | Yes | FK → complaint_offenses | Offense |
| `report_id` | INT | Yes | FK → reports | Complaint report |
| `kind` | VARCHAR(20) | Yes |  | Kind of step (warning, summons, fine or meeting) |
| `state` | VARCHAR(20) | Yes |  | Progress of the step |
| `due_at` | DATETIME | No |  | Due date and time |
| `details` | JSON | No |  | Current details of the step |
| `referral_id` | INT | No | FK → referrals | Related referral |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |

### Table 51. enforcement_step_events

Events recorded on an enforcement step.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `event_id` | INT | Yes | PK | Unique ID of the event (numbered automatically) |
| `step_id` | INT | Yes | FK → enforcement_steps | Enforcement step |
| `report_id` | INT | Yes | FK → reports | Complaint report |
| `kind` | VARCHAR(30) | Yes |  | Kind of event |
| `occurred_at` | DATETIME | Yes |  | Date and time it happened |
| `details` | JSON | No |  | Details of the event |
| `recorded_by` | INT | No | FK → users | User who recorded it |
| `recorded_at` | DATETIME | Yes |  | Date and time recorded |
| `client_request_id` | VARCHAR(64) | No | UQ | Code that prevents a repeated entry |

### Table 52. owner_warnings

Official warnings issued to pet owners.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `warning_id` | INT | Yes | PK | Unique ID of the warning (numbered automatically) |
| `user_id` | INT | Yes | FK → users | Person warned |
| `pet_id` | INT | No | FK → pets | Pet concerned |
| `report_id` | INT | No | FK → reports | Related report |
| `issued_by` | INT | Yes | FK → users | Officer who issued it |
| `warning_level` | ENUM | Yes |  | Level of the warning. Allowed values: Notice, 1st Warning, 2nd Warning, Final Notice / Escalation |
| `violation_type` | ENUM | Yes |  | Kind of violation. Allowed values: Free-Roaming Unleashed, Nuisance / Aggressive Behavior, Overdue Vaccination, Repeated Impoundment Retrieval, Other |
| `description` | TEXT | Yes |  | Description of the violation |
| `fine_amount` | DECIMAL(10,2) | No |  | Amount of the fine recorded |
| `status` | ENUM | Yes |  | State of the warning. Allowed values: Pending, Acknowledged, Appealed, Resolved |
| `acknowledged_at` | TIMESTAMP | No |  | Date and time acknowledged |
| `policy_id` | VARCHAR(60) | No |  | Rule applied |
| `policy_title` | VARCHAR(200) | No |  | Title of the rule |
| `policy_reference` | VARCHAR(200) | No |  | Reference of the rule |
| `observation_days` | INT | No |  | Observation period in days |
| `follow_up_at` | DATETIME | No |  | Follow-up date and time |
| `warning_category` | VARCHAR(120) | No |  | Category of the warning |
| `warning_subject` | VARCHAR(255) | No |  | Subject of the warning |
| `additional_details` | TEXT | No |  | Other details |
| `supporting_documents` | TEXT | No |  | Attached documents |
| `admin_notes` | TEXT | No |  | Notes of the office |
| `workflow_status` | VARCHAR(40) | No |  | Progress of the warning |
| `owner_response` | TEXT | No |  | Owner's reply |
| `owner_responded_at` | DATETIME | No |  | Date and time of the reply |
| `thread_id` | INT | No |  | Conversation about the warning |
| `client_request_id` | VARCHAR(64) | No |  | Code that prevents a repeated submission |
| `created_at` | TIMESTAMP | No |  | Date and time the record was created |
| `updated_at` | TIMESTAMP | No |  | Date and time the record was last changed |

### Table 53. warning_letter_templates

Warning letter templates of a subdivision.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `template_id` | INT | Yes | PK | Unique ID of the template (numbered automatically) |
| `subdivision_id` | INT | No | FK → subdivisions | Subdivision the record belongs to |
| `name` | VARCHAR(150) | Yes |  | Name of the template |
| `description` | VARCHAR(500) | No |  | Description |
| `warning_level` | VARCHAR(50) | No |  | Warning level it applies to |
| `source_type` | VARCHAR(20) | Yes |  | Typed in the editor or imported from a Word file |
| `status` | VARCHAR(20) | Yes |  | Active or archived |
| `is_default` | BOOLEAN | Yes |  | Whether it is the default template |
| `current_version_id` | INT | No |  | Version now in use |
| `created_by` | INT | No | FK → users | User who created it |
| `updated_by` | INT | No | FK → users | User who last changed it |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |

### Table 54. warning_letter_template_versions

Saved versions of each letter template.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `version_id` | INT | Yes | PK | Unique ID of the version (numbered automatically) |
| `template_id` | INT | Yes | FK → warning_letter_templates | Template |
| `version_number` | INT | Yes |  | Version number |
| `subject_template` | VARCHAR(255) | Yes |  | Subject text with placeholders |
| `body_template` | LONGTEXT | Yes |  | Body text with placeholders |
| `html_template` | LONGTEXT | No |  | Formatted version of the letter |
| `source_filename` | VARCHAR(255) | No |  | Name of the imported file |
| `source_docx_bytes` | LONGBLOB | No |  | Imported Word file |
| `placeholders_used` | JSON | No |  | Placeholders found in the template |
| `change_note` | VARCHAR(500) | No |  | Note on the change |
| `created_by` | INT | No | FK → users | User who created the version |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |

### Table 55. generated_warning_letters

Warning letters as they were issued.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `letter_id` | INT | Yes | PK | Unique ID of the letter (numbered automatically) |
| `warning_reference` | VARCHAR(40) | Yes | UQ | Reference number of the warning |
| `subdivision_id` | INT | No | FK → subdivisions | Subdivision the record belongs to |
| `warning_id` | INT | No | FK → owner_warnings | Related warning |
| `complaint_step_id` | INT | No | FK → enforcement_steps | Related enforcement step |
| `report_id` | INT | No | FK → reports | Related report |
| `case_reference` | VARCHAR(40) | Yes |  | Reference number of the case |
| `recipient_user_id` | INT | No | FK → users | Account of the recipient |
| `recipient_name` | VARCHAR(150) | Yes |  | Name of the recipient |
| `recipient_address` | VARCHAR(255) | No |  | Address of the recipient |
| `pet_id` | INT | No | FK → pets | Pet concerned |
| `pet_name` | VARCHAR(150) | No |  | Name of the pet |
| `pet_type` | VARCHAR(50) | No |  | Kind of animal |
| `warning_level` | VARCHAR(50) | Yes |  | Level of the warning |
| `policy_id` | VARCHAR(60) | No |  | Rule applied |
| `policy_reference` | VARCHAR(200) | No |  | Reference of the rule |
| `template_id` | INT | No | FK → warning_letter_templates | Template used |
| `template_name` | VARCHAR(150) | Yes |  | Name of the template |
| `template_version_id` | INT | No | FK → warning_letter_template_versions | Version used |
| `template_version_number` | INT | Yes |  | Version number |
| `rendered_subject` | VARCHAR(255) | Yes |  | Final subject |
| `rendered_body` | LONGTEXT | Yes |  | Final text |
| `rendered_html` | LONGTEXT | Yes |  | Final formatted letter |
| `placeholders_json` | JSON | No |  | Values placed into the template |
| `issued_by` | INT | No | FK → users | Officer who issued it |
| `issued_by_name` | VARCHAR(150) | Yes |  | Name of the officer |
| `issued_at` | DATETIME | Yes |  | Date and time issued |
| `notification_id` | INT | No | FK → notifications | Notification sent for the letter |
| `notification_status` | VARCHAR(30) | Yes |  | Delivery state of the notification |
| `notification_error` | VARCHAR(500) | No |  | Delivery error |
| `notification_created_at` | DATETIME | No |  | Date and time the notification was made |
| `notification_sent_at` | DATETIME | No |  | Date and time it was sent |
| `viewed_at` | DATETIME | No |  | Date and time the recipient opened the letter |
| `retry_count` | INT | Yes |  | Number of resend attempts |
| `last_retry_at` | DATETIME | No |  | Date and time of the last attempt |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |
| `updated_at` | DATETIME | Yes |  | Date and time the record was last changed |

## 9. Owner observation follow-up

### Table 56. owner_followups

Observation periods given to pet owners.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `followup_id` | INT | Yes | PK | Unique ID of the observation (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | Related report |
| `pet_id` | INT | No | FK → pets | Pet under observation |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `leader_id` | INT | Yes | FK → users | Leader handling it |
| `owner_id` | INT | No | FK → users | Owner's account |
| `owner_name` | VARCHAR(150) | No |  | Owner's name |
| `owner_phone` | VARCHAR(50) | No |  | Owner's phone number |
| `owner_address` | VARCHAR(255) | No |  | Owner's address |
| `status` | ENUM | Yes |  | State of the observation. Allowed values: observing, complied, closed, escalated, cancelled |
| `due_at` | DATETIME | Yes |  | Date and time it is due |
| `duration_days` | INT | Yes |  | Length in days |
| `notes` | TEXT | No |  | Notes |
| `is_extended` | BOOLEAN | Yes |  | Whether it was extended |
| `extended_at` | DATETIME | No |  | Date and time extended |
| `extended_by` | INT | No | FK → users | User who extended it |
| `extension_reason` | TEXT | No |  | Reason for the extension |
| `extension_days` | INT | No |  | Days added |
| `compliance_notes` | TEXT | No |  | Notes on compliance |
| `closed_at` | DATETIME | No |  | Date and time closed |
| `closed_by` | INT | No | FK → users | User who closed it |
| `close_reason` | TEXT | No |  | Reason for closing |
| `owner_acknowledged_at` | DATETIME | No |  | Date and time the owner acknowledged it |
| `owner_acknowledgement_method` | VARCHAR(50) | No |  | How the owner acknowledged it |
| `owner_notes` | TEXT | No |  | Notes of the owner |
| `owner_photo_url` | VARCHAR(255) | No |  | Photo sent by the owner |
| `owner_photo_submitted_at` | DATETIME | No |  | Date and time of that photo |
| `reminder_sent_at` | DATETIME | No |  | Date and time a reminder was sent |
| `due_notice_sent_at` | DATETIME | No |  | Date and time the due notice was sent |
| `update_reminder_sent_at` | DATETIME | No |  | Date and time the update reminder was sent |
| `created_at` | DATETIME | No |  | Date and time the record was created |
| `updated_at` | DATETIME | No |  | Date and time the record was last changed |

### Table 57. followup_contact_logs

Monitoring and contact records of an observation. Reserved: not used by the current screens.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `contact_log_id` | INT | Yes | PK | Unique ID of the record (numbered automatically) |
| `followup_id` | INT | Yes | FK → owner_followups | Observation |
| `logged_by` | INT | Yes | FK → users | User who recorded it |
| `contact_type` | ENUM | Yes |  | Kind of contact. Allowed values: Phone Call, In-Person Visit, SMS, Verbal Warning, Other |
| `contact_date` | DATETIME | Yes |  | Date of the contact |
| `notes` | TEXT | Yes |  | Notes |
| `created_at` | DATETIME | No |  | Date and time the record was created |
| `report_id` | INT | No | FK → reports | Related report |
| `pet_id` | INT | No | FK → pets | Pet |
| `inspection_method` | VARCHAR(50) | No |  | How the check was done |
| `inspection_outcome` | VARCHAR(50) | No |  | Result of the check |
| `client_request_id` | VARCHAR(64) | No | UQ | Code that prevents a repeated entry |

### Table 58. followup_repeated_incidents

New incidents logged during an observation. Reserved: not used by the current screens.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `incident_id` | INT | Yes | PK | Unique ID of the entry (numbered automatically) |
| `followup_id` | INT | Yes | FK → owner_followups | Observation |
| `report_id` | INT | Yes | FK → reports | New incident report |
| `pet_id` | INT | No | FK → pets | Pet |
| `logged_by` | INT | No | FK → users | Leader who recorded it |
| `notes` | TEXT | Yes |  | Notes |
| `incident_date` | DATETIME | No |  | Date of the incident |
| `created_at` | DATETIME | No |  | Date and time the record was created |

### Table 59. owner_observation_updates

Compliance updates sent by the pet owner. Reserved: not used by the current screens.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `update_id` | INT | Yes | PK | Unique ID of the update (numbered automatically) |
| `followup_id` | INT | Yes | FK → owner_followups | Observation |
| `report_id` | INT | Yes | FK → reports | Related report |
| `pet_id` | INT | No | FK → pets | Pet |
| `owner_user_id` | INT | Yes | FK → users | Owner who sent it |
| `compliance_status` | VARCHAR(30) | Yes |  | Progress reported by the owner |
| `owner_remarks` | TEXT | Yes |  | Remarks of the owner |
| `client_request_id` | VARCHAR(64) | No | UQ | Code that prevents a repeated submission |
| `submitted_at` | DATETIME | Yes |  | Date and time sent |
| `reviewed_at` | DATETIME | No |  | Date and time reviewed |
| `reviewed_by` | INT | No | FK → users | User who reviewed it |
| `review_remarks` | TEXT | No |  | Remarks of the reviewer |
| `created_at` | DATETIME | No |  | Date and time the record was created |
| `updated_at` | DATETIME | No |  | Date and time the record was last changed |

### Table 60. owner_observation_update_photos

Photos attached to an owner's update. Reserved: not used by the current screens.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `photo_id` | INT | Yes | PK | Unique ID of the photo (numbered automatically) |
| `update_id` | INT | Yes | FK → owner_observation_updates | Update the photo belongs to |
| `photo_url` | VARCHAR(500) | Yes |  | Link to the photo |
| `created_at` | DATETIME | No |  | Date and time the record was created |

## 10. Messaging and chat

### Table 61. case_message_threads

Conversations between residents and the subdivision office.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `thread_id` | INT | Yes | PK | Unique ID of the conversation (numbered automatically) |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `kind` | VARCHAR(8) | Yes |  | Direct, bridge (owner and finder) or general |
| `report_id` | INT | No | FK → reports | Report discussed, if any |
| `related_report_id` | INT | No | FK → reports | Second report, for a bridge conversation |
| `match_id` | INT | No |  | Match it was opened for |
| `link_id` | INT | No |  | Case link it was opened for |
| `subject` | VARCHAR(160) | No |  | Subject of the conversation |
| `status` | VARCHAR(8) | Yes |  | Open or closed |
| `closed_at` | DATETIME | No |  | Date and time closed |
| `closed_by` | INT | No | FK → users | User who closed it |
| `close_reason` | TEXT | No |  | Reason for closing |
| `close_trigger` | VARCHAR(20) | No |  | Event that closed it |
| `created_by` | INT | No | FK → users | User who started it |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |

### Table 62. case_message_members

People taking part in a conversation.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `member_id` | INT | Yes | PK | Unique ID of the membership (numbered automatically) |
| `thread_id` | INT | Yes | FK → case_message_threads | Conversation |
| `user_id` | INT | Yes | FK → users | User |
| `role` | VARCHAR(10) | Yes |  | Role in the conversation |
| `report_id` | INT | No |  | Report the member speaks for |
| `last_read_message_id` | INT | Yes |  | Last message read |
| `last_delivered_message_id` | INT | Yes |  | Last message delivered |
| `joined_at` | DATETIME | Yes |  | Date and time joined |

### Table 63. case_messages

Messages in a conversation.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `message_id` | INT | Yes | PK | Unique ID of the message (numbered automatically) |
| `thread_id` | INT | Yes | FK → case_message_threads | Conversation |
| `sender_id` | INT | No | FK → users | Sender (empty for a system message) |
| `kind` | VARCHAR(8) | Yes |  | Message or system notice |
| `body` | TEXT | Yes |  | Text of the message |
| `client_request_id` | VARCHAR(64) | No | UQ | Code that prevents a repeated message |
| `created_at` | DATETIME | Yes |  | Date and time the record was created |

### Table 64. chat_threads

Chat threads about reports and direct matches.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `thread_id` | INT | Yes | PK | Unique ID of the thread (numbered automatically) |
| `thread_type` | ENUM | Yes |  | Kind of thread. Allowed values: Report, Direct |
| `related_id` | INT | No |  | ID of the related report or match |
| `created_by` | INT | Yes | FK → users | User who started it |
| `recipient_id` | INT | Yes | FK → users | User receiving it |
| `title` | VARCHAR(255) | No |  | Title of the thread |
| `is_closed` | BOOLEAN | Yes |  | Whether it is closed |
| `created_at` | TIMESTAMP | No |  | Date and time the record was created |
| `updated_at` | TIMESTAMP | No |  | Date and time the record was last changed |

### Table 65. chat_messages

Messages of a chat thread.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `message_id` | INT | Yes | PK | Unique ID of the message (numbered automatically) |
| `thread_id` | INT | Yes | FK → chat_threads | Chat thread |
| `sender_id` | INT | Yes | FK → users | Sender |
| `message_text` | TEXT | Yes |  | Text of the message |
| `media_url` | VARCHAR(255) | No |  | Link to an attached file |
| `is_read` | BOOLEAN | Yes |  | Whether it was read |
| `is_system` | BOOLEAN | Yes |  | Whether the system wrote it |
| `sent_at` | TIMESTAMP | No |  | Date and time sent |

## 11. Announcements and notifications

### Table 66. announcement_categories

Kinds of announcements.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `category_id` | INT | Yes | PK | Unique ID of the category (numbered automatically) |
| `category_name` | VARCHAR(100) | Yes | UQ | Name of the category |
| `description` | TEXT | No |  | Description |
| `created_at` | DATETIME | No |  | Date and time the record was created |

### Table 67. announcements

Announcements and advisories posted to residents.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `announcement_id` | INT | Yes | PK | Unique ID of the announcement (numbered automatically) |
| `subdivision_id` | INT | No | FK → subdivisions | Subdivision the record belongs to |
| `created_by` | INT | Yes | FK → users | User who posted it |
| `category_id` | INT | No | FK → announcement_categories | Category |
| `title` | VARCHAR(255) | Yes |  | Title |
| `content` | TEXT | Yes |  | Full text |
| `visibility` | ENUM | No |  | Who can see it. Allowed values: Public, Subdivision Only, Barangay Only |
| `priority_level` | ENUM | No |  | Importance. Allowed values: Low, Normal, High, Emergency |
| `status` | ENUM | No |  | State of the announcement. Allowed values: Draft, Published, Archived |
| `published_at` | TIMESTAMP | No |  | Date and time published |
| `expires_at` | TIMESTAMP | No |  | Date and time it expires |
| `created_at` | TIMESTAMP | No |  | Date and time the record was created |
| `updated_at` | TIMESTAMP | No |  | Date and time the record was last changed |
| `cover_image` | VARCHAR(255) | No |  | Link to the cover image |

### Table 68. announcement_media

Files attached to announcements.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `media_id` | INT | Yes | PK | Unique ID of the file (numbered automatically) |
| `announcement_id` | INT | Yes | FK → announcements | Announcement |
| `file_url` | VARCHAR(255) | Yes |  | Link to the file |
| `media_type` | ENUM | Yes |  | Kind of file. Allowed values: Image, Video, Document |
| `created_at` | TIMESTAMP | No |  | Date and time the record was created |
| `caption` | TEXT | No |  | Caption |
| `uploaded_at` | DATETIME | No |  | Date and time of upload |

### Table 69. notifications

Notifications shown inside the app.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `notification_id` | INT | Yes | PK | Unique ID of the notification (numbered automatically) |
| `user_id` | INT | Yes | FK → users | Recipient |
| `type` | VARCHAR(50) | Yes |  | Kind of notification |
| `title` | VARCHAR(255) | Yes |  | Title |
| `message` | TEXT | Yes |  | Message |
| `related_id` | INT | No |  | ID of the related record |
| `is_read` | BOOLEAN | No |  | Whether it was read |
| `is_archived` | BOOLEAN | No |  | Whether it was archived |
| `created_at` | TIMESTAMP | No |  | Date and time the record was created |

### Table 70. user_notification_preferences

Notification choices of each user.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `preference_id` | INT | Yes | PK | Unique ID of the setting (numbered automatically) |
| `user_id` | INT | Yes | FK → users, UQ | User |
| `email_reports` | BOOLEAN | Yes |  | E-mail about reports |
| `email_rescues` | BOOLEAN | Yes |  | E-mail about case activity (name kept from an earlier feature) |
| `email_pet_matches` | BOOLEAN | Yes |  | E-mail about pet matches |
| `email_claims` | BOOLEAN | Yes |  | E-mail about claims |
| `email_reminders` | BOOLEAN | Yes |  | E-mail reminders |
| `push_enabled` | BOOLEAN | Yes |  | Whether push notifications are on |
| `push_reports` | BOOLEAN | Yes |  | Push about reports |
| `push_rescues` | BOOLEAN | Yes |  | Push about case activity (name kept from an earlier feature) |
| `push_pet_matches` | BOOLEAN | Yes |  | Push about pet matches |
| `push_claims` | BOOLEAN | Yes |  | Push about claims |
| `push_messages` | BOOLEAN | Yes |  | Push about messages |
| `push_lost_found_alerts` | BOOLEAN | Yes |  | Push for lost and found alerts |
| `push_show_preview` | BOOLEAN | Yes |  | Whether the message text shows on the lock screen |
| `updated_at` | DATETIME | No |  | Date and time the record was last changed |

### Table 71. push_subscriptions

Devices that can receive push notifications.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `subscription_id` | INT | Yes | PK | Unique ID of the device registration (numbered automatically) |
| `user_id` | INT | Yes | FK → users | User of the device |
| `channel` | VARCHAR(20) | Yes |  | Push service used |
| `endpoint` | TEXT | Yes |  | Delivery address of the device |
| `endpoint_hash` | VARCHAR(64) | Yes | UQ | Fingerprint of the address |
| `p256dh` | VARCHAR(255) | No |  | Encryption key of the browser |
| `auth` | VARCHAR(255) | No |  | Authentication value of the browser |
| `user_agent` | VARCHAR(255) | No |  | Browser or app used |
| `created_at` | DATETIME | No |  | Date and time the record was created |
| `last_success_at` | DATETIME | No |  | Date and time of the last successful delivery |
| `revoked_at` | DATETIME | No |  | Date and time it was turned off |

### Table 72. push_deliveries

Each push notification to one device.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `delivery_id` | INT | Yes | PK | Unique ID of the delivery (numbered automatically) |
| `notification_id` | INT | Yes | FK → notifications | Notification |
| `subscription_id` | INT | Yes | FK → push_subscriptions | Device |
| `status` | VARCHAR(20) | Yes |  | queued, sent, failed or skipped |
| `attempts` | INT | Yes |  | Number of tries |
| `next_attempt_at` | DATETIME | No |  | Date and time of the next try |
| `last_error` | VARCHAR(500) | No |  | Last error |
| `sent_at` | DATETIME | No |  | Date and time sent |
| `created_at` | DATETIME | No |  | Date and time the record was created |

### Table 73. email_logs

E-mails sent or waiting to be sent.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `email_id` | INT | Yes | PK | Unique ID of the e-mail (numbered automatically) |
| `user_id` | INT | No | FK → users | User concerned |
| `recipient_email` | VARCHAR(255) | Yes |  | Address it is sent to |
| `template_key` | VARCHAR(100) | Yes |  | Kind of e-mail |
| `subject` | VARCHAR(255) | Yes |  | Subject |
| `status` | ENUM | Yes |  | Delivery state. Allowed values: Pending, Sent, Failed, Simulated, Expired |
| `attempts` | INT | Yes |  | Number of tries |
| `max_attempts` | INT | Yes |  | Highest number of tries |
| `error_message` | TEXT | No |  | Last error |
| `idempotency_key` | VARCHAR(120) | No | UQ | Code that prevents sending the same e-mail twice |
| `related_entity_type` | VARCHAR(50) | No |  | Kind of related record |
| `related_entity_id` | INT | No |  | ID of the related record |
| `text_body` | LONGTEXT | No |  | Plain text content |
| `html_body` | LONGTEXT | No |  | Formatted content |
| `next_attempt_at` | DATETIME | No |  | Date and time of the next try |
| `last_attempt_at` | DATETIME | No |  | Date and time of the last try |
| `created_at` | DATETIME | No |  | Date and time the record was created |
| `sent_at` | DATETIME | No |  | Date and time sent |

## 12. AI and audit

### Table 74. ai_jobs

AI work waiting to run or already run.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `job_id` | INT | Yes | PK | Unique ID of the job (numbered automatically) |
| `kind` | VARCHAR(20) | Yes |  | media, follow-up or backfill |
| `report_id` | INT | Yes |  | Report to process |
| `media_id` | INT | No |  | File to process |
| `payload` | JSON | No |  | Extra information for the job |
| `status` | VARCHAR(20) | Yes |  | queued, running, done or failed |
| `attempts` | INT | Yes |  | Number of tries |
| `max_attempts` | INT | Yes |  | Highest number of tries |
| `error` | TEXT | No |  | Last error |
| `available_at` | DATETIME | Yes |  | Date and time the job may run |
| `locked_by` | VARCHAR(64) | No |  | Worker running the job |
| `started_at` | DATETIME | No |  | Date and time started |
| `finished_at` | DATETIME | No |  | Date and time finished |
| `created_at` | DATETIME | No |  | Date and time the record was created |

### Table 75. ai_vision_comparisons

Stored AI comparisons of two photos.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `pair_key` | VARCHAR(64) | Yes | PK | Unique code of the compared pair |
| `result` | JSON | Yes |  | Result of the comparison |
| `created_at` | DATETIME | No |  | Date and time the record was created |

### Table 76. case_ai_insights

Stored AI Insights of a report.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `insight_id` | INT | Yes | PK | Unique ID of the insight (numbered automatically) |
| `report_id` | INT | Yes | FK → reports | Report |
| `content_hash` | VARCHAR(64) | Yes |  | Code of the report content used |
| `summary` | TEXT | Yes |  | AI summary |
| `suggested_priority` | VARCHAR(10) | Yes |  | Priority suggested (Urgent, High or Normal) |
| `priority_confidence` | VARCHAR(10) | No |  | Confidence in the priority |
| `priority_reason` | TEXT | No |  | Reason for the priority |
| `category_mismatch` | BOOLEAN | Yes |  | Whether the category may be wrong |
| `suggested_category` | VARCHAR(20) | No |  | Category suggested |
| `category_reason` | TEXT | No |  | Reason for that suggestion |
| `evidence_check` | TEXT | No |  | Result of the evidence check |
| `guidance` | TEXT | No |  | Suggested next steps, missing information and recap |
| `model` | VARCHAR(60) | No |  | AI model used |
| `generated_by` | INT | No | FK → users | User who requested it |
| `generated_at` | DATETIME | Yes |  | Date and time made |

### Table 77. analytics_ai_summaries

Stored AI summaries of the analytics page.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `summary_id` | INT | Yes | PK | Unique ID of the summary (numbered automatically) |
| `subdivision_id` | INT | Yes | FK → subdivisions | Subdivision the record belongs to |
| `range_start` | DATE | Yes |  | Start of the period |
| `range_end` | DATE | Yes |  | End of the period |
| `stats_hash` | VARCHAR(64) | Yes |  | Code of the statistics used |
| `trend_summary` | TEXT | Yes |  | Summary of the trend |
| `hotspot_explanation` | TEXT | Yes |  | Explanation of hotspots |
| `repeat_patterns` | TEXT | Yes |  | Repeated complaint patterns |
| `monthly_digest` | TEXT | Yes |  | Short monthly report |
| `model` | VARCHAR(60) | No |  | AI model used |
| `generated_by` | INT | No | FK → users | User who requested it |
| `generated_at` | DATETIME | Yes |  | Date and time made |

### Table 78. audit_logs

Permanent record of who did what.

| Field | Data type | Required | Key | Description |
|---|---|---|---|---|
| `log_id` | INT | Yes | PK | Unique ID of the entry (numbered automatically) |
| `user_id` | INT | No | FK → users | User who acted |
| `action` | VARCHAR(100) | Yes |  | Action done |
| `target_table` | VARCHAR(100) | No |  | Table affected |
| `target_id` | INT | No |  | ID of the affected record |
| `description` | TEXT | No |  | Description of the action |
| `ip_address` | VARCHAR(45) | No |  | Network address of the user |
| `user_agent` | TEXT | No |  | Browser or app used |
| `log_type` | VARCHAR(50) | Yes |  | Kind of log |
| `old_values` | JSON | No |  | Values before the change |
| `new_values` | JSON | No |  | Values after the change |
| `created_at` | TIMESTAMP | No |  | Date and time the record was created |
