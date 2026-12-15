# Appendix I. Data Dictionary

This data dictionary describes the 72 tables used by the current STRAYSAFE system, grouped in the same order as the entity relationship diagrams in Chapter 2 (Figures 2.2a to 2.2j). For each field it gives the data type, the key (PK primary key, FK foreign key, UQ unique), whether the field may be empty (Null), and its meaning. Where a field is limited to fixed values, the allowed values are listed. The structure was extracted from the live database schema.

## 1. Users, Roles and Subdivisions

**Table:** roles  
**Description:** User roles of the system.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| role_id | int | PK | No | Unique identifier of the role. |
| role_name | varchar(50) | UQ | No | Name of the role (for example Citizen or Subdivision Leader). |

**Table:** positions  
**Description:** Positions that an officer may hold.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| position_id | int | PK | No | Unique identifier of the position. |
| position_name | varchar(100) | UQ | No | Name of the position. |

**Table:** barangays  
**Description:** Barangays where the subdivisions are located.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| barangay_id | int | PK | No | Unique identifier of the barangay. |
| barangay_name | varchar(100) | UQ | No | Name of the barangay. |
| city | varchar(100) |  | No | City or municipality. |
| contact_no | varchar(20) |  | Yes | Contact number of the barangay. |
| hq_plus_code | varchar(20) |  | Yes | Plus Code of the barangay hall. |
| hq_lat | decimal(10,8) |  | Yes | Latitude of the barangay hall. |
| hq_lng | decimal(11,8) |  | Yes | Longitude of the barangay hall. |

**Table:** subdivisions  
**Description:** Subdivisions covered by the system.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| subdivision_id | int | PK | No | Unique identifier of the subdivision. |
| barangay_id | int | FK, UQ | No | Barangay the subdivision belongs to. Unique together with subdivision_name. |
| subdivision_name | varchar(100) | UQ | No | Name of the subdivision. Unique together with barangay_id. |
| boundary_polygon | json |  | Yes | Map boundary of the subdivision. |

**Table:** users  
**Description:** Accounts of the people who use the system.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| user_id | int | PK | No | Unique identifier of the account. |
| name | varchar(100) |  | No | Full name of the user. |
| email | varchar(100) | UQ | No | E-mail address used to sign in. |
| password | varchar(255) |  | No | Hashed password (the plain password is not stored). |
| phone | varchar(20) |  | Yes | Contact number. |
| role_id | int | FK | No | Role of the user. |
| position_id | int | FK | Yes | Position of the user, if any. |
| subdivision_id | int | FK | Yes | Subdivision the user belongs to. |
| barangay_id | int | FK | Yes | Barangay where the user lives. |
| is_head_officer | tinyint(1) |  | Yes | Kept from an earlier design and not part of the current roles. |
| address | varchar(255) |  | Yes | Home address. |
| latitude | decimal(10,8) |  | Yes | Latitude of the home location. |
| longitude | decimal(11,8) |  | Yes | Longitude of the home location. |
| profile_picture | varchar(255) |  | Yes | Link to the profile photo. |
| status | enum |  | Yes | Account status. Allowed values: Active, Inactive, Suspended. |
| is_verified | tinyint(1) |  | Yes | Whether the account has been verified. |
| last_login | timestamp |  | Yes | Date and time of the last sign-in. |
| password_changed_at | datetime |  | Yes | Date and time the password was last changed. |
| created_at | timestamp |  | Yes | Date and time the record was created. |
| updated_at | timestamp |  | Yes | Date and time the record was last changed. |

**Table:** coverage_settings  
**Description:** The area where reports are accepted.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| id | int | PK | No | Unique identifier of the setting. |
| subdivision_id | int | FK | Yes | Subdivision the coverage area belongs to. |
| center_label | varchar(100) |  | No | Name of the centre point. |
| center_latitude | decimal(10,8) |  | No | Latitude of the centre point. |
| center_longitude | decimal(11,8) |  | No | Longitude of the centre point. |
| radius_meters | int |  | No | Radius of the coverage area in metres. |
| boundary_polygon | json |  | Yes | Optional drawn boundary of the area. |
| is_active | tinyint(1) |  | No | Whether this coverage setting is in use. |
| updated_at | datetime |  | No | Date and time the record was last changed. |
| updated_by | int | FK | Yes | User who last changed the setting. |

**Table:** landmarks  
**Description:** Known places used on the map and in locations.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| landmark_id | int | PK | No | Unique identifier of the landmark. |
| name | varchar(150) |  | No | Name of the landmark. |
| category | varchar(50) |  | No | Kind of place. (Allowed values not verified.) |
| description | text |  | Yes | Description of the place. |
| subdivision_id | int | FK | Yes | Subdivision the record belongs to. |
| barangay_id | int | FK | No | Barangay where the place is. |
| latitude | decimal(10,8) |  | No | Latitude of the place. |
| longitude | decimal(11,8) |  | No | Longitude of the place. |
| is_holding_facility | tinyint(1) |  | No | Whether the place was marked as an animal holding facility (older feature). |
| facility_type | varchar(50) |  | Yes | Kind of facility (older feature). (Allowed values not verified.) |
| capacity | int |  | Yes | Number of animals the facility can hold (older feature). |
| contact_person | varchar(100) |  | Yes | Contact person of the place. |
| contact_number | varchar(20) |  | Yes | Contact number of the place. |
| status | enum |  | No | Status of the landmark. Allowed values: Active, Inactive. |
| created_at | timestamp |  | Yes | Date and time the record was created. |
| updated_at | timestamp |  | Yes | Date and time the record was last changed. |

**Table:** system_settings  
**Description:** System-wide settings, such as the AI switch.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| id | int | PK | No | Unique identifier of the setting. |
| setting_key | varchar(100) | UQ | No | Name of the setting. |
| setting_value | text |  | Yes | Value of the setting. |
| is_enabled | tinyint(1) |  | No | Whether the setting is turned on. |
| description | varchar(255) |  | Yes | What the setting does. |
| updated_at | datetime |  | Yes | Date and time the record was last changed. |
| updated_by | int | FK | Yes | User who last changed the setting. |

## 2. Resident Registration

**Table:** resident_applications  
**Description:** Self-registrations of residents waiting for or given approval.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| application_id | int | PK | No | Unique identifier of the application. |
| user_id | int | FK, UQ | No | Account created for the applicant. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| full_name | varchar(150) |  | No | Applicant's full name. |
| email | varchar(100) |  | No | Applicant's e-mail address. |
| contact_number | varchar(20) |  | Yes | Applicant's contact number. |
| block_number | varchar(30) |  | No | Block number of the home. |
| lot_number | varchar(30) |  | No | Lot number of the home. |
| status | varchar(40) |  | No | Stage of the application. Allowed values: PENDING_EMAIL_VERIFICATION, PENDING_RESIDENCY_VERIFICATION, ACTIVE, REJECTED. |
| email_verified_at | datetime |  | Yes | Date and time the e-mail address was verified. |
| reviewed_by | int | FK | Yes | User who reviewed the application. |
| reviewed_at | datetime |  | Yes | Date and time of the review. |
| rejection_reason | text |  | Yes | Reason the application was rejected. |
| resubmit_count | int |  | No | Number of times the application was sent again. |
| resubmitted_at | datetime |  | Yes | Date and time it was last sent again. |
| created_at | datetime |  | No | Date and time the record was created. |
| updated_at | datetime |  | No | Date and time the record was last changed. |

**Table:** resident_import_batches  
**Description:** Uploaded files of the official resident list.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| batch_id | int | PK | No | Unique identifier of the upload. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| uploaded_by | int | FK | Yes | User who uploaded the file. |
| filename | varchar(255) |  | No | Name of the uploaded file. |
| file_sha256 | varchar(64) |  | No | Fingerprint of the file, used to recognise the same file. |
| status | varchar(20) |  | No | Stage of the upload. Allowed values: Validated, Imported, Discarded. |
| total_rows | int |  | No | Number of rows in the file. |
| valid_rows | int |  | No | Number of valid rows. |
| duplicate_rows | int |  | No | Number of duplicate rows. |
| invalid_rows | int |  | No | Number of invalid rows. |
| missing_rows | int |  | No | Number of rows with missing information. |
| imported_rows | int |  | No | Number of rows imported. |
| linked_existing_rows | int |  | No | Number of rows linked to existing accounts. |
| created_at | datetime |  | No | Date and time the record was created. |
| confirmed_at | datetime |  | Yes | Date and time the import was confirmed. |
| confirmed_by | int | FK | Yes | User who confirmed the import. |

**Table:** resident_import_rows  
**Description:** Checking result of each row in an uploaded file.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| row_id | int | PK | No | Unique identifier of the row. |
| batch_id | int | FK | No | Upload the row came from. |
| row_number | int |  | No | Row number in the file. |
| full_name | varchar(150) |  | Yes | Name in the row. |
| email | varchar(100) |  | Yes | E-mail address in the row. |
| block_number | varchar(30) |  | Yes | Block number in the row. |
| lot_number | varchar(30) |  | Yes | Lot number in the row. |
| contact_number | varchar(20) |  | Yes | Contact number in the row. |
| result | varchar(12) |  | No | Result of checking the row. Allowed values: valid, duplicate, invalid, missing. |
| reason | varchar(255) |  | Yes | Why the row got that result. |
| existing_user_id | int |  | Yes | Existing account that matches the row. |

**Table:** official_resident_records  
**Description:** The official list of residents of a subdivision.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| record_id | int | PK | No | Unique identifier of the resident record. |
| subdivision_id | int | FK, UQ | No | Subdivision the record belongs to. Unique together with email. Unique together with name_key, block_key, lot_key. |
| full_name | varchar(150) |  | No | Resident's full name. |
| name_key | varchar(150) | UQ | No | Name in a standard form, used for matching. Unique together with subdivision_id, block_key, lot_key. |
| email | varchar(100) | UQ | No | Resident's e-mail address. Unique together with subdivision_id. |
| block_number | varchar(30) |  | No | Block number of the home. |
| block_key | varchar(30) | UQ | No | Block number in a standard form. Unique together with subdivision_id, name_key, lot_key. |
| lot_number | varchar(30) |  | No | Lot number of the home. |
| lot_key | varchar(30) | UQ | No | Lot number in a standard form. Unique together with subdivision_id, name_key, block_key. |
| contact_number | varchar(20) |  | Yes | Resident's contact number. |
| registration_status | varchar(30) |  | No | Registration status of the record. Allowed values: Pending Activation, Active, Deactivated. |
| user_id | int | FK, UQ | Yes | Account linked to the record. |
| imported_batch_id | int | FK | Yes | Upload that added the record. |
| registered_at | datetime |  | Yes | Date and time the account was activated. |
| deactivated_at | datetime |  | Yes | Date and time the record was deactivated. |
| created_at | datetime |  | No | Date and time the record was created. |
| updated_at | datetime |  | No | Date and time the record was last changed. |

**Table:** resident_invitations  
**Description:** Account activation invitations sent to residents.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| invitation_id | int | PK | No | Unique identifier of the invitation. |
| record_id | int | FK, UQ | No | Resident record the invitation is for. |
| user_id | int | FK | Yes | Account the invitation activates. |
| token_hash | varchar(64) | UQ | Yes | Hashed code of the invitation link. |
| expires_at | datetime |  | Yes | Date and time the link expires. |
| delivery_status | varchar(20) |  | No | Delivery state of the invitation. Allowed values: Pending Delivery, Sending, Sent, Delivery Failed, Claimed. |
| send_count | int |  | No | Number of times it was sent. |
| last_error | varchar(255) |  | Yes | Last sending error. |
| last_sent_at | datetime |  | Yes | Date and time it was last sent. |
| claimed_at | datetime |  | Yes | Date and time the invitation was used. |
| created_at | datetime |  | No | Date and time the record was created. |
| updated_at | datetime |  | No | Date and time the record was last changed. |

**Table:** otp_verifications  
**Description:** One-time codes used to verify an action.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| otp_id | int | PK | No | Unique identifier of the code. |
| user_id | int | FK | No | Account the code belongs to. |
| email | varchar(100) |  | No | E-mail address the code was sent to. |
| phone | varchar(20) |  | Yes | Phone number the code was sent to. |
| otp_code | varchar(10) |  | No | The verification code. |
| purpose | varchar(50) |  | No | What the code is for. Allowed values: resident_registration, resident_verification, admin_login, password_reset, account_invite. |
| is_used | tinyint(1) |  | No | Whether the code was already used. |
| attempts | int |  | No | Number of tries made. |
| max_attempts | int |  | No | Highest number of tries allowed. |
| expires_at | datetime |  | No | Date and time the code expires. |
| created_at | datetime |  | Yes | Date and time the record was created. |

**Table:** revoked_tokens  
**Description:** Sign-in tokens that may no longer be used.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| id | int | PK | No | Unique identifier of the entry. |
| jti | varchar(255) | UQ | No | Unique identifier of the revoked token. |
| token_type | varchar(50) |  | No | Kind of token. Allowed values: access, refresh. |
| user_id | int |  | Yes | Account the token belonged to. |
| revoked_at | datetime |  | No | Date and time it was revoked. |
| expires_at | datetime |  | No | Date and time the token would have expired. |

## 3. Pets and QR Tags

**Table:** pets  
**Description:** Registered pets and animal records.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| pet_id | int | PK | No | Unique identifier of the pet. |
| owner_id | int | FK | Yes | Resident who owns the pet. |
| pet_name | varchar(100) |  | No | Name of the pet. |
| reference_code | varchar(16) | UQ | Yes | Permanent visible reference code of the animal. |
| pet_type | enum |  | No | Kind of animal. Allowed values: Dog, Cat. |
| breed | varchar(100) |  | Yes | Breed of the pet. |
| color_markings | varchar(255) |  | Yes | Colour and markings in words. |
| colors | json |  | Yes | List of coat colours. |
| primary_color | varchar(100) |  | Yes | Main coat colour. |
| secondary_color | varchar(100) |  | Yes | Second coat colour. |
| tertiary_color | varchar(100) |  | Yes | Third coat colour. |
| distinctive_markings | text |  | Yes | Marks that identify the pet. |
| gender | enum |  | Yes | Sex of the pet. Allowed values: Male, Female, Unknown. |
| birth_date | date |  | Yes | Date of birth. |
| estimated_age | varchar(50) |  | Yes | Estimated age. |
| weight | decimal(5,2) |  | Yes | Weight of the pet. |
| size_category | enum |  | Yes | Size group. Allowed values: Small, Medium, Large. |
| photo_url | varchar(255) |  | Yes | Link to the main photo. |
| photo_front_url | varchar(255) |  | Yes | Link to the front photo. |
| photo_left_url | varchar(255) |  | Yes | Link to the left side photo. |
| photo_right_url | varchar(255) |  | Yes | Link to the right side photo. |
| vaccine_card_url | varchar(255) |  | Yes | Link to the photo of the vaccination card. |
| health_condition | text |  | Yes | Health condition. |
| is_vaccinated | tinyint(1) |  | Yes | Whether the pet is vaccinated. |
| vaccination_date | date |  | Yes | Date of vaccination. |
| vaccine_expiry | date |  | Yes | Date the vaccination expires. |
| is_neutered | tinyint(1) |  | Yes | Whether the pet is neutered or spayed. |
| temperament | enum |  | Yes | Usual behaviour. Allowed values: Friendly, Aggressive, Anxious, Scared, Protective. |
| has_bite_history | tinyint(1) |  | Yes | Whether verified reports show the pet has bitten. |
| bite_incident_count | int |  | Yes | Number of verified bite incidents. |
| chase_behavior | tinyint(1) |  | Yes | Whether verified reports show the pet chases. |
| chase_incident_count | int |  | Yes | Number of verified chasing incidents. |
| declared_bite_history | tinyint(1) |  | No | Bite history as stated by the owner or registering officer. |
| declared_chase_behavior | tinyint(1) |  | No | Chasing behaviour as stated by the owner or registering officer. |
| notes | text |  | Yes | Other notes. |
| status | enum |  | Yes | Current status of the pet. Allowed values: Active, Lost, Found, Rescued, Deceased, Archived, Inactive. |
| is_verified | tinyint(1) |  | Yes | Whether the record has been verified. |
| last_seen_lat | decimal(10,8) |  | Yes | Latitude where the pet was last seen. |
| last_seen_lng | decimal(11,8) |  | Yes | Longitude where the pet was last seen. |
| last_seen_at | timestamp |  | Yes | Date and time the pet was last seen. |
| emergency_contact_name | varchar(100) |  | Yes | Name of the emergency contact. |
| emergency_contact_phone | varchar(20) |  | Yes | Phone number of the emergency contact. |
| registered_address | varchar(255) |  | Yes | Address where the pet is registered. |
| registered_latitude | decimal(10,8) |  | Yes | Latitude of the registered address. |
| registered_longitude | decimal(11,8) |  | Yes | Longitude of the registered address. |
| registered_by_user_id | int | FK | Yes | User who registered the pet. |
| registered_by_name | varchar(100) |  | Yes | Name of the person who registered the pet. |
| photo_check_status | varchar(30) |  | Yes | Result of the AI check of the pet's photos. Allowed values: authentic, uncertain, ai_generated, ineligible_subject, not_checked. |
| merged_into_pet_id | int |  | Yes | Pet record this duplicate was merged into. |
| ai_detection_confidence | decimal(4,3) |  | Yes | Confidence (0 to 1) that a dog or cat was found in the photo. |
| photo_check_details | text |  | Yes | Details of the photo check. |
| created_at | timestamp |  | Yes | Date and time the record was created. |
| updated_at | timestamp |  | Yes | Date and time the record was last changed. |

**Table:** pet_history  
**Description:** Timeline of important events of a pet.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| history_id | int | PK | No | Unique identifier of the entry. |
| pet_id | int | FK | No | Pet the event belongs to. |
| event_type | varchar(100) |  | No | Kind of event. (Allowed values not verified.) |
| title | varchar(150) |  | No | Short title of the event. |
| description | text |  | Yes | Description of the event. |
| recovery_method | varchar(50) |  | Yes | How the pet was recovered. |
| actor_id | int | FK | Yes | User who did the action. |
| actor_name | varchar(100) |  | Yes | Name of the person who did the action. |
| actor_role | varchar(50) |  | Yes | Role of that person. |
| previous_status | varchar(50) |  | Yes | Pet status before the event. |
| new_status | varchar(50) |  | Yes | Pet status after the event. |
| location_name | varchar(255) |  | Yes | Place of the event. |
| latitude | decimal(10,8) |  | Yes | Latitude of the event. |
| longitude | decimal(11,8) |  | Yes | Longitude of the event. |
| created_at | datetime |  | No | Date and time the record was created. |

**Table:** pet_tags  
**Description:** The QR tag of each registered pet.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| tag_id | int | PK | No | Unique identifier of the tag. |
| pet_id | int | FK, UQ | No | Pet the tag belongs to. |
| token | varchar(32) | UQ | No | Random code inside the QR link. |
| status | varchar(20) |  | No | State of the tag. Allowed values: active, replaced, disabled. |
| created_by | int | FK | Yes | User who created the tag. |
| created_at | datetime |  | No | Date and time the record was created. |
| last_scanned_at | datetime |  | Yes | Date and time of the last scan. |
| disabled_at | datetime |  | Yes | Date and time the tag was disabled. |
| disabled_by | int | FK | Yes | User who disabled the tag. |

**Table:** pet_tag_scans  
**Description:** Scans of a QR tag and messages sent to the owner.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| scan_id | int | PK | No | Unique identifier of the scan. |
| tag_id | int | FK | No | QR tag that was scanned. |
| pet_id | int | FK | No | Pet of the tag. |
| kind | varchar(20) |  | No | Kind of entry. Allowed values: view, found_report. |
| scanner_user_id | int | FK | Yes | Signed-in user who scanned, if any. |
| latitude | decimal(10,8) |  | Yes | Latitude given by the finder. |
| longitude | decimal(11,8) |  | Yes | Longitude given by the finder. |
| location_label | varchar(255) |  | Yes | Place described by the finder. |
| note | varchar(500) |  | Yes | Message from the finder. |
| finder_phone | varchar(20) |  | Yes | Finder's phone number, stored only with consent. |
| share_contact | tinyint(1) |  | No | Whether the finder agreed to share the number. |
| photo_url | varchar(500) |  | Yes | Link to the finder's photo. |
| alert_id | int | FK | Yes | Lost pet notice the message was filed under. |
| status | varchar(20) |  | No | State of the message. Allowed values: new, seen_by_owner, resolved, returned, dismissed. |
| created_at | datetime |  | No | Date and time the record was created. |

**Table:** qr_collar_requests  
**Description:** Requests for a physical QR collar.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| request_id | int | PK | No | Unique identifier of the request. |
| pet_id | int | FK | No | Pet the collar is for. |
| resident_id | int | FK | No | Resident who asked. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| status | varchar(30) |  | No | Stage of the request. Allowed values: pending, accepted, ready_for_pickup, completed. |
| notes | varchar(500) |  | Yes | Notes from the resident. |
| admin_notes | varchar(500) |  | Yes | Notes from the subdivision office. |
| thread_id | int | FK | Yes | Conversation about the request. |
| history | json |  | No | Record of the changes made to the request. |
| requested_at | datetime |  | No | Date and time of the request. |
| accepted_at | datetime |  | Yes | Date and time it was accepted. |
| accepted_by | int | FK | Yes | User who accepted it. |
| ready_at | datetime |  | Yes | Date and time the collar became ready for pickup. |
| ready_by | int | FK | Yes | User who marked it ready. |
| completed_at | datetime |  | Yes | Date and time the collar was picked up. |
| completed_by | int | FK | Yes | User who completed the request. |
| updated_at | datetime |  | No | Date and time the record was last changed. |

**Table:** pet_owner_confirmations  
**Description:** Proposals that ask a resident to accept ownership of a pet.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| confirmation_id | int | PK | No | Unique identifier of the proposal. |
| pet_id | int | FK | No | Pet concerned. |
| proposed_owner_id | int | FK | No | Resident proposed as owner. |
| proposed_by | int | FK | Yes | User who made the proposal. |
| previous_owner_id | int | FK | Yes | Owner before the proposal. |
| source | varchar(30) |  | No | Where the proposal came from. Allowed values: assign, returned_to_owner, resident_claim. |
| report_id | int | FK | Yes | Related report. |
| status | enum |  | No | State of the proposal. Allowed values: Pending, Accepted, Rejected, Cancelled. |
| reject_reason | text |  | Yes | Reason the resident rejected it. |
| created_at | datetime |  | No | Date and time the record was created. |
| responded_at | datetime |  | Yes | Date and time of the resident's answer. |

## 4. Reports and Case Management

**Table:** report_categories  
**Description:** Kinds of concern a report can be filed under.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| category_id | int | PK | No | Unique identifier of the category. |
| category_name | varchar(100) | UQ | No | Name of the category. |
| description | text |  | Yes | Description of the category. |

**Table:** report_status  
**Description:** List of report statuses.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| status_id | int | PK | No | Unique identifier of the status. |
| status_name | varchar(50) | UQ | No | Name of the status. |

**Table:** reports  
**Description:** Animal reports. Each report is one case. The fields are grouped by purpose in the order stored.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| report_id | int | PK | No | Unique identifier of the report. |
| user_id | int | FK | No | User who filed the report. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| category_id | int | FK | No | Kind of concern. |
| pet_id | int | FK | Yes | Registered pet linked to the report. |
| pet_inherited_from_match_id | int |  | Yes | Match from which the pet link was inherited. |
| identity_rechecked_by | int |  | Yes | User who rechecked an inherited pet identity. |
| identity_rechecked_at | datetime |  | Yes | Date and time of that recheck. |
| identity_recheck_note | text |  | Yes | Note on that recheck. |
| separate_incident_reason | text |  | Yes | Why the report is treated as a separate incident. |
| separate_incident_by | int |  | Yes | User who marked it as separate. |
| separate_incident_at | datetime |  | Yes | Date and time it was marked as separate. |
| animal_type | varchar(100) |  | Yes | Kind of animal reported. |
| animal_breed | varchar(100) |  | Yes | Breed reported. |
| animal_color | varchar(255) |  | Yes | Colour reported, in words. |
| animal_colors | json |  | Yes | List of reported colours. |
| estimated_size | enum |  | Yes | Estimated size of the animal. Allowed values: Small, Medium, Large. |
| description | text |  | Yes | What the reporter described. |
| condition | text |  | Yes | Condition or appearance of the animal. |
| latitude | decimal(10,8) |  | No | Latitude of the incident. |
| longitude | decimal(11,8) |  | No | Longitude of the incident. |
| initial_latitude | decimal(10,8) |  | Yes | Latitude first reported. |
| initial_longitude | decimal(11,8) |  | Yes | Longitude first reported. |
| initial_landmark | varchar(255) |  | Yes | Landmark first reported. |
| facility_id | int | FK | Yes | Facility linked to the report (older holding feature). |
| custody_status | varchar(50) |  | Yes | Custody state of the animal (older holding feature). (Allowed values not verified.) |
| animal_count | int |  | Yes | Number of animals in the report. |
| landmark | varchar(255) |  | Yes | Landmark or place description. |
| priority_level | enum |  | Yes | Priority of the case. Allowed values: Low, Medium, High. |
| visibility | enum |  | Yes | Who can see the report. Allowed values: Public, Private, Pending Review. |
| visibility_decided_by | int | FK | Yes | User who decided the visibility. |
| visibility_decided_at | datetime |  | Yes | Date and time of that decision. |
| visibility_reason | text |  | Yes | Reason for the visibility decision. |
| is_possible_owned | tinyint(1) |  | Yes | Whether the animal may have an owner. |
| current_status_id | int | FK | Yes | Current report status. |
| ai_animal_type | varchar(50) |  | Yes | Animal type suggested by AI. |
| ai_dominant_color | varchar(100) |  | Yes | Main colour suggested by AI. |
| ai_coat_pattern | varchar(50) |  | Yes | Coat pattern suggested by AI. |
| ai_estimated_size | varchar(50) |  | Yes | Size suggested by AI. (Allowed values not verified.) |
| ai_possible_breed | varchar(100) |  | Yes | Possible breed suggested by AI. |
| ai_suggested_risk_level | varchar(50) |  | Yes | Risk level suggested by AI. (Allowed values not verified.) |
| ai_suggested_priority | varchar(50) |  | Yes | Priority suggested by AI. (Allowed values not verified.) |
| ai_suggested_priority_reason | text |  | Yes | Reason for the suggested priority. |
| ai_behavior_chasing | tinyint(1) |  | Yes | AI found chasing in the description. |
| ai_behavior_actual_bite | tinyint(1) |  | Yes | AI found an actual bite in the description. |
| ai_behavior_attempted_bite | tinyint(1) |  | Yes | AI found an attempted bite in the description. |
| ai_behavior_injury | tinyint(1) |  | Yes | AI found an injury in the description. |
| ai_behavior_aggressive | tinyint(1) |  | Yes | AI found aggression in the description. |
| ai_behavior_explanation | text |  | Yes | AI explanation of the behaviour found. |
| assigned_leader_id | int | FK | Yes | Subdivision Leader handling the case. |
| claimed_at | timestamp |  | Yes | Date and time the case was claimed. |
| unassigned_notified | tinyint(1) |  | No | Whether a reminder about the unclaimed case was sent. |
| verification_status | enum |  | Yes | Verification result of the report. Allowed values: unverified, verified_true, false_alarm, disputed. |
| false_alarm_reason | varchar(100) |  | Yes | Why the report was judged a false alarm. |
| verification_notes | text |  | Yes | Notes on the verification. |
| verified_by_user_id | int | FK | Yes | User who verified the report. |
| verified_at | timestamp |  | Yes | Date and time of verification. |
| verified_actual_bite | tinyint(1) |  | Yes | Actual bite confirmed by staff. |
| verified_chasing | tinyint(1) |  | Yes | Chasing confirmed by staff. |
| verified_attempted_bite | tinyint(1) |  | Yes | Attempted bite confirmed by staff. |
| verified_injury | tinyint(1) |  | Yes | Injury confirmed by staff. |
| verified_aggressive | tinyint(1) |  | Yes | Aggression confirmed by staff. |
| behavior_finding | varchar(100) |  | Yes | Staff finding on the behaviour. (Allowed values not verified.) |
| pending_transfer_to_id | int | FK | Yes | Officer the case is being transferred to. |
| pending_transfer_from_id | int | FK | Yes | Officer transferring the case. |
| pending_transfer_notes | text |  | Yes | Notes on the transfer. |
| pending_transfer_created_at | timestamp |  | Yes | Date and time the transfer was requested. |
| duplicate_of_report_id | int | FK | Yes | Main report this duplicate was merged into. |
| split_from_report_id | int | FK | Yes | Report this one was split from. |
| merged_at | timestamp |  | Yes | Date and time of the merge. |
| merged_by | int | FK | Yes | User who merged it. |
| merge_notes | text |  | Yes | Notes on the merge. |
| created_at | timestamp |  | Yes | Date and time the record was created. |
| ai_photo_likelihood | decimal(5,2) |  | Yes | Estimated likelihood that the photo is AI-generated. |
| ai_photo_status | varchar(100) |  | Yes | Result of the photo authenticity check. (Allowed values not verified.) |
| ai_detection_confidence | decimal(4,3) |  | Yes | Confidence (0 to 1) that a dog or cat was found. |
| ai_description_confidence | json |  | Yes | AI confidence for each suggested field. |
| ai_photo_recommendation | text |  | Yes | Recommendation from the photo check. |
| ai_photo_details | text |  | Yes | Details of the photo check. |
| case_status | varchar(20) |  | Yes | Current stage of the case. Allowed values: reported, under_review, in_progress, closed. |
| incident_verification | varchar(20) |  | Yes | Whether the incident was confirmed. Allowed values: not_reviewed, verified, partial, unverified, invalid. |
| incident_basis | text |  | Yes | Basis of that finding. |
| evidence_sufficiency | varchar(20) |  | Yes | Whether the evidence is enough. Allowed values: not_assessed, sufficient, needs_more. |
| evidence_reviewed | json |  | Yes | Whether the evidence was reviewed. |
| urgency_level | varchar(20) |  | Yes | Urgency found in the assessment. Allowed values: not_assessed, immediate, possible, none. |
| urgency_note | text |  | Yes | Note on the urgency. |
| assessment_notes | text |  | Yes | Notes of the assessment. |
| assessed_at | datetime |  | Yes | Date and time of the assessment. |
| assessed_by | int | FK | Yes | User who assessed the case. |
| identity_status | varchar(20) |  | Yes | State of the animal's identification. Allowed values: unidentified, possible_match, identified. |
| identity_note | text |  | Yes | Note on the identification. |
| ownership_status | varchar(20) |  | Yes | State of the ownership finding. Allowed values: unknown, claimed, under_review, confirmed, disputed, unconfirmed. |
| ownership_owner_id | int | FK | Yes | User found to be the owner. |
| ownership_evidence | json |  | Yes | Evidence of ownership. |
| ownership_note | text |  | Yes | Note on the ownership finding. |
| ownership_decided_by | int | FK | Yes | User who decided ownership. |
| ownership_decided_at | datetime |  | Yes | Date and time of that decision. |
| closure_disposition | varchar(40) |  | Yes | How the case ended. Allowed values: resolved_intervention, owner_compliance, pet_recovered, handed_off, no_further_sightings, unresolved_other, invalid_report, duplicate_report, withdrawn_by_reporter. |
| closure_reason | text |  | Yes | Reason for closing. |
| closed_at | datetime |  | Yes | Date and time the case was closed. |
| closed_by | int | FK | Yes | User who closed the case. |
| reopened_count | int |  | No | Number of times the case was reopened. |
| last_reopened_at | datetime |  | Yes | Date and time it was last reopened. |
| last_reopened_by | int | FK | Yes | User who last reopened it. |
| last_reopen_reason | text |  | Yes | Reason it was last reopened. |
| is_sensitive | tinyint(1) |  | No | Whether the case is marked sensitive. |
| pet_snapshot | json |  | Yes | Copy of the pet's details when the report was filed. |
| client_request_id | varchar(64) |  | Yes | Code that prevents a repeated submission. |
| seen_at | datetime |  | Yes | Date and time the animal was seen. |
| suspected_owner_name | varchar(150) |  | Yes | Name of the suspected owner. |
| suspected_owner_address | varchar(255) |  | Yes | Address of the suspected owner. |
| suspected_owner_details | text |  | Yes | Other details of the suspected owner. |
| report_channel | varchar(10) |  | Yes | How the report reached the office; empty means filed in the app. Allowed values: self, call, walk_in, message, other. |
| reported_by_name | varchar(150) |  | Yes | Name of the person who told the Leader. |
| reported_by_contact | varchar(30) |  | Yes | Contact of that person. |
| reported_on_behalf_of | int | FK | Yes | Resident the report was filed for. |

**Table:** status_history  
**Description:** Every status change and update of a report.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| history_id | int | PK | No | Unique identifier of the entry. |
| report_id | int | FK | No | Report that changed. |
| report_status_id | int | FK | Yes | Status after the change. |
| updated_by | int | FK | Yes | User who made the change. |
| latitude | decimal(10,8) |  | Yes | Latitude recorded with the update. |
| longitude | decimal(11,8) |  | Yes | Longitude recorded with the update. |
| landmark | varchar(255) |  | Yes | Place recorded with the update. |
| facility_id | int | FK | Yes | Facility recorded with the update (older holding feature). |
| remarks | text |  | Yes | Remarks on the change. |
| created_at | timestamp |  | Yes | Date and time the record was created. |

**Table:** report_media  
**Description:** Photos, videos and documents of a report.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| media_id | int | PK | No | Unique identifier of the file. |
| report_id | int | FK | No | Report the file belongs to. |
| history_id | int | FK | Yes | Status entry the file was added with. |
| status_id | int | FK | Yes | Report status when the file was added. |
| file_url | varchar(255) |  | No | Link to the file. |
| media_type | enum |  | No | Kind of file. Allowed values: Image, Video, Document. |
| animal_type | enum |  | Yes | Animal type found in the file. Allowed values: Dog, Cat, Unknown. |
| dominant_color | varchar(100) |  | Yes | Main colour found in the file. |
| is_evidence | tinyint(1) |  | Yes | Whether the file is kept as evidence. |
| uploaded_at | timestamp |  | Yes | Date and time of upload. |
| ai_photo_likelihood | decimal(5,2) |  | Yes | Estimated likelihood that the photo is AI-generated. |
| ai_photo_status | varchar(100) |  | Yes | Result of the photo check. (Allowed values not verified.) |
| ai_detection_confidence | decimal(4,3) |  | Yes | Confidence (0 to 1) that a dog or cat was found. |

**Table:** case_links  
**Description:** Reports linked to each other as related.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| link_id | int | PK | No | Unique identifier of the link. |
| report_id | int | FK | No | First report. |
| related_report_id | int | FK | No | Related report. |
| link_type | varchar(20) |  | No | Kind of relationship. Allowed values: related, duplicate, same_animal, same_incident. |
| note | text |  | Yes | Note on the link. |
| linked_by | int | FK | Yes | User who linked them. |
| linked_at | datetime |  | No | Date and time linked. |
| unlinked_at | datetime |  | Yes | Date and time unlinked. |
| unlinked_by | int | FK | Yes | User who unlinked them. |
| unlink_reason | text |  | Yes | Reason for unlinking. |

**Table:** case_concerns  
**Description:** Separate concerns tracked inside a merged case.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| concern_id | int | PK | No | Unique identifier of the concern. |
| master_report_id | int | FK | No | Main report of the merged case. |
| source_report_id | int | FK | No | Report the concern came from. |
| concern_family | varchar(30) |  | No | Group of the concern. |
| concern_label | varchar(120) |  | No | Name of the concern. |
| original_status_id | int |  | Yes | Status of the source report before merging. |
| original_status_label | varchar(60) |  | Yes | Name of that status. |
| status | varchar(30) |  | No | Progress of the concern. Allowed values: ongoing_assessment, in_progress, resolved, not_applicable. |
| outcome | varchar(160) |  | Yes | Outcome of the concern. |
| threat_ongoing | varchar(10) |  | Yes | Whether a threat is still ongoing. |
| details | json |  | Yes | Details of the concern. |
| resolution_notes | text |  | Yes | Notes on how it was resolved. |
| resolved_at | datetime |  | Yes | Date and time resolved. |
| resolved_by | int | FK | Yes | User who resolved it. |
| updated_at | datetime |  | No | Date and time the record was last changed. |
| updated_by | int | FK | Yes | User who last updated it. |
| created_at | datetime |  | No | Date and time the record was created. |

**Table:** report_returns  
**Description:** Official record that an animal was returned to its owner.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| return_id | int | PK | No | Unique identifier of the return. |
| report_id | int | FK | No | Report of the animal. |
| pet_id | int | FK | Yes | Pet that was returned. |
| has_account | tinyint(1) |  | No | Whether the owner has an account. |
| owner_user_id | int | FK | Yes | Owner's account, if any. |
| owner_name | varchar(150) |  | No | Owner's name at the time. |
| owner_phone | varchar(30) |  | Yes | Owner's phone number. |
| owner_email | varchar(120) |  | Yes | Owner's e-mail address. |
| owner_address | varchar(255) |  | Yes | Owner's address. |
| relationship_to_animal | varchar(60) |  | Yes | Relationship of the receiver to the animal. |
| id_presented | varchar(120) |  | Yes | Whether an ID was shown. |
| id_type | varchar(60) |  | Yes | Kind of ID shown. (Allowed values not verified.) |
| id_last4 | varchar(4) |  | Yes | Last four characters of the ID. |
| ownership_verified_by_record | tinyint(1) |  | No | Whether ownership was confirmed from the records. |
| handover_photo_url | varchar(255) |  | Yes | Link to the handover photo. |
| ownership_proof_urls | json |  | Yes | Links to proof of ownership. |
| notes | text |  | Yes | Notes on the return. |
| returned_by | int | FK | Yes | Officer who recorded the return. |
| returned_at | datetime |  | No | Date and time of the return. |

## 5. Lost Pet and Sightings

**Table:** lost_pet_alerts  
**Description:** Community notices for lost pets and found animals.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| alert_id | int | PK | No | Unique identifier of the notice. |
| report_id | int | FK, UQ | No | Report of the notice. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| pet_id | int | FK | Yes | Lost pet. |
| owner_id | int | FK | Yes | Owner of the lost pet. |
| status | varchar(20) |  | No | State of the notice. Allowed values: requested, active, closed. |
| alert_type | varchar(20) |  | No | Kind of notice. Allowed values: lost_pet, found_animal. |
| last_seen_at | datetime |  | Yes | Date and time last seen. |
| last_seen_location | varchar(255) |  | Yes | Place last seen. |
| last_seen_lat | decimal(10,8) |  | Yes | Latitude last seen. |
| last_seen_lng | decimal(11,8) |  | Yes | Longitude last seen. |
| contact_preference | varchar(30) |  | No | How neighbours should reach the owner. Allowed values: app_message, through_leader. |
| owner_note | text |  | Yes | Message of the owner. |
| leader_message | text |  | Yes | Message of the Leader. |
| requested_by | int | FK | Yes | User who requested the notice. |
| requested_at | datetime |  | No | Date and time requested. |
| activated_by | int | FK | Yes | User who published the notice. |
| activated_at | datetime |  | Yes | Date and time published. |
| residents_notified | int |  | No | Number of residents notified. |
| close_outcome | varchar(30) |  | Yes | How the notice ended. Allowed values: reunited, recovered, not_found, declined, withdrawn, merged, report_closed, other. |
| close_reason | text |  | Yes | Reason for closing. |
| closed_by | int | FK | Yes | User who closed it. |
| closed_at | datetime |  | Yes | Date and time closed. |
| recovered_at | datetime |  | Yes | Date and time the owner confirmed the pet is home. |
| recovery_source | varchar(20) |  | Yes | How the recovery was confirmed. Allowed values: owner_app, phone, in_person. |
| recovery_confirmed_by | int | FK | Yes | Owner who confirmed the recovery. |
| recovery_recorded_by | int | FK | Yes | User who recorded it. |
| recovery_recorded_at | datetime |  | Yes | Date and time it was recorded. |
| recovery_note | text |  | Yes | Note on the recovery. |
| updated_at | datetime |  | No | Date and time the record was last changed. |

**Table:** lost_pet_sightings  
**Description:** Sightings sent by residents about a notice.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| sighting_id | int | PK | No | Unique identifier of the sighting. |
| alert_id | int | FK | No | Notice the sighting is about. |
| report_id | int | FK | No | Report of the notice. |
| reporter_id | int | FK | Yes | Resident who sent it. |
| latitude | decimal(10,8) |  | No | Latitude of the sighting. |
| longitude | decimal(11,8) |  | No | Longitude of the sighting. |
| location_source | varchar(20) |  | No | How the location was given. Allowed values: map_pin, device. |
| location_label | varchar(255) |  | Yes | Place described. |
| seen_at | datetime |  | No | Date and time the animal was seen. |
| submitted_at | datetime |  | No | Date and time it was sent. |
| description | text |  | Yes | What was seen. |
| photo_url | varchar(500) |  | Yes | Link to a photo. |
| accuracy_confirmed | tinyint(1) |  | No | Whether the sender confirmed the information. |
| status | varchar(20) |  | No | Review state of the sighting. Allowed values: unverified, verified, dismissed. |
| review_note | text |  | Yes | Note of the reviewer. |
| reviewed_by | int | FK | Yes | User who reviewed it. |
| reviewed_at | datetime |  | Yes | Date and time of review. |
| client_request_id | varchar(64) | UQ | Yes | Code that prevents a repeated submission. |
| sighting_type | varchar(20) |  | No | Whether the animal was only seen or is safely kept. Allowed values: seen, secured. |
| on_behalf | tinyint(1) |  | No | Whether it was told to the sender by someone else. |
| care_note | text |  | Yes | Private note on how the animal is being kept. |

**Table:** lost_pet_coordinations  
**Description:** Arrangement for the owner and finder to get in touch.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| coordination_id | int | PK | No | Unique identifier of the arrangement. |
| alert_id | int | FK | No | Related notice. |
| report_id | int | FK | No | Related report. |
| sighting_id | int | FK, UQ | No | Sighting that reported the pet is safe. |
| owner_id | int | FK | Yes | Owner of the pet. |
| finder_id | int | FK | Yes | Person who has the pet. |
| mode | varchar(10) |  | No | How the owner and the finder communicate. Allowed values: none, direct, leader. |
| owner_consent | tinyint(1) |  | No | Whether the owner agreed to direct contact. |
| finder_consent | tinyint(1) |  | No | Whether the finder agreed to direct contact. |
| mediation_requested_by | int | FK | Yes | User who asked the Leader to mediate. |
| mediation_requested_at | datetime |  | Yes | Date and time mediation was asked. |
| status | varchar(10) |  | No | State of the arrangement. Allowed values: open, resolved. |
| resolved_at | datetime |  | Yes | Date and time resolved. |
| resolved_by | int | FK | Yes | User who resolved it. |
| resolution_note | text |  | Yes | Note on the resolution. |
| created_at | datetime |  | No | Date and time the record was created. |
| updated_at | datetime |  | No | Date and time the record was last changed. |

**Table:** lost_pet_coordination_messages  
**Description:** Private messages between the owner and the finder.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| message_id | int | PK | No | Unique identifier of the message. |
| coordination_id | int | FK | No | Arrangement the message belongs to. |
| sender_id | int | FK | Yes | User who sent it. |
| message_text | text |  | No | Text of the message. |
| sent_at | datetime |  | No | Date and time sent. |
| is_read | tinyint(1) |  | No | Whether it was read. |
| client_request_id | varchar(64) | UQ | Yes | Code that prevents a repeated message. |

**Table:** ownership_claims  
**Description:** Claims of residents that a found animal is theirs.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| claim_id | int | PK | No | Unique identifier of the claim. |
| report_id | int | FK | No | Found animal report. |
| alert_id | int | FK | Yes | Found animal notice. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| claimant_user_id | int | FK | Yes | Resident who claims. |
| claimed_pet_id | int | FK | Yes | Registered pet claimed. |
| statement | text |  | No | Statement of the claimant. |
| evidence | json |  | Yes | Kinds of proof the claimant can show. Allowed values: registry, photos, markings, cctv, firsthand, interactions, statement, vet. |
| evidence_urls | json |  | Yes | Links to uploaded proof. |
| status | varchar(16) |  | No | State of the claim. Allowed values: submitted, under_review, needs_info, accepted, rejected, withdrawn. |
| review_note | text |  | Yes | Note of the reviewer. |
| reviewed_by | int | FK | Yes | User who reviewed it. |
| reviewed_at | datetime |  | Yes | Date and time of review. |
| submitted_at | datetime |  | No | Date and time submitted. |
| updated_at | datetime |  | No | Date and time the record was last changed. |

## 6. Matching

**Table:** lost_found_matches  
**Description:** Possible matches between a lost pet report and a found animal report.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| match_id | int | PK | No | Unique identifier of the match. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| lost_report_id | int | FK, UQ | No | Lost pet report. Unique together with found_report_id. |
| found_report_id | int | FK, UQ | No | Found animal report. Unique together with lost_report_id. |
| score | int |  | No | Similarity score from 0 to 100 (not a probability). |
| level | varchar(10) |  | No | Strength of the match. Allowed values: strong, possible, manual. |
| reasons | json |  | Yes | Reasons that support the match. |
| status | varchar(12) |  | No | State of the review. Allowed values: pending, under_review, confirmed, rejected, moot. |
| created_at | datetime |  | No | Date and time the record was created. |
| decided_by | int | FK | Yes | User who decided. |
| decided_at | datetime |  | Yes | Date and time of the decision. |
| link_id | int |  | Yes | Case link created on confirmation. |
| coordination_id | int |  | Yes | Owner and finder arrangement created on confirmation. |
| analysis | json |  | Yes | Detailed comparison of each attribute. |
| algorithm | varchar(40) |  | Yes | Version of the scoring method. |
| history | json |  | Yes | Earlier results of the match. |
| visual | json |  | Yes | Stored AI photo comparison. |
| review_note | text |  | Yes | Note of the reviewer. |

**Table:** report_matches  
**Description:** Possible matches of a report with a pet or another report.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| match_id | int | PK | No | Unique identifier of the match. |
| source_report_id | int | FK | No | Report being matched. |
| matched_report_id | int | FK | Yes | Matching report, if any. |
| matched_pet_id | int | FK | Yes | Matching registered pet, if any. |
| similarity_score | int |  | No | Similarity score from 0 to 100. |
| status | varchar(50) |  | No | State of the match. Allowed values: AI_SUGGESTED, PENDING_VERIFICATION, CONFIRMED_MATCH, NOT_A_MATCH, UNABLE_TO_VERIFY, COVERED_BY_CASE, SUPERSEDED_BY_CASE. |
| ai_explanation | text |  | Yes | Explanation of the match. |
| ai_evidence | json |  | Yes | Details used for the score. |
| owner_confirmation_status | varchar(50) |  | No | Answer of the pet owner. Allowed values: PENDING, OWNER_CONFIRMED, OWNER_REJECTED, NO_RESPONSE. |
| owner_notes | text |  | Yes | Notes of the pet owner. |
| owner_dispute_count | int |  | No | Times the owner asked for another review. |
| covered_by_match_id | int |  | Yes | Confirmed match that already covers this one. |
| owner_verification_requested_at | datetime |  | Yes | Date and time the owner was asked to check. |
| owner_verification_requested_by | int |  | Yes | User who asked. |
| owner_verification_note | text |  | Yes | Note sent to the owner. |
| owner_verification_answer | varchar(10) |  | Yes | Owner's answer when asked to check. Allowed values: YES, NO, UNSURE. |
| owner_verification_answer_note | text |  | Yes | Note with the answer. |
| owner_verification_answered_at | datetime |  | Yes | Date and time of the answer. |
| reviewed_by | int | FK | Yes | User who reviewed the match. |
| reviewer_role | varchar(50) |  | Yes | Role of the reviewer. |
| verification_notes | text |  | Yes | Notes on the verification. |
| verified_at | datetime |  | Yes | Date and time of verification. |
| created_at | datetime |  | Yes | Date and time the record was created. |
| updated_at | datetime |  | Yes | Date and time the record was last changed. |

**Table:** manual_match_decisions  
**Description:** Record of each matching decision made by staff.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| decision_id | int | PK | No | Unique identifier of the decision. |
| match_id | int | FK | Yes | Related match. |
| report_a_id | int |  | No | First report compared. |
| report_b_id | int |  | Yes | Second report compared, if any. |
| pet_id | int |  | Yes | Pet compared, if any. |
| decision | varchar(30) |  | No | Decision made. Allowed values: CONFIRMED_MATCH, NOT_A_MATCH, UNABLE_TO_VERIFY. |
| previous_status | varchar(50) |  | Yes | State before the decision. |
| notes | text |  | No | Notes of the decision. |
| staff_id | int | FK | Yes | Staff member who decided. |
| staff_role | varchar(50) |  | Yes | Role of the staff member. |
| linked_case_id | int |  | Yes | Case the reports were linked to. |
| ai_state | varchar(30) |  | Yes | State of the AI service at that time. Allowed values: disabled, not_configured, error, operational. |
| created_at | datetime |  | No | Date and time the record was created. |

**Table:** pet_match_confirmation_requests  
**Description:** Requests asking an owner whether a reported animal is their pet.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| request_id | int | PK | No | Unique identifier of the request. |
| report_id | int | FK | No | Reported animal. |
| pet_id | int | FK | No | Registered pet. |
| owner_id | int | FK | Yes | Owner who was asked. |
| requested_by | int | FK | Yes | Staff member who asked. |
| requested_at | datetime |  | No | Date and time asked. |
| staff_message | text |  | Yes | Message sent to the owner. |
| status | varchar(40) |  | No | State of the request. Allowed values: AWAITING_OWNER_CONFIRMATION, OWNER_CONFIRMED, OWNER_REJECTED, CANCELLED, NEEDS_FURTHER_VERIFICATION, VERIFIED_MATCH, REJECTED_MATCH, UNABLE_TO_CONTACT. |
| owner_response | varchar(10) |  | Yes | Answer of the owner. Allowed values: YES, NO. |
| owner_note | text |  | Yes | Owner's note. |
| owner_response_at | datetime |  | Yes | Date and time of the answer. |
| cancelled_by | int | FK | Yes | User who cancelled it. |
| cancelled_at | datetime |  | Yes | Date and time cancelled. |
| cancel_reason | text |  | Yes | Reason for cancelling. |
| final_decision | varchar(30) |  | Yes | Final decision of the staff. Allowed values: CONFIRMED_MATCH, NOT_A_MATCH, UNABLE_TO_VERIFY. |
| final_by | int | FK | Yes | Staff member who made the final decision. |
| final_at | datetime |  | Yes | Date and time of the final decision. |
| match_id | int | FK | Yes | Related match. |
| thread_id | int |  | Yes | Conversation with the owner. |
| follow_up_count | int |  | No | Number of follow-up messages. |
| last_follow_up_at | datetime |  | Yes | Date and time of the last follow-up. |
| events | json |  | Yes | History of the request. |
| updated_at | datetime |  | No | Date and time the record was last changed. |

## 7. Case Work, Referrals, Follow-ups and Alerts

**Table:** referrals  
**Description:** Referrals of a case to outside organisations.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| referral_id | int | PK | No | Unique identifier of the referral. |
| report_id | int | FK | No | Referred case. |
| barangay_id | int | FK | Yes | Related location record, if any. |
| referred_by | int | FK | Yes | User who made the referral. |
| referred_at | datetime |  | No | Date and time referred. |
| reason | text |  | No | Reason for the referral. |
| reference_no | varchar(100) |  | Yes | Reference number. |
| contact_method | varchar(20) |  | No | How the organisation was contacted. Allowed values: call, visit, email, message, letter, other. |
| final_outcome | varchar(20) |  | Yes | Final outcome reported. Allowed values: claimed, released, resolved, deceased, not_found. |
| outcome_date | date |  | Yes | Date of the outcome. |
| outcome_note | text |  | Yes | Note on the outcome. |
| outcome_recorded_by | int | FK | Yes | User who recorded the outcome. |
| outcome_recorded_at | datetime |  | Yes | Date and time it was recorded. |
| org_type | varchar(20) |  | Yes | Kind of organisation. Allowed values: barangay, animal_control, veterinary, animal_welfare, wildlife, other. |
| org_name | varchar(150) |  | Yes | Name of the organisation. |
| contact_person | varchar(150) |  | Yes | Contact person. |
| contact_detail | varchar(255) |  | Yes | Contact information. |
| is_urgent | tinyint(1) |  | No | Whether the referral is urgent. |
| referral_status | varchar(20) |  | Yes | Progress of the referral. Allowed values: to_contact, pending, sent, acknowledged, in_progress, awaiting_response, resolved, completed, declined, cancelled, no_response. |
| status_updated_at | datetime |  | Yes | Date and time of the last status change. |
| status_updated_by | int | FK | Yes | User who changed the status. |
| external_outcome | text |  | Yes | What the organisation reports it did. |
| remaining_follow_up | text |  | Yes | What the subdivision still has to do. |
| follow_up_at | datetime |  | Yes | Date and time of the next follow-up. |
| priority_level | varchar(20) |  | Yes | Priority of the referral. Allowed values: normal, high, urgent. |
| supporting_documents | text |  | Yes | Attached documents. |
| additional_notes | text |  | Yes | Other notes. |
| assistance_provided | text |  | Yes | Help given by the organisation. |
| actions_completed | text |  | Yes | Actions completed. |

**Table:** referral_updates  
**Description:** Updates recorded on a referral.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| update_id | int | PK | No | Unique identifier of the update. |
| referral_id | int | FK | No | Referral updated. |
| update_type | varchar(20) |  | No | Kind of update. Allowed values: acknowledged, dispatched, picked_up, held, impounded, claimed, adopted, not_found, other, status_change, agency_response, outcome. |
| source | varchar(20) |  | No | Source of the information. Allowed values: barangay_reported, org_reported, straysafe_user. |
| update_date | date |  | No | Date of the update. |
| note | text |  | Yes | Content of the update. |
| evidence_url | varchar(500) |  | Yes | Link to evidence. |
| status_after | varchar(20) |  | Yes | Referral status after the update. Allowed values: to_contact, pending, sent, acknowledged, in_progress, awaiting_response, resolved, completed, declined, cancelled, no_response. |
| responder_name | varchar(150) |  | Yes | Name of the responder. |
| assistance_provided | text |  | Yes | Help given. |
| progress_notes | text |  | Yes | Notes on progress. |
| follow_up_instructions | text |  | Yes | Instructions for follow-up. |
| additional_notes | text |  | Yes | Other notes. |
| supporting_documents | text |  | Yes | Attached documents. |
| recorded_by | int | FK | Yes | User who recorded it. |
| recorded_at | datetime |  | No | Date and time recorded. |

**Table:** case_followups  
**Description:** Follow-up tasks of a case.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| followup_id | int | PK | No | Unique identifier of the follow-up. |
| report_id | int | FK | No | Case. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| kind | varchar(20) |  | No | Kind of follow-up. Allowed values: follow_up, coordination_update, rescue_update, welfare_check, site_check, reporter_update, referral_check, warning_end, post_closure. |
| title | varchar(200) |  | No | Title of the task. |
| notes | text |  | Yes | Notes. |
| due_at | datetime |  | Yes | Due date and time. |
| status | varchar(12) |  | No | State of the follow-up. Allowed values: pending, done, cancelled. |
| referral_id | int | FK | Yes | Related referral. |
| created_by | int | FK | Yes | User who created it. |
| created_at | datetime |  | No | Date and time the record was created. |
| completed_at | datetime |  | Yes | Date and time completed. |
| completed_by | int | FK | Yes | User who completed it. |
| completion_note | text |  | Yes | Note on completion. |
| cancel_reason | varchar(255) |  | Yes | Why it was cancelled. |

**Table:** case_contact_logs  
**Description:** Contacts made about a case.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| log_id | int | PK | No | Unique identifier of the entry. |
| report_id | int | FK | No | Case. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| method | varchar(12) |  | No | How the contact was made. Allowed values: in_person, phone, email, message, letter, other. |
| with_whom | varchar(200) |  | No | Person contacted. |
| summary | text |  | No | What was discussed. |
| outcome | varchar(20) |  | No | Result of the contact. Allowed values: cooperative, denied_ownership, no_response, other. |
| contact_at | datetime |  | No | Date and time of the contact. |
| logged_by | int | FK | Yes | User who recorded it. |
| created_at | datetime |  | No | Date and time the record was created. |

**Table:** case_alerts  
**Description:** Notification alerts a Leader schedules for a lost or found case.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| alert_id | int | PK | No | Unique identifier of the alert. |
| report_id | int | FK | No | Case of the alert. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| title | varchar(80) |  | No | Title of the notification. |
| message | varchar(300) |  | No | Message of the notification. |
| include_photo | tinyint(1) |  | No | Whether the animal's photo is included. |
| destination | varchar(12) |  | No | Page opened when the notification is tapped. Allowed values: notice, sighting, claim, inbox. |
| audience | varchar(10) |  | No | Who receives the alert. Allowed values: all, helpers. |
| mode | varchar(8) |  | No | When the alert is sent. Allowed values: now, later, repeat. |
| repeat_kind | varchar(8) |  | Yes | How the alert repeats. Allowed values: every, times. |
| every_minutes | int |  | Yes | Minutes between repeats. |
| times_of_day | varchar(120) |  | Yes | Times of day to send. |
| start_at | datetime |  | No | Date and time to start. |
| end_kind | varchar(10) |  | Yes | What ends the repetition. Allowed values: resolved, date, count. |
| end_at | datetime |  | Yes | Date and time it ends. |
| max_sends | int |  | Yes | Highest number of sends. |
| status | varchar(10) |  | No | State of the alert. Allowed values: scheduled, active, paused, finished, stopped, cancelled. |
| next_send_at | datetime |  | Yes | Date and time of the next send. |
| sends_done | int |  | No | Number of sends made. |
| stop_reason | varchar(255) |  | Yes | Why it stopped. |
| client_request_id | varchar(64) | UQ | Yes | Code that prevents a repeated submission. |
| created_by | int | FK | Yes | User who created it. |
| created_at | datetime |  | No | Date and time the record was created. |
| updated_at | datetime |  | No | Date and time the record was last changed. |
| stopped_at | datetime |  | Yes | Date and time stopped. |
| stopped_by | int | FK | Yes | User who stopped it. |

**Table:** case_alert_sends  
**Description:** Each time a scheduled alert was sent.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| send_id | int | PK | No | Unique identifier of the send. |
| alert_id | int | FK, UQ | No | Alert sent. Unique together with slot_at. |
| slot_at | datetime | UQ | No | Planned date and time. Unique together with alert_id. |
| status | varchar(10) |  | No | Result of the send. Allowed values: sent. |
| recipients | int |  | No | Number of recipients. |
| skipped_before | int |  | No | Number of earlier planned sends that were skipped. |
| sent_at | datetime |  | No | Date and time sent. |

## 8. Complaints, Warnings and Owner Follow-up

**Table:** complaint_respondents  
**Description:** People confirmed as responsible for an animal.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| respondent_id | int | PK | No | Unique identifier of the person. |
| subdivision_id | int | FK, UQ | No | Subdivision the record belongs to. Unique together with user_id. |
| user_id | int | FK, UQ | Yes | Resident account, if any. Unique together with subdivision_id. |
| name | varchar(150) |  | No | Name of the person. |
| address | varchar(255) |  | No | House address. |
| created_by | int | FK | Yes | User who recorded the person. |
| created_at | datetime |  | No | Date and time the record was created. |

**Table:** complaint_findings  
**Description:** The Leader's findings on an animal complaint.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| report_id | int | PK, FK | No | Complaint report. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| policy_id | varchar(60) |  | Yes | Subdivision rule that was broken. |
| policy_title | varchar(200) |  | Yes | Title of the rule. |
| policy_reference | varchar(200) |  | Yes | Reference of the rule. |
| no_rule | tinyint(1) |  | No | Whether no rule applies. |
| respondent_id | int | FK | Yes | Person responsible. |
| respondent_evidence | json |  | Yes | Evidence for naming the person. |
| respondent_note | text |  | Yes | Note on the person. |
| respondent_by | int | FK | Yes | User who named the person. |
| respondent_at | datetime |  | Yes | Date and time named. |
| check_note | text |  | Yes | Note on what was checked. |
| check_by | int | FK | Yes | User who checked. |
| check_at | datetime |  | Yes | Date and time checked. |
| ruled_out | json |  | Yes | People or pets ruled out. |
| separate_from_report_id | int | FK | Yes | Report it was judged separate from. |
| separate_by | int | FK | Yes | User who judged it. |
| separate_at | datetime |  | Yes | Date and time of that judgement. |
| created_at | datetime |  | No | Date and time the record was created. |
| updated_at | datetime |  | No | Date and time the record was last changed. |

**Table:** complaint_offenses  
**Description:** Counted offenses of a person under a rule.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| offense_id | int | PK | No | Unique identifier of the offense. |
| report_id | int | FK | No | Complaint report. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| respondent_id | int | FK | No | Person responsible. |
| policy_id | varchar(60) |  | No | Rule broken. |
| policy_title | varchar(200) |  | No | Title of the rule. |
| policy_reference | varchar(200) |  | Yes | Reference of the rule. |
| counted | tinyint(1) |  | No | Whether it counts as an offense. |
| offense_number | int |  | Yes | First, second or later offense. |
| incident_at | datetime |  | No | Date and time of the incident. |
| note | text |  | Yes | Reason or note. |
| confirmed_by | int | FK | Yes | User who confirmed it. |
| confirmed_at | datetime |  | No | Date and time confirmed. |
| voided_at | datetime |  | Yes | Date and time it was cancelled. |
| voided_by | int | FK | Yes | User who cancelled it. |
| void_reason | text |  | Yes | Reason for cancelling. |

**Table:** enforcement_steps  
**Description:** Actions the rule requires for a counted offense.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| step_id | int | PK | No | Unique identifier of the step. |
| offense_id | int | FK, UQ | No | Offense. Unique together with kind. |
| report_id | int | FK | No | Complaint report. |
| kind | varchar(20) | UQ | No | Kind of step. Allowed values: letter_1, letter_2, summons, fine, meeting. Unique together with offense_id. |
| state | varchar(20) |  | No | Progress of the step. Allowed values: to_prepare, prepared, issued, delivered, not_delivered, waiting, scheduled, attended, absent, asked_new_date, to_impose, imposed, paid, to_arrange, arranged, held, not_held. |
| due_at | datetime |  | Yes | Due date and time. |
| details | json |  | Yes | Current details of the step. |
| referral_id | int | FK | Yes | Related referral. |
| created_at | datetime |  | No | Date and time the record was created. |
| updated_at | datetime |  | No | Date and time the record was last changed. |

**Table:** enforcement_step_events  
**Description:** Events recorded on an enforcement step.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| event_id | int | PK | No | Unique identifier of the event. |
| step_id | int | FK | No | Enforcement step. |
| report_id | int | FK | No | Complaint report. |
| kind | varchar(30) |  | No | Kind of event. Allowed values: scheduled, prepared, issued, delivered, not_delivered, attended, absent, asked_new_date, rescheduled, imposed, paid, arranged, held, not_held. |
| occurred_at | datetime |  | No | Date and time it happened. |
| details | json |  | Yes | Details of the event. |
| recorded_by | int | FK | Yes | User who recorded it. |
| recorded_at | datetime |  | No | Date and time recorded. |
| client_request_id | varchar(64) | UQ | Yes | Code that prevents a repeated entry. |

**Table:** owner_warnings  
**Description:** Official warnings issued to pet owners.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| warning_id | int | PK | No | Unique identifier of the warning. |
| user_id | int | FK | No | Person warned. |
| pet_id | int | FK | Yes | Pet concerned. |
| report_id | int | FK | Yes | Related report. |
| issued_by | int | FK | No | Officer who issued it. |
| warning_level | enum |  | No | Level of the warning. Allowed values: Notice, 1st Warning, 2nd Warning, Final Notice / Escalation. |
| violation_type | enum |  | No | Kind of violation. Allowed values: Free-Roaming Unleashed, Nuisance / Aggressive Behavior, Overdue Vaccination, Repeated Impoundment Retrieval, Other. |
| description | text |  | No | Description of the violation. |
| fine_amount | decimal(10,2) |  | Yes | Amount of the fine recorded. |
| status | enum |  | No | State of the warning. Allowed values: Pending, Acknowledged, Appealed, Resolved. |
| acknowledged_at | timestamp |  | Yes | Date and time acknowledged. |
| policy_id | varchar(60) |  | Yes | Rule applied. |
| policy_title | varchar(200) |  | Yes | Title of the rule. |
| policy_reference | varchar(200) |  | Yes | Reference of the rule. |
| observation_days | int |  | Yes | Observation period in days. |
| follow_up_at | datetime |  | Yes | Follow-up date and time. |
| warning_category | varchar(120) |  | Yes | Category of the warning. (Allowed values not verified.) |
| warning_subject | varchar(255) |  | Yes | Subject of the warning. |
| additional_details | text |  | Yes | Other details. |
| supporting_documents | text |  | Yes | Attached documents. |
| admin_notes | text |  | Yes | Notes of the office. |
| workflow_status | varchar(40) |  | Yes | Progress of the warning. Allowed values: Sent, Acknowledged, Responded, Closed. |
| owner_response | text |  | Yes | Owner's reply. |
| owner_responded_at | datetime |  | Yes | Date and time of the reply. |
| thread_id | int |  | Yes | Conversation about the warning. |
| client_request_id | varchar(64) |  | Yes | Code that prevents a repeated submission. |
| created_at | timestamp |  | Yes | Date and time the record was created. |
| updated_at | timestamp |  | Yes | Date and time the record was last changed. |

**Table:** warning_letter_templates  
**Description:** Warning letter templates of a subdivision.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| template_id | int | PK | No | Unique identifier of the template. |
| subdivision_id | int | FK | Yes | Subdivision the record belongs to. |
| name | varchar(150) |  | No | Name of the template. |
| description | varchar(500) |  | Yes | Description. |
| warning_level | varchar(50) |  | Yes | Warning level the template applies to; empty means any level. Allowed values: Notice, 1st Warning, 2nd Warning, Final Notice / Escalation. |
| source_type | varchar(20) |  | No | How the template was made. Allowed values: editor, docx_import. |
| status | varchar(20) |  | No | State of the template. Allowed values: active, archived. |
| is_default | tinyint(1) |  | No | Whether it is the default template. |
| current_version_id | int |  | Yes | Version now in use. |
| created_by | int | FK | Yes | User who created it. |
| updated_by | int | FK | Yes | User who last changed it. |
| created_at | datetime |  | No | Date and time the record was created. |
| updated_at | datetime |  | No | Date and time the record was last changed. |

**Table:** warning_letter_template_versions  
**Description:** Saved versions of each letter template.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| version_id | int | PK | No | Unique identifier of the version. |
| template_id | int | FK | No | Template. |
| version_number | int |  | No | Version number. |
| subject_template | varchar(255) |  | No | Subject text with placeholders. |
| body_template | longtext |  | No | Body text with placeholders. |
| html_template | longtext |  | Yes | Formatted version of the letter. |
| source_filename | varchar(255) |  | Yes | Name of the imported file. |
| source_docx_bytes | longblob |  | Yes | Imported Word file. |
| placeholders_used | json |  | Yes | Placeholders found in the template. |
| change_note | varchar(500) |  | Yes | Note on the change. |
| created_by | int | FK | Yes | User who created the version. |
| created_at | datetime |  | No | Date and time the record was created. |

**Table:** generated_warning_letters  
**Description:** Warning letters as they were issued.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| letter_id | int | PK | No | Unique identifier of the letter. |
| warning_reference | varchar(40) | UQ | No | Reference number of the warning. |
| subdivision_id | int | FK | Yes | Subdivision the record belongs to. |
| warning_id | int | FK | Yes | Related warning. |
| complaint_step_id | int | FK | Yes | Related enforcement step. |
| report_id | int | FK | Yes | Related report. |
| case_reference | varchar(40) |  | No | Reference number of the case. |
| recipient_user_id | int | FK | Yes | Account of the recipient. |
| recipient_name | varchar(150) |  | No | Name of the recipient. |
| recipient_address | varchar(255) |  | Yes | Address of the recipient. |
| pet_id | int | FK | Yes | Pet concerned. |
| pet_name | varchar(150) |  | Yes | Name of the pet. |
| pet_type | varchar(50) |  | Yes | Kind of animal. |
| warning_level | varchar(50) |  | No | Level of the warning. Allowed values: Notice, 1st Warning, 2nd Warning, Final Notice / Escalation. |
| policy_id | varchar(60) |  | Yes | Rule applied. |
| policy_reference | varchar(200) |  | Yes | Reference of the rule. |
| template_id | int | FK | Yes | Template used. |
| template_name | varchar(150) |  | No | Name of the template. |
| template_version_id | int | FK | Yes | Version used. |
| template_version_number | int |  | No | Version number. |
| rendered_subject | varchar(255) |  | No | Final subject. |
| rendered_body | longtext |  | No | Final text. |
| rendered_html | longtext |  | No | Final formatted letter. |
| placeholders_json | json |  | Yes | Values placed into the template. |
| issued_by | int | FK | Yes | Officer who issued it. |
| issued_by_name | varchar(150) |  | No | Name of the officer. |
| issued_at | datetime |  | No | Date and time issued. |
| notification_id | int | FK | Yes | Notification sent for the letter. |
| notification_status | varchar(30) |  | No | Delivery state of the notification. Allowed values: pending, sent, delivered, failed, not_applicable. |
| notification_error | varchar(500) |  | Yes | Delivery error. |
| notification_created_at | datetime |  | Yes | Date and time the notification was made. |
| notification_sent_at | datetime |  | Yes | Date and time it was sent. |
| viewed_at | datetime |  | Yes | Date and time the recipient opened the letter. |
| retry_count | int |  | No | Number of resend attempts. |
| last_retry_at | datetime |  | Yes | Date and time of the last attempt. |
| created_at | datetime |  | No | Date and time the record was created. |
| updated_at | datetime |  | No | Date and time the record was last changed. |

**Table:** owner_followups  
**Description:** Observation periods given to pet owners.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| followup_id | int | PK | No | Unique identifier of the observation. |
| report_id | int | FK | No | Related report. |
| pet_id | int | FK | Yes | Pet under observation. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| leader_id | int | FK | No | Leader handling it. |
| owner_id | int | FK | Yes | Owner's account. |
| owner_name | varchar(150) |  | Yes | Owner's name. |
| owner_phone | varchar(50) |  | Yes | Owner's phone number. |
| owner_address | varchar(255) |  | Yes | Owner's address. |
| status | enum |  | No | State of the observation. Allowed values: observing, complied, closed, escalated, cancelled. |
| due_at | datetime |  | No | Date and time it is due. |
| duration_days | int |  | No | Length in days. |
| notes | text |  | Yes | Notes. |
| is_extended | tinyint(1) |  | No | Whether it was extended. |
| extended_at | datetime |  | Yes | Date and time extended. |
| extended_by | int | FK | Yes | User who extended it. |
| extension_reason | text |  | Yes | Reason for the extension. |
| extension_days | int |  | Yes | Days added. |
| compliance_notes | text |  | Yes | Notes on compliance. |
| closed_at | datetime |  | Yes | Date and time closed. |
| closed_by | int | FK | Yes | User who closed it. |
| close_reason | text |  | Yes | Reason for closing. |
| owner_acknowledged_at | datetime |  | Yes | Date and time the owner acknowledged it. |
| owner_acknowledgement_method | varchar(50) |  | Yes | How the owner acknowledged the observation. Allowed values: account, verbal, phone. |
| owner_notes | text |  | Yes | Notes of the owner. |
| owner_photo_url | varchar(255) |  | Yes | Photo sent by the owner. |
| owner_photo_submitted_at | datetime |  | Yes | Date and time of that photo. |
| reminder_sent_at | datetime |  | Yes | Date and time a reminder was sent. |
| due_notice_sent_at | datetime |  | Yes | Date and time the due notice was sent. |
| update_reminder_sent_at | datetime |  | Yes | Date and time the update reminder was sent. |
| created_at | datetime |  | Yes | Date and time the record was created. |
| updated_at | datetime |  | Yes | Date and time the record was last changed. |

## 9. Messaging, Notices and Notifications

**Table:** case_message_threads  
**Description:** Conversations between residents and the subdivision office.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| thread_id | int | PK | No | Unique identifier of the conversation. |
| subdivision_id | int | FK | No | Subdivision the record belongs to. |
| kind | varchar(8) |  | No | Kind of conversation. Allowed values: direct, bridge, general. |
| report_id | int | FK | Yes | Report discussed, if any. |
| related_report_id | int | FK | Yes | Second report, for a bridge conversation. |
| match_id | int |  | Yes | Match it was opened for. |
| link_id | int |  | Yes | Case link it was opened for. |
| subject | varchar(160) |  | Yes | Subject of the conversation. |
| status | varchar(8) |  | No | State of the conversation. Allowed values: open, closed. |
| closed_at | datetime |  | Yes | Date and time closed. |
| closed_by | int | FK | Yes | User who closed it. |
| close_reason | text |  | Yes | Reason for closing. |
| close_trigger | varchar(20) |  | Yes | Event that closed the conversation. Allowed values: case_closed, link_removed, manual. |
| created_by | int | FK | Yes | User who started it. |
| created_at | datetime |  | No | Date and time the record was created. |

**Table:** case_message_members  
**Description:** People taking part in a conversation.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| member_id | int | PK | No | Unique identifier of the membership. |
| thread_id | int | FK, UQ | No | Conversation. Unique together with user_id. |
| user_id | int | FK, UQ | No | User. Unique together with thread_id. |
| role | varchar(10) |  | No | Role of the member in the conversation. Allowed values: leader, owner, finder, reporter, resident, pet_owner. |
| report_id | int |  | Yes | Report the member speaks for. |
| last_read_message_id | int |  | No | Last message read. |
| last_delivered_message_id | int |  | No | Last message delivered. |
| joined_at | datetime |  | No | Date and time joined. |

**Table:** case_messages  
**Description:** Messages in a conversation.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| message_id | int | PK | No | Unique identifier of the message. |
| thread_id | int | FK | No | Conversation. |
| sender_id | int | FK | Yes | Sender (empty for a system message). |
| kind | varchar(8) |  | No | Kind of message. Allowed values: message, system. |
| body | text |  | No | Text of the message. |
| client_request_id | varchar(64) | UQ | Yes | Code that prevents a repeated message. |
| created_at | datetime |  | No | Date and time the record was created. |

**Table:** chat_threads  
**Description:** Chat threads about reports and direct matches.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| thread_id | int | PK | No | Unique identifier of the thread. |
| thread_type | enum |  | No | Kind of thread. Allowed values: Report, Direct. |
| related_id | int |  | Yes | ID of the related report or match. |
| created_by | int | FK | No | User who started it. |
| recipient_id | int | FK | No | User receiving it. |
| title | varchar(255) |  | Yes | Title of the thread. |
| is_closed | tinyint(1) |  | No | Whether it is closed. |
| created_at | timestamp |  | Yes | Date and time the record was created. |
| updated_at | timestamp |  | Yes | Date and time the record was last changed. |

**Table:** chat_messages  
**Description:** Messages of a chat thread.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| message_id | int | PK | No | Unique identifier of the message. |
| thread_id | int | FK | No | Chat thread. |
| sender_id | int | FK | No | Sender. |
| message_text | text |  | No | Text of the message. |
| media_url | varchar(255) |  | Yes | Link to an attached file. |
| is_read | tinyint(1) |  | No | Whether it was read. |
| is_system | tinyint(1) |  | No | Whether the system wrote it. |
| sent_at | timestamp |  | Yes | Date and time sent. |

**Table:** announcement_categories  
**Description:** Kinds of announcements.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| category_id | int | PK | No | Unique identifier of the category. |
| category_name | varchar(100) | UQ | No | Name of the category. |
| description | text |  | Yes | Description. |
| created_at | datetime |  | Yes | Date and time the record was created. |

**Table:** announcements  
**Description:** Announcements and advisories posted to residents.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| announcement_id | int | PK | No | Unique identifier of the announcement. |
| subdivision_id | int | FK | Yes | Subdivision the record belongs to. |
| created_by | int | FK | No | User who posted it. |
| category_id | int | FK | Yes | Category. |
| title | varchar(255) |  | No | Title. |
| content | text |  | No | Full text. |
| visibility | enum |  | Yes | Who can see it. Allowed values: Public, Subdivision Only, Barangay Only. |
| priority_level | enum |  | Yes | Importance. Allowed values: Low, Normal, High, Emergency. |
| status | enum |  | Yes | State of the announcement. Allowed values: Draft, Published, Archived. |
| published_at | timestamp |  | Yes | Date and time published. |
| expires_at | timestamp |  | Yes | Date and time it expires. |
| created_at | timestamp |  | Yes | Date and time the record was created. |
| updated_at | timestamp |  | Yes | Date and time the record was last changed. |
| cover_image | varchar(255) |  | Yes | Link to the cover image. |

**Table:** announcement_media  
**Description:** Files attached to announcements.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| media_id | int | PK | No | Unique identifier of the file. |
| announcement_id | int | FK | No | Announcement. |
| file_url | varchar(255) |  | No | Link to the file. |
| media_type | enum |  | No | Kind of file. Allowed values: Image, Video, Document. |
| created_at | timestamp |  | Yes | Date and time the record was created. |
| caption | text |  | Yes | Caption. |
| uploaded_at | datetime |  | Yes | Date and time of upload. |

**Table:** notifications  
**Description:** Notifications shown inside the app.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| notification_id | int | PK | No | Unique identifier of the notification. |
| user_id | int | FK | No | Recipient. |
| type | varchar(50) |  | No | Kind of notification. (Allowed values not verified.) |
| title | varchar(255) |  | No | Title. |
| message | text |  | No | Message. |
| related_id | int |  | Yes | ID of the related record. |
| is_read | tinyint(1) |  | Yes | Whether it was read. |
| is_archived | tinyint(1) |  | Yes | Whether it was archived. |
| created_at | timestamp |  | Yes | Date and time the record was created. |

**Table:** user_notification_preferences  
**Description:** Notification choices of each user.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| preference_id | int | PK | No | Unique identifier of the setting. |
| user_id | int | FK, UQ | No | User. |
| email_reports | tinyint(1) |  | No | E-mail about reports. |
| email_rescues | tinyint(1) |  | No | E-mail about case activity (name kept from an earlier feature). |
| email_pet_matches | tinyint(1) |  | No | E-mail about pet matches. |
| email_claims | tinyint(1) |  | No | E-mail about claims. |
| email_reminders | tinyint(1) |  | No | E-mail reminders. |
| push_enabled | tinyint(1) |  | No | Whether push notifications are on. |
| push_reports | tinyint(1) |  | No | Push about reports. |
| push_rescues | tinyint(1) |  | No | Push about case activity (name kept from an earlier feature). |
| push_pet_matches | tinyint(1) |  | No | Push about pet matches. |
| push_claims | tinyint(1) |  | No | Push about claims. |
| push_messages | tinyint(1) |  | No | Push about messages. |
| push_lost_found_alerts | tinyint(1) |  | No | Push for lost and found alerts. |
| push_show_preview | tinyint(1) |  | No | Whether the message text shows on the lock screen. |
| updated_at | datetime |  | Yes | Date and time the record was last changed. |

**Table:** push_subscriptions  
**Description:** Devices that can receive push notifications.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| subscription_id | int | PK | No | Unique identifier of the device registration. |
| user_id | int | FK | No | User of the device. |
| channel | varchar(20) |  | No | Push service used. Allowed values: webpush, fcm. |
| endpoint | text |  | No | Delivery address of the device. |
| endpoint_hash | varchar(64) | UQ | No | Fingerprint of the address. |
| p256dh | varchar(255) |  | Yes | Encryption key of the browser. |
| auth | varchar(255) |  | Yes | Authentication value of the browser. |
| user_agent | varchar(255) |  | Yes | Browser or app used. |
| created_at | datetime |  | Yes | Date and time the record was created. |
| last_success_at | datetime |  | Yes | Date and time of the last successful delivery. |
| revoked_at | datetime |  | Yes | Date and time it was turned off. |

**Table:** push_deliveries  
**Description:** Each push notification to one device.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| delivery_id | int | PK | No | Unique identifier of the delivery. |
| notification_id | int | FK, UQ | No | Notification. Unique together with subscription_id. |
| subscription_id | int | FK, UQ | No | Device. Unique together with notification_id. |
| status | varchar(20) |  | No | State of the delivery. Allowed values: queued, sent, failed, skipped. |
| attempts | int |  | No | Number of tries. |
| next_attempt_at | datetime |  | Yes | Date and time of the next try. |
| last_error | varchar(500) |  | Yes | Last error. |
| sent_at | datetime |  | Yes | Date and time sent. |
| created_at | datetime |  | Yes | Date and time the record was created. |

**Table:** email_logs  
**Description:** E-mails sent or waiting to be sent.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| email_id | int | PK | No | Unique identifier of the e-mail. |
| user_id | int | FK | Yes | User concerned. |
| recipient_email | varchar(255) |  | No | Address it is sent to. |
| template_key | varchar(100) |  | No | Kind of e-mail. |
| subject | varchar(255) |  | No | Subject. |
| status | enum |  | No | Delivery state. Allowed values: Pending, Sent, Failed, Simulated, Expired. |
| attempts | int |  | No | Number of tries. |
| max_attempts | int |  | No | Highest number of tries. |
| error_message | text |  | Yes | Last error. |
| idempotency_key | varchar(120) | UQ | Yes | Code that prevents sending the same e-mail twice. |
| related_entity_type | varchar(50) |  | Yes | Kind of related record. |
| related_entity_id | int |  | Yes | ID of the related record. |
| text_body | longtext |  | Yes | Plain text content. |
| html_body | longtext |  | Yes | Formatted content. |
| next_attempt_at | datetime |  | Yes | Date and time of the next try. |
| last_attempt_at | datetime |  | Yes | Date and time of the last try. |
| created_at | datetime |  | Yes | Date and time the record was created. |
| sent_at | datetime |  | Yes | Date and time sent. |

## 10. AI and Audit

**Table:** ai_jobs  
**Description:** AI work waiting to run or already run.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| job_id | int | PK | No | Unique identifier of the job. |
| kind | varchar(20) |  | No | Kind of AI work. Allowed values: media, follow_up, backfill. |
| report_id | int |  | No | Report to process. |
| media_id | int |  | Yes | File to process. |
| payload | json |  | Yes | Extra information for the job. |
| status | varchar(20) |  | No | Progress of the job. Allowed values: queued, running, done, failed. |
| attempts | int |  | No | Number of tries. |
| max_attempts | int |  | No | Highest number of tries. |
| error | text |  | Yes | Last error. |
| available_at | datetime |  | No | Date and time the job may run. |
| locked_by | varchar(64) |  | Yes | Worker running the job. |
| started_at | datetime |  | Yes | Date and time started. |
| finished_at | datetime |  | Yes | Date and time finished. |
| created_at | datetime |  | Yes | Date and time the record was created. |

**Table:** ai_vision_comparisons  
**Description:** Stored AI comparisons of two photos.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| pair_key | varchar(64) | PK | No | Unique code of the compared pair. |
| result | json |  | No | Result of the comparison. |
| created_at | datetime |  | Yes | Date and time the record was created. |

**Table:** case_ai_insights  
**Description:** Stored AI Insights of a report.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| insight_id | int | PK | No | Unique identifier of the insight. |
| report_id | int | FK, UQ | No | Report. Unique together with content_hash. |
| content_hash | varchar(64) | UQ | No | Code of the report content used. Unique together with report_id. |
| summary | text |  | No | AI summary. |
| suggested_priority | varchar(10) |  | No | Priority suggested by AI. Allowed values: Urgent, High, Normal. |
| priority_confidence | varchar(10) |  | Yes | Confidence in the suggested priority. Allowed values: high, medium, low. |
| priority_reason | text |  | Yes | Reason for the priority. |
| category_mismatch | tinyint(1) |  | No | Whether the category may be wrong. |
| suggested_category | varchar(20) |  | Yes | Category suggested by AI. Allowed values: lost_pet, found_animal, nuisance, safety, injured, other. |
| category_reason | text |  | Yes | Reason for that suggestion. |
| evidence_check | text |  | Yes | Result of the evidence check. |
| guidance | text |  | Yes | Suggested next steps, missing information and recap. |
| model | varchar(60) |  | Yes | AI model used. |
| generated_by | int | FK | Yes | User who requested it. |
| generated_at | datetime |  | No | Date and time made. |

**Table:** analytics_ai_summaries  
**Description:** Stored AI summaries of the analytics page.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| summary_id | int | PK | No | Unique identifier of the summary. |
| subdivision_id | int | FK, UQ | No | Subdivision the record belongs to. Unique together with range_start, range_end, stats_hash. |
| range_start | date | UQ | No | Start of the period. Unique together with subdivision_id, range_end, stats_hash. |
| range_end | date | UQ | No | End of the period. Unique together with subdivision_id, range_start, stats_hash. |
| stats_hash | varchar(64) | UQ | No | Code of the statistics used. Unique together with subdivision_id, range_start, range_end. |
| trend_summary | text |  | No | Summary of the trend. |
| hotspot_explanation | text |  | No | Explanation of hotspots. |
| repeat_patterns | text |  | No | Repeated complaint patterns. |
| monthly_digest | text |  | No | Short monthly report. |
| model | varchar(60) |  | Yes | AI model used. |
| generated_by | int | FK | Yes | User who requested it. |
| generated_at | datetime |  | No | Date and time made. |

**Table:** audit_logs  
**Description:** Permanent record of who did what.

| Field Name | Data Type | Key | Null | Description |
|---|---|---|---|---|
| log_id | int | PK | No | Unique identifier of the entry. |
| user_id | int | FK | Yes | User who acted. |
| action | varchar(100) |  | No | Action done. |
| target_table | varchar(100) |  | Yes | Table affected. |
| target_id | int |  | Yes | ID of the affected record. |
| description | text |  | Yes | Description of the action. |
| ip_address | varchar(45) |  | Yes | Network address of the user. |
| user_agent | text |  | Yes | Browser or app used. |
| log_type | varchar(50) |  | No | Kind of log. (Allowed values not verified.) |
| old_values | json |  | Yes | Values before the change. |
| new_values | json |  | Yes | Values after the change. |
| created_at | timestamp |  | Yes | Date and time the record was created. |
