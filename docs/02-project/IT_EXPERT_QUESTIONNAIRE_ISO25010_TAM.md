# STRAYSAFE Software Quality & Acceptance Questionnaire (ISO/IEC 25010:2023 & TAM)

> **Status:** Current  
> **Updated:** 2026-12-05  
> **Aligned with:** StraySafe 2.0 (`docs/01-system/overview.md`, `docs/01-system/REPORT_LIFECYCLE_AND_FEATURES.md`, `docs/02-project/THESIS_AI_ADDITIONS_CHAPTERS_1-4_2026-11-25.md`)

---

**DR. YANGA'S COLLEGES, INC.**  
**Technology and Engineering College for Humanity**

## IT EXPERT / SYSTEM VALIDATION INSTRUMENT

**System Under Evaluation:** STRAYSAFE: Smart Stray Animal Reporting and Rescue System  
**Standard Applied:** ISO/IEC 25010:2023 & Technology Acceptance Model (TAM)  
**Research Title:** _________________________________________________________________  
_________________________________________________________________  
**Researcher/s:** _________________________________________________________________

---

## Evaluator Information

| Field | Details |
| :--- | :--- |
| **Evaluator Name:** | _________________________________________ |
| **Highest Educational Attainment:** | _________________________________________ |
| **Current Position/Title:** | _________________________________________ |
| **Email Address:** | _________________________________________ |
| **Date:** | _________________________________________ |
| **Signature:** | _________________________________________ |

**Area of Expertise:**  
☐ Software Engineering  
☐ Information Technology  
☐ Computer Science  
☐ Information Systems  
☐ Software Development  
☐ Research Methodology  
☐ Others: ___________________________

**Years of Professional / IT Experience:**  
☐ Less than 1 year  
☐ 1–3 years  
☐ 4–6 years  
☐ 7–10 years  
☐ More than 10 years

**Frequency of Using / Evaluating STRAYSAFE:**  
☐ Daily  
☐ Weekly  
☐ Monthly  
☐ First-Time User

---

## Purpose of the Evaluation

You are respectfully invited to evaluate **STRAYSAFE: Smart Stray Animal Reporting and Rescue System** using this Software Quality & Acceptance Questionnaire, based on the **ISO/IEC 25010:2023 Software Product Quality Model** and the **Technology Acceptance Model (TAM)**. Your evaluation aims to assess whether STRAYSAFE meets acceptable standards of software quality and user acceptance. Your ratings and recommendations will be used solely for this study's statistical analysis and for improving the system before wider deployment. Thank you for your valuable expertise.

## Informed Consent & Data Privacy Conforme: STRAYSAFE (DYCI Capstone)

Your participation in evaluating STRAYSAFE is voluntary. You may decline to answer any question at any time. All data processed during the evaluation will be handled in accordance with the **Data Privacy Act of 2012 (Republic Act No. 10173)**. This includes user identifiers, stray animal reports, incident locations, uploaded media, and survey responses. Responses are consolidated and used solely for statistical and research purposes, so individual answers remain confidential. Survey responses and system logs will be stored securely and made available only to the researchers and their thesis adviser, and will be destroyed once the study has been completed and officially defended. Any report, GPS location, photo, or video submitted during testing will be used only to verify that STRAYSAFE records, displays, and tracks cases correctly. Uploaded test photos may be processed by a third-party AI service (Google Gemini) strictly to generate advisory suggestions, with personal details excluded from text summaries.

## Rating Scale

*(Used for every item in this instrument — one scale, no exceptions)*

| Rating | Meaning |
| :---: | :--- |
| **4** | Strongly Agree |
| **3** | Agree |
| **2** | Disagree |
| **1** | Strongly Disagree |

*There is no neutral midpoint. This forced-choice scale is deliberate—every response commits to agreement or disagreement, which avoids respondents defaulting to an undecided middle option.*

---

## SECTION A — SOFTWARE QUALITY RATING (ISO/IEC 25010:2023)

For each statement, rate the STRAYSAFE system according to the technical evidence and functionality demonstrated to you.

| # | Sub-Characteristic | Question / Statement | 1 | 2 | 3 | 4 |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| **1.** | **FUNCTIONAL SUITABILITY** | *Measures whether STRAYSAFE provides the required functions and whether those functions correctly and appropriately support stray-animal reporting, monitoring, case management, external authority referrals, and administration.* | | | | |
| 1.1 | Functional Completeness | STRAYSAFE provides the required modules for submitting, validating, monitoring, and managing reports—including complete capture of animal, condition, location, and media information, case-lifecycle tracking, pet registry and QR tags, lost-and-found matching, complaint enforcement, external authority referrals, and administrative functions. | ☐ | ☐ | ☐ | ☐ |
| 1.2 | Functional Correctness | STRAYSAFE correctly stores, retrieves, and displays animal, incident, GPS, and case-status information. | ☐ | ☐ | ☐ | ☐ |
| 1.3 | Functional Correctness | The AI-assisted and rule-assisted features—including animal detection, suggested animal details, photo checks, look-alike pet comparison, optional case/analytics summaries, and related-report detection—produce advisory results consistent with their intended logic. | ☐ | ☐ | ☐ | ☐ |
| 1.4 | Functional Appropriateness | The reporting, case-management, mapping, notification, administrative, AI-assisted, prioritization, and external referral functions appropriately support the intended subdivision animal-management workflow. | ☐ | ☐ | ☐ | ☐ |
| **2.** | **PERFORMANCE EFFICIENCY** | *Measures response time, resource utilization, and capacity during important STRAYSAFE operations.* | | | | |
| 2.1 | Time Behaviour | STRAYSAFE loads pages, processes report submissions, updates case records, renders GPS/map details, and delivers notifications within an acceptable response time. | ☐ | ☐ | ☐ | ☐ |
| 2.2 | Time Behaviour | STRAYSAFE AI image processing and advisory analysis complete within an acceptable time. | ☐ | ☐ | ☐ | ☐ |
| 2.3 | Resource Utilization | STRAYSAFE uses system resources efficiently: media uploads, image processing, and database queries do not cause excessive slowdown. | ☐ | ☐ | ☐ | ☐ |
| 2.4 | Capacity | The system and database can accommodate growing numbers of users, reports, images, and case records, and handle concurrent users without unacceptable degradation. | ☐ | ☐ | ☐ | ☐ |
| **3.** | **COMPATIBILITY** | *Measures whether STRAYSAFE can operate appropriately with supported devices, platforms, services, APIs, and connected system components.* | | | | |
| 3.1 | Co-existence | STRAYSAFE operates without interfering with, or creating resource conflicts with, other applications or services in its supported environment. | ☐ | ☐ | ☐ | ☐ |
| 3.2 | Co-existence | STRAYSAFE maintains consistent appearance and non-conflicting operation across supported web browsers and Android mobile environments (smartphones, tablets, and computers). | ☐ | ☐ | ☐ | ☐ |
| 3.3 | Interoperability | The frontend, backend, database, mapping, media storage, notification, and AI components, APIs, and external services exchange data correctly, consistently, and accurately. | ☐ | ☐ | ☐ | ☐ |
| 3.4 | Interoperability | STRAYSAFE interacts smoothly with standard device hardware and platform services, such as camera capture, QR code scanning, and GPS location services. | ☐ | ☐ | ☐ | ☐ |
| **4.** | **INTERACTION CAPABILITY** | *Measures the technical quality of user interaction, including recognizability, learnability, operability, and error protection.* | | | | |
| 4.1 | Appropriateness Recognizability | System functions and controls, such as reporting, case tracking, mapping, and notifications, are clearly identified and easy to recognize. | ☐ | ☐ | ☐ | ☐ |
| 4.2 | Learnability | The interface and workflow can be learned with minimal technical assistance, supported by sufficient prompts, labels, and navigation. | ☐ | ☐ | ☐ | ☐ |
| 4.3 | Operability | Controls and navigation operate consistently across modules. | ☐ | ☐ | ☐ | ☐ |
| 4.4 | User Error Protection | STRAYSAFE validates required fields, gives clear feedback on invalid or incomplete input, and provides confirmation against accidental operations. | ☐ | ☐ | ☐ | ☐ |
| **5.** | **RELIABILITY** | *Measures whether STRAYSAFE consistently performs required functions and remains dependable during operation.* | | | | |
| 5.1 | Faultlessness | Major functions, including report submission, case updates, data retrieval, and notifications, operate consistently without frequent errors. | ☐ | ☐ | ☐ | ☐ |
| 5.2 | Availability | STRAYSAFE remains accessible and operational, with important functions available, under normal operating conditions. | ☐ | ☐ | ☐ | ☐ |
| 5.3 | Fault Tolerance | STRAYSAFE handles temporary processing, AI service, or network problems appropriately without blocking core reporting workflows. | ☐ | ☐ | ☐ | ☐ |
| 5.4 | Recoverability | STRAYSAFE restores normal operation after temporary interruptions without excessive manual intervention. | ☐ | ☐ | ☐ | ☐ |
| **6.** | **SECURITY** | *Measures protection of accounts, personal information, incident data, access rights, and important system actions.* | | | | |
| 6.1 | Confidentiality | Sensitive user, incident, and personal information is accessible only to authorized users and roles, and public notices exclude private reporter and owner details. | ☐ | ☐ | ☐ | ☐ |
| 6.2 | Integrity | Animal, location, and incident information is protected from unauthorized or unintended modification. | ☐ | ☐ | ☐ | ☐ |
| 6.3 | Accountability | Audit trails, case histories, and system logs record significant activities—such as logins, report updates, account changes, and case, warning, and referral actions—in enough detail for investigation. | ☐ | ☐ | ☐ | ☐ |
| 6.4 | Authenticity | STRAYSAFE verifies user credentials before granting access, and authenticated identity is associated with protected system activities. | ☐ | ☐ | ☐ | ☐ |
| **7.** | **MAINTAINABILITY** | *Measures how easily STRAYSAFE can be analyzed, modified, and tested throughout its software lifecycle.* | | | | |
| 7.1 | Modularity | STRAYSAFE is organized into well-defined modules with clear functional boundaries, so changes to one module have minimal impact on others. | ☐ | ☐ | ☐ | ☐ |
| 7.2 | Analysability | The code structure, logs, and technical documentation are sufficient for developers to understand the system and identify problems. | ☐ | ☐ | ☐ | ☐ |
| 7.3 | Modifiability | Features, database structures, and components can be modified systematically without extensive changes to unrelated modules. | ☐ | ☐ | ☐ | ☐ |
| 7.4 | Testability | Modules can be tested independently, and the system supports unit and integration testing. | ☐ | ☐ | ☐ | ☐ |
| **8.** | **FLEXIBILITY** | *Measures the ability of STRAYSAFE to adapt to different users, devices, operational requirements, and future system changes.* | | | | |
| 8.1 | Adaptability | STRAYSAFE accommodates different reporting scenarios, subdivision configurations, and user roles without separate applications. | ☐ | ☐ | ☐ | ☐ |
| 8.2 | Scalability | The architecture, database, and backend can expand to support more users, incident reports, and data without major redesign. | ☐ | ☐ | ☐ | ☐ |
| 8.3 | Installability | STRAYSAFE can be configured and deployed consistently across supported development, testing, and deployment environments without unnecessary complexity. | ☐ | ☐ | ☐ | ☐ |
| 8.4 | Replaceability | Components, technologies, or external services can be replaced or upgraded without complete redevelopment while preserving core functionality. | ☐ | ☐ | ☐ | ☐ |
| **9.** | **SAFETY** | *Measures whether STRAYSAFE helps prevent or reduce unacceptable risks and supports safe reporting, incident triage, and external referral operations.* | | | | |
| 9.1 | Operational Constraint | STRAYSAFE promotes safe reporting and coordination with subdivision security or external authorities (such as the Barangay, City Veterinary Office, or Animal Control) rather than direct confrontation with dangerous animals. | ☐ | ☐ | ☐ | ☐ |
| 9.2 | Risk Identification | Animal condition, location, and incident information help identify urgent or high-priority reports for risk assessment and prioritization. | ☐ | ☐ | ☐ | ☐ |
| 9.3 | Fail Safe | STRAYSAFE prevents incomplete or invalid critical information from being treated as a complete report and provides appropriate safeguards. | ☐ | ☐ | ☐ | ☐ |
| 9.4 | Hazard Warning | STRAYSAFE provides safety advisories and alerts for potentially hazardous animal incidents and communicates hazard information clearly to appropriate users or responders. | ☐ | ☐ | ☐ | ☐ |

---

## SECTION B — USER ACCEPTANCE RATING (TAM)

Please rate the following statements based on your experience with STRAYSAFE using the 1–4 agreement scale.

| # | Statement / Indicator | 1 | 2 | 3 | 4 |
| :---: | :--- | :---: | :---: | :---: | :---: |
| **1.** | **PERCEIVED USEFULNESS (PU)** | | | | |
| 1.1 | Using STRAYSAFE makes reporting stray and lost animals more organized and effective than using informal communication channels. | ☐ | ☐ | ☐ | ☐ |
| 1.2 | STRAYSAFE enables reporters to provide more complete and structured information, including images and coordinates, to subdivision leaders and responding authorities. | ☐ | ☐ | ☐ | ☐ |
| 1.3 | Case-status updates and notifications keep reporters informed about case actions and updates taken after report submission. | ☐ | ☐ | ☐ | ☐ |
| 1.4 | Overall, STRAYSAFE is useful in facilitating prompt community reporting and stray animal welfare management. | ☐ | ☐ | ☐ | ☐ |
| **2.** | **PERCEIVED EASE OF USE (PEOU)** | | | | |
| 2.1 | The report submission workflow, including media attachment and location selection, is straightforward for a first-time community reporter. | ☐ | ☐ | ☐ | ☐ |
| 2.2 | STRAYSAFE displays interface controls, labels, and forms in a clear and organized manner. | ☐ | ☐ | ☐ | ☐ |
| 2.3 | Monitoring case status and reviewing notifications requires minimal effort from users. | ☐ | ☐ | ☐ | ☐ |
| 2.4 | Overall, STRAYSAFE is intuitive and manageable to operate without requiring technical guidance. | ☐ | ☐ | ☐ | ☐ |

---

## Overall Recommendation

*Please check one.*

- ☐ Accept the system as ready for deployment
- ☐ Accept with minor improvements recommended
- ☐ Accept after major improvements
- ☐ Not ready — requires significant rework

## Specific Recommendations

*Please provide your comments and suggestions for improving STRAYSAFE.*

_________________________________________________________________  
_________________________________________________________________  
_________________________________________________________________

---

## Summary Score Sheets

### PART 1: ISO/IEC 25010:2023 Software Quality Score

| Quality Characteristic | Rating (1–4) for Q1 | Rating (1–4) for Q2 | Rating (1–4) for Q3 | Rating (1–4) for Q4 | Total Score |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 1. Functional Suitability | | | | | /16 |
| 2. Performance Efficiency | | | | | /16 |
| 3. Compatibility | | | | | /16 |
| 4. Interaction Capability | | | | | /16 |
| 5. Reliability | | | | | /16 |
| 6. Security | | | | | /16 |
| 7. Maintainability | | | | | /16 |
| 8. Flexibility | | | | | /16 |
| 9. Safety | | | | | /16 |
| **GRAND TOTAL (ISO)** | | | | | **/144** |

### PART 2: Technology Acceptance Model (TAM) Score

| TAM Construct | Q1 | Q2 | Q3 | Q4 | Total Score (Max 16) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Perceived Usefulness (PU) | | | | | /16 |
| Perceived Ease of Use (PEOU) | | | | | /16 |
| **GRAND TOTAL (TAM)** | | | | | **/32** |

*This survey was developed in accordance with ISO/IEC 25010:2023 and the TAM framework for validating STRAYSAFE's technical quality and user acceptance. All responses are treated with absolute confidentiality.*

---

## Evaluator's Certification

I hereby certify that I have carefully evaluated the STRAYSAFE system based on the ISO/IEC 25010:2023 Software Product Quality Model and the Technology Acceptance Model. My ratings and recommendations reflect my professional assessment of the system.

**Evaluator's Name:** ___________________________________  
**Signature:** _________________________________________  
**Date:** _____________________________________________
