<!-- Slide number: 1 -->
# Next Gen AppsProject Status
Date: 24 July 2026

<!-- Slide number: 2 -->
# Programme Timeline as of 17 July
NetSuite Finance &
Order-to-Bill Go-live
Salesforce Go-live w/ CRM, Quote & Order
Today

| 1H 2026 |  |  |  |  |  | 2H 2026 |  |  |  |  |  | 1H 2027 |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec | Jan | Feb | Mar | Apr | May | Jun |
|  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
Phase 1 – Salesforce CRM & Quote to Order

![Download Odoo Logo in SVG Vector or PNG File Format - Logo.wine](Picture8202.jpg)

![](Picture46.jpg)
Discovery & Design
Config & Build (Incl. Data Migration)
UAT Round 1
UAT
Round 2
Phase 2A – NetSuite Financials

![NetSuite Logo and symbol, meaning, history, PNG, brand](Picture45.jpg)
Data Migration
CRP
UAT
Training
Discovery & BRD
Solution Design
Solution Build
QA
UAT
Go-Live Preparation
PR and Cutover
After Go-Live Support
On-going Support
Custom Invoicing Engine Development
Phase 2B – Order to Bill, Provisioning, and Case Management Implementation
Integration

![](Picture29.jpg)
Solution Design
Implementation, Development & QA
UAT, Training & Cutover

### Notes:

<!-- Slide number: 3 -->
# Key implementation activities for the next 2 weeks

SFDC
NetSuite

![SFDC cloud](Graphic28.jpg)

![NetSuite database](Graphic29.jpg)

Finalise the SoW for OneStream integration from Spaulding Ridge

PHASE 1
Go-Live preparation
Follow up with PSGC on the timeline of the Custom Invoicing Engine to evaluate timeliness to meet with 1 December live

Work with PSGC to provide feedback on the configured functionalities / features

PHASE 2
Follow up on the initial planning; verify the solution to bridge Phase 1 and Phase 2

<!-- Slide number: 4 -->
01
# License & Implementation Cost Updates

<!-- Slide number: 5 -->
# Budget vs Actual Summary – Licenses
2026 BUDGET
$969,606
Total License Budget
TOTAL COMMITTED
$1,024,311
Actual to Date
(OVER) / REMAINING
($54,705)
Budget Balance
UTILISATION
106%
Of Budget Used

| Product | 2026 Budget | Current Committed | Remaining | % Used | Status |
| --- | --- | --- | --- | --- | --- |
| Salesforce | $314,134 | $357,370 | ($43,236) | 114% | Over the Budget |
| NetSuite | $283,428 | $287,882 | ($4,454) | 102% | Over the Budget |
| OneStream | $125,000 | $121,440 | $3,560 | 97% | Near Limit |
| Odoo | $120,000 | $111,362 | $8,638 | 93% | Near Limit |
| NetGain | $54,000 | $69,162 | ($15,162) | 128% | Over the Budget |
| Workato (iPaaS) | $30,000 | $49,050 | ($19,050) | 164% | Over the Budget |
| Rydoo | $18,540 | $18,540 | $0 | 100% | Fully utilised |
| Limble | $9,504 | $9,504 | $0 | 100% | Fully utilised |
| Pyango | $15,000 | $0 | $15,000 | 0% | Pending |
| Total | $969,606 | $1,024,311 | ($54,705) | 106% |  |
Latest Change:
1) Signed the quotation to purchase NetSuite Advanced Revenue Management (Standard) licence.

<!-- Slide number: 6 -->
# Budget vs Actual Summary – Implementation
2026 BUDGET
$1,973,500
Total Implementation Budget
TOTAL COMMITTED
$1,588,057
Actual to Date
REMAINING
$385,443
Budget Balance
UTILISATION
80%
Of Budget Used

| Product | 2026 Budget | Current Committed | Remaining | % Used | Status |
| --- | --- | --- | --- | --- | --- |
| Salesforce (GoKarya) | $503,500 | $510,840 | ($7,340) | 101% | Over the Budget |
| NetSuite (Motiv / PSGC) | $834,000 | $868,227 | ($34,227) | 104% | Over the Budget |
| Consultancy (Data / Integration) | $125,000 | $21,007 | $103,993 | 17% | In Progress |
| Workato (iPaaS) | $75,000 | $94,830 | ($19,830) | 126% | Over the Budget |
| Training | $95,000 | $23,980 | $71,020 | 25% | In Progress |
| Bank Integration | $100,000 | $0 | $100,000 | 0% | Pending |
| OneStream | $85,000 | $13,080 | $71,920 | 15% | In Progress |
| Odoo | $75,000 | $0 | $75,000 | 0% | Pending |
| Limble | $25,000 | $9,810 | $15,190 | 39% | In Progress |
| Rydoo | $20,000 | $15,545 | $4,455 | 78% | In Progress |
| Pyango | $20,000 | $0 | $20,000 | 0% | Pending |
| NetGain | $16,000 | $30,738 | ($14,738) | 192% | Over the Budget |
| Total | $1,973,500 | $1,588,057 | $385,443 | 80% |  |

<!-- Slide number: 7 -->
# Below are the outstanding cost items to be addressed in the next two weeks

Salesforce (SFDC)
NetSuite (NS)

LICENSES
LICENSES (2026)

Nil
$-
Nil
$-

IMPLEMENTATION
IMPLEMENTATION

Add: Case Management Implementation
$14K
Add: OneStream Integration (Spaulding Ridge)
+$TBD

TOTAL
$14K

TOTAL (net)
$TBD

<!-- Slide number: 8 -->
02
# Salesforce Phase 1 Implementation
CRM and Quote-to-Order Implementation

<!-- Slide number: 9 -->
# Recap on the finalised go-live plan
KEY MILESTONE · 03 AUG
SFDC IS LIVE
DEPLOYMENT & VERIFICATION
17 – 21 JUL
PREPARATION & TRAINING
23 – 28 JUL
DATA MIGRATION
29 – 31 JUL
VERIFICATION DAY
01 AUG (SAT)
BUFFER DAY
02 AUG (SUN)
END-USER TRAINING
03 – 06 AUG
1
2
3
4
5
6

17 Jul (Fri): Change freeze FDC Partial Copy Sandbox change freeze
20 Jul (Mon): GoKarya deploys code, metadata, and 1 Jul data to Full Copy Sandbox
20 Jul (Mon): IT points Odoo staging integration to Full Copy Sandbox
21 Jul (Tue): IT smoke test in Full Copy Sandbox (1 Jul data): end-to-end order + roles & permissions check by persona.
21 Jul (Tue): Super Users will verify the migrated 1 Jul data in the Full Copy Sandbox.
22 Jul (Wed): Deploys code and metadata and configure email server into production
23 Jul (Thu): IT shares user list with GoKarya to create production users
24 Jul (Fri): IT migrates UAT feedback & missed Phase 1 items into DE JIRA
27 - 31 Jul: GoKarya delivers technical handover
28 Jul (Tue): Last day for Sales to create accounts, contacts, opportunities, quotes, and orders in Odoo
28 Jul (Tue): IT points Odoo production integration to SFDC production
29 Jul (Wed): Sales access to Odoo goes read-only (except Elvira, Gloria & Indra)
29 Jul (Wed): IT exports YTD orders, quotes, accounts, approved BAN, contacts & PDFs from Odoo
30 Jul (Thu): IT loads exported data into SFDC production
30 Jul (Thu): Ops update inventory by 9pm HKT (Space, Breaker, Install Base)
31 Jul (Fri): Elvira confirms sales closing & data cleansing complete
31 Jul (Fri): IT extracts YTD opportunities & assets from Odoo; cleanses data
31 Jul (Fri): Restrict Capacity manager access in Odoo
9am – 1pm HKT: IT loads YTD opportunities & assets into SFDC production
2pm – 6pm HKT: Super Users smoke test end-to-end (incl. integration) on JKT2 and OSA1 using dummy data with asset indication
If passed: IT deletes test data from SFDC & Odoo; GoKarya & IT (incl. Odoo devs) on standby
6pm: Go / No-Go decision for Business Live
02 Aug (Sun): Buffer day for urgent fixes from the production smoke test
03 – 06 Aug: End-user training for all functions (see later slides)
03 Aug (Mon): Set up Einstein Activity Capture

### Notes:

<!-- Slide number: 10 -->
# Go-Live activities tracker (1 of 4)Deployment & Verification activities are delayed due to quality and coordination issues within GoKarya
| DATE | DESCRIPTION | STATUS | NOTES |
| --- | --- | --- | --- |
| DEPLOYMENT & VERIFICATION · 17–21 JUL |  |  |  |
| 17 Jul (Fri) | Change freeze — FDC & Partial Copy Sandbox change freeze | DONE |  |
| 20 Jul (Mon) | GoKarya deploys code, metadata and 1 Jul data to Full Copy Sandbox | DONE | Completed on 23 July (i.e. 3-day delay) due to miscommunication within GoKarya. |
| 20 Jul (Mon) | IT points Odoo staging integration to Full Copy Sandbox | DONE |  |
| 21 Jul (Tue) | IT smoke test in Full Copy Sandbox (1 Jul data): end-to-end order + roles & permissions check by persona | DONE | [26 July] IT has successfully completed a new, change, ramp, termination, and renewal order end-to-end successfully. |
| 21 Jul (Tue) | Super Users verify the migrated 1 Jul data in the Full Copy Sandbox | In Progress | Super users have started testing, but so far no go-live blocker issues reported. |
| 22 Jul (Wed) | GoKarya to deploy code & metadata and master data into production | In Progress | [26 July] Production deployment completed, GoKarya is verifying the setup. |
| 22 Jul (Wed) | IT to configure email server into production | DONE |  |

<!-- Slide number: 11 -->
# Go-Live activities tracker (2 of 4)Some Preparation and Training activities are delayed because of delays in the Deployment and Verification activities
| DATE | DESCRIPTION | STATUS | NOTES |
| --- | --- | --- | --- |
| PREPARATION & TRAINING · 23–28 JUL |  |  |  |
| 23 Jul (Thu) | IT shares user list with GoKarya to create production users | DONE |  |
| 24 Jul (Fri) | IT migrates UAT feedback & missed Phase 1 items into DE JIRA | DONE | [28 July] UAT tickets and outstanding enhancement requests have been migrated into Jira. |
| 27–31 Jul | GoKarya delivers technical handover | DELAYED | Since the deployment and verification activities are at risk. The technical handover is tentatively rescheduled to be taken place on the week of 3rd August so that GoKarya could prioritise on preparing go-live. |
| 28 Jul (Tue) | Last day for Sales to create accounts, contacts, opportunities, quotes, and orders in Odoo | NOT STARTED |  |
| [NEW] 28 Jul (Tue) | IT points Odoo pre-production 1 integration to SFDC Full Copy Sandbox | In Progress |  |
| 28 Jul (Tue) | IT points Odoo production integration to SFDC production | In Progress |  |
| [NEW] 31 Jul (Fri) | SFDC <> Odoo production connectivity test | NOT STARTED |  |

<!-- Slide number: 12 -->
# Go-Live activities tracker (3 of 4)Data migration activities are dependent on the result of the data migration verification currently in progress
| DATE | DESCRIPTION | STATUS | NOTES |
| --- | --- | --- | --- |
| DATA MIGRATION · 29–31 JUL |  |  |  |
| 29 Jul (Wed) | Sales access to Odoo goes read-only (except Elvira, Gloria & Indra) | NOT STARTED |  |
| 29 Jul (Wed) | IT exports YTD orders, quotes, accounts, approved BAN, contacts & PDFs from Odoo | NOT STARTED |  |
| 30 Jul (Thu) | IT loads exported data into SFDC production | NOT STARTED |  |
| 30 Jul (Thu) | Ops update inventory by 9pm HKT (Space, Breaker, Install Base) | NOT STARTED |  |
| 31 Jul (Fri) | Elvira confirms sales closing & data cleansing complete | NOT STARTED |  |
| 31 Jul (Fri) | IT extracts YTD opportunities & inventory and IBs from Odoo; map and cleanse data | NOT STARTED |  |
| 31 Jul (Fri) | Restrict Capacity manager access in Odoo | NOT STARTED |  |

<!-- Slide number: 13 -->
# Go-Live activities tracker (4 of 4)Meetings have been scheduled for ‘Verification Day’ and ‘End User Training’ to have the appropriate stakeholders
| DATE | DESCRIPTION | STATUS | NOTES |
| --- | --- | --- | --- |
| VERIFICATION DAY · 01 AUG (SAT) |  |  |  |
| 9am–1pm HKT | IT loads YTD opportunities & assets into SFDC production | NOT STARTED |  |
| 2pm–6pm HKT | Super Users smoke test end-to-end (incl. integration) on JKT2 and OSA1 using dummy data with asset indication | NOT STARTED |  |
| If passed | IT deletes test data from SFDC & Odoo; GoKarya & IT (incl. Odoo devs) on standby | NOT STARTED |  |
| 6pm | Go / No-Go decision for Business Live | NOT STARTED |  |
| BUFFER DAY · 02 AUG (SUN) |  |  |  |
| 02 Aug (Sun) | Buffer day for urgent fixes from the production smoke test | NOT STARTED |  |
| END-USER TRAINING · 03–06 AUG |  |  |  |
| 03–06 Aug | End-user training for all functions (see later slides) | NOT STARTED |  |
| 03 Aug (Mon) | Set up Einstein Activity Capture | NOT STARTED |  |

<!-- Slide number: 14 -->
# Upcoming activities are focused on going live

GoKarya

Digital Edge

Deployment to Full Copy Sandbox and Production
Smoke Test on Full Copy Sandbox

Fix all the issues in the Full Copy Sandbox for production deployment.
Ensures that there are no critical / high go-live blockers from the code and metadata deployment

Complete the data migration verification
Data Migration Dry Run

Document the feedback from the 1 Jul data migration to prepare for the go-live data migration.
Verify the 1 July data to reduce the number of errors to be encountered in the data migration exercise to be done on 31 July.

Production Deployment Checklist
Prepare for Go-Live

Complete the checklist to minimise the errors to occur in Smoke Test based on the experience from the Full Copy Sandbox deployment.
BU to act accordingly to the go-live plan and perform Smoke Test on 1 August.

<!-- Slide number: 15 -->
03
# Salesforce Phase 2 Implementation
Billing, Provisioning (Inventory, Installed Base, Space), and Case Management

<!-- Slide number: 16 -->
# Salesforce Signature Success reviewed and confirmed Applikon's assessment on our SFDC Phase 1 solution

The bottom line.  Salesforce Signature Success directionally agrees with Applikon's assessment of our SFDC Phase 1 solution: the environment is heavily customised, largely because standard Revenue Cloud capabilities were never switched on. Remediating it back to standard Revenue Cloud functionality is a few months of configuration and activation effort — not a ground-up rebuild.
EXAMPLE: CHANGE ORDERS
THE VERDICT: 9 CUSTOM AREAS  —  3 justified, 6 replaceable

Salesforce identified 6 areas that could leverage the standard Revenue Cloud instead of customisation.

WHAT LEADERSHIP NEEDS TO DECIDE

1. Choose the bridging path in the SteerCo
Option A — Remediate incrementally alongside the Phase 2 build (lower disruption, moving foundation).  It is risky and unlikely to meet with the 1 Jan go-live.

Option B — Full cutover to native RCA first (more upfront work, no debt carried forward).  It will not meet with the 1 Jan go-live
| Custom area | Verdict | Salesforce position |
| --- | --- | --- |
| Quote versioning workflow | KEEP | Genuine native gap |
| 'Pending Change' status lock | KEEP | Valid operational control |
| BAN Change order type | COND. | Depends on Odoo payload |
| Context Service extension | REPLACE | The foundational Phase 2 gap |
| Amendment entry point | REPLACE | Root cause of custom layer |
| Ramp model | REPLACE | No native limit justified it |
| Suspension approach | REPLACE | Severs asset history |
| BillingAccount data model | REPLACE | Duplicates Billing Profile |
| Site pricebook via Apex | REPLACE | Belongs in live NGP layer |

### Notes:

<!-- Slide number: 17 -->
# For Case Management, we are finalising the review of the SoW provided by Applikon

1 · CONSTRAINT
2 · RISK
3 · ACTION

![BSA team stretched](Graphic119.jpg)

![Resourcing risk warning](Graphic120.jpg)

![Sourcing external support](Graphic121.jpg)
BSA team stretched
Resourcing risk
Engaging Applikon
→
→
Competing commitments
Insufficient BSA capacity for Case Management implementation

Mitigation in progress — external support being contracted
DE IT is recruiting temporary external resources to close the gap

Finalising the review of the SoW provided by Applikon for the Case Management implementation
SFDC Phase 1 support
Odoo support
NEXT STEP
Complete SoW review ▶ SoW sign-off (target: 24 Jul) ▶ Mobilise Applikon for implementation

<!-- Slide number: 18 -->
04
# NetSuite Implementation
Core Financials, Localisations, Integrations

<!-- Slide number: 19 -->
# NetSuite Solution Build StatusAll the solution build must be completed by end of August
PSG STATUS
DE VERIFY STATUS

0
9
7
0
2
14
Configured
In Progress
Not Started
Verified
In Progress
Not Started
| BRD​ | PSG Status​ | DE Verify Status​ | DE Verify Remarks |
| --- | --- | --- | --- |
| BRD01 – Company Structure & General Setup​ | 21% | 29% | Found several discrepancies from BRD |
| BRD02 – General & Advanced Accounting​ | 47% | 26%​​ | Found several discrepancies from BRD |
| BRD03 – Fixed Asset (NetGain)​ | 0% | Not Started​​ |  |
| BRD04 – Procurement & Accounts Payable​ | 27% | Not Started​ |  |
| BRD05 – Accounts Receivables​ | 0% | Not Started |  |
| BRD06 – Integration | 11% | Not Started |  |
| BRD07 – Localisation – China​ | 0% | Not Started​ |  |
| BRD08 – Localisation – India​ | 0% | Not Started​ |  |
| BRD09 – Localisation – Japan​ | 0% | Not Started​ |  |
| BRD10 – Localisation – South Korea​ | 10% | Not Started​ |  |
| BRD11 – Localisation – Indonesia​ | 60% | Not Started​ |  |
| BRD12 – Localisation – Philippines​ | 50% | Not Started​ |  |
| BRD13 – Localisation – Thailand​ | 60% | Not Started​ |  |
| BRD14 – Localisation - Malaysia​ | 50% | Not Started​ |  |
| BRD15 – Custom Invoicing​ | 0% | Not Started​ |  |
| BRD16 – Fixed Asset (NetLease)​ | 0% | Not Started |  |

<!-- Slide number: 20 -->
# We are targeting to sign the SoW shared by Spaulding Ridge on the OneStream integration by 31 Jul
Both vendors are required for the integration — PSGC on the NetSuite side and Spaulding Ridge on the OneStream side

PSGC — NetSuite

Spaulding Ridge — OneStream
SUPPORTING
LEAD VENDOR
Delivers the NetSuite side of the OneStream integration
Engaged alongside Spaulding Ridge for end-to-end delivery
Delivers the OneStream side of the integration
Expected to lead — the integration is initiated from OneStream
$13,080
Signed — OneStream integration, NetSuite side
TBC
Being quoted by Spaulding Ridge — SoW requested
Total integration cost to be confirmed once the Spaulding Ridge SoW is received

<!-- Slide number: 21 -->
# Our upcoming activities Focus on licence finalization, confirmation of Batch 2 CRs, local country data migration, and defining the NetSuite user security and permission

PS Global

Digital Edge

Local country data migration
NetSuite user security & permission

PSGC to align and confirm next steps, including layout, timeline and approach.
Confirm the role design and access matrix.

Solution Build
Solution Build

Continue to configure the NetSuite based on Solution Build tracker, including Batch 2 CRs.
Continue to provide feedback to PSGC on the set up ready for QA (if available).

Custom Invoicing Engine Timeline

PSGC to advise the Custom Invoicing Engine timeline following the initial meeting held with GoKarya to understand the data structure.

<!-- Slide number: 22 -->
# Thank You

<!-- Slide number: 23 -->
As of 17 July
# All BRD CRs have been finalisedQuotation for the Batch 2 CRs have been signed.  There are no change requests to be considered as of now.
| BRD | # of Chargeable Change Requests | Cost (USD) (Before GST) |
| --- | --- | --- |
| BRD01 – Company Structure & General Setup | 1 | $13,000 |
| BRD02 – General & Advanced Accounting | 1 | $1,500 |
| BRD03 – Fixed Asset (NetGain) | 1 | $1,750 |
| BRD04 – Procurement & Accounts Payable | 4 | $15,750 |
| BRD05 – Accounts Receivables | 1 | $11,050 |
| BRD06 – Integration | 0 | 0 |
| BRD07 – Localisation – China | 1 | $8,500 |
| BRD08 – Localisation – India | 2 | $9,250 |
| BRD09 – Localisation – Japan | 0 | 0 |
| BRD10 – Localisation – South Korea | 2 | $13,500 |
| BRD11 – Localisation – Indonesia | 0 | 0 |
| BRD12 – Localisation – Philippines | 0 | 0 |
| BRD13 – Localisation – Thailand | 0 | 0 |
| BRD14 – Localisation - Malaysia | 0 | 0 |
| BRD15 – Custom Invoicing | 0 | 0 |
| BRD16 – Fixed Asset (NetLease) | 0 | 0 |
| Total | 13 | $74,300 |
CR Batching Plan

Batch 1 CR

![Approved check for Batch 1](Graphic27.jpg)
8 CRs  ·  $38,000 (before GST)
Quotation signed by CFO

Batch 2 CR

![Pending hourglass for Batch 2](Graphic28.jpg)
5 CRs#  ·  $36,300 (before GST)
Quotation signed by CFO

Batch 3 CR (2027)

![Pending hourglass for Batch 3](Graphic29.jpg)
22 Deferred CRs  ·  $TBD
Pending estimation
# Does not include the CRs to support the new product structure as alignment between BUs is still required before implementation

<!-- Slide number: 24 -->
# PSGC Activities, Key Milestones, and Status
| Activity | Key Milestone | Target Completion Date | Status | Status Notes |
| --- | --- | --- | --- | --- |
| Planning & Kick-Off | Project Kick-Off Meeting | 9 Apr 2026 | N/A | We have aligned not to have a project kick-off meeting as the project has started for 2 months. |
| Solution Definition | Requirements Discovery & Gap Analysis | 17 Apr 2026 | Completed |  |
|  | BRD Sign-off | 26 Jun 2026 22 May 2026 | Completed |  |
| Solution Build | Data Collection | 10 Jun 2026 | Completed |  |
|  | Setup and Configuration | 16 Jun 2026 | Completed |  |
|  | Customisation | 06 Jul 2026 | In Progress |  |
|  | Integration | 22 Jul 2026 | In Progress |  |
|  | Localisation | 07 Jul 2026 | In Progress | China and India localization bundles are configured in PSGC demo environment. All others have been deployed into DE’s production and sandbox environment. Pending PSGC internal quality assurance test. |
|  | Internal QA and Testing | 24 Aug 2026 | Not Started |  |
| Training and Testing | Conference Room Pilot | 22 Sep 2026 | Not Started |  |
|  | Train-the-Trainer | 15 Oct 2026 | Not Started |  |
|  | UAT | 23 Nov 2026 | Not Started |  |
| Data Migration | Data Migration | 02 Dec 2026 | In Progress |  |
| Go-Live | Go-Live | 01 Dec 2026 | Not Started |  |

### Notes:

<!-- Slide number: 25 -->
# Solution Definition – Detail BRD Status
| BRD | Target Release Date | Actual Release Date | Target Sign-off Date | Status | Status Notes |
| --- | --- | --- | --- | --- | --- |
| BRD01 – Company Structure & General Setup | 23 April 2026 | 27 April 2026 | 28 April 2026 | Completed |  |
| BRD02 – General & Advanced Accounting | 24 April 2026 | 06 May 2026 | 20 May 2026 | Completed |  |
| BRD03 – Fixed Asset (NetGain) | 04 May 2026 | 08 May 2026 | 20 May 2026 | Completed |  |
| BRD04 – Procurement & Accounts Payable | 27 April 2026 | 04 May 2026 | 30 April 2026 | Completed |  |
| BRD05 – Accounts Receivables | 28 April 2026 | 22 May 2026 | 24 June 2026 | Completed |  |
| BRD06 – Integration (Rydoo, Perk, OneStream, O365) | 04 May 2026 | 29 April 2026 | 17 June 2026 | Conditionally Completed |  |
| BRD07 – Localisation – China | 04 May 2026 | 01 May 2026 | 22 May 2026 | Completed |  |
| BRD08 – Localisation – India | 04 May 2026 | 11 May 2026 | 22 May 2026 | Completed |  |
| BRD09 – Localisation – Japan | 04 May 2026 | 08 May 2026 | 22 May 2026 | Completed |  |
| BRD10 – Localisation – South Korea | 04 May 2026 | 11 May 2026 | 22 May 2026 | Completed |  |
| BRD11 – Localisation – Indonesia | 04 May 2026 | 07 May 2026 | 22 May 2026 | Completed |  |
| BRD12 – Localisation – Philippines | 04 May 2026 | 07 May 2026 | 22 May 2026 | Completed |  |
| BRD13 – Localisation – Thailand | 04 May 2026 | 08 May 2026 | 22 May 2026 | Completed |  |
| BRD14 – Localisation - Malaysia | 04 May 2026 | 11 May 2026 | 07 May 2026 | Completed |  |
| BRD15 – Custom Invoicing | 02 June 2026 | 02 June 2026 | 25 June 2026 | Completed |  |
| BRD16 – Fixed Asset (NetLease) | TBD | 22 May 2026 | 26 June 2026 | Completed | Signed off by Finance |

### Notes:

<!-- Slide number: 26 -->
# Salesforce – Odoo Integration StatusNo updates on any development of the integration points.  But the team has been focusing on verifying the integration could support different use cases (e.g. new, change, ramp, and termination orders).

9
7
2
Integration Points
In Progress (non-critical)
Ready for UAT
| Integration Point | Name | Direction | Status Summary | SFDC Status | Odoo Status |
| --- | --- | --- | --- | --- | --- |
| IP-1 | New & Renewal Orders | SFDC  Odoo | Ready for UAT | Ready for UAT | Ready for UAT |
| IP-2 | Asset Sync (IB / Subscription Line) | Odoo  SFDC | Ready for UAT | Ready for UAT | Ready for UAT |
| IP-3 | Space Locking | SFDC  Odoo | Ready for UAT | Ready for UAT | Ready for UAT |
| IP-4 | Change Orders | SFDC  Odoo | Ready for UAT | Ready for UAT | Ready for UAT |
| IP-5\* | Invoice Sync | Odoo  SFDC | In Progress | In Progress | Development Completed |
| IP-6\* | Cross-Connect Event | Odoo  SFDC | In Progress | In Progress | Development Completed |
| NEW-A | Account / Partner Sync | SFDC  Odoo | Ready for UAT | Ready for UAT | Ready for UAT |
| NEW-B | BAN Sync | SFDC  Odoo | Ready for UAT | Ready for UAT | Ready for UAT |
| NEW-C | Asset Fetch | Odoo  SFDC | Ready for UAT | Ready for UAT | Ready for UAT |
* For IP-5 and IP-6, they are considered non-critical for go-live.

<!-- Slide number: 27 -->
# Phase 2 success depends on GoKarya closing five Phase 1 key delivery gaps
PHASE 1 ISSUE
EXPECTATION FOR GOKARYA

Too little time on requirements discovery
→
Dedicate minimum one sprint to discovery

![Discovery search icon](Graphic123.jpg)

Poor documentation of requirements & design
→
Dedicate a sprint to document requirements, design, architecture & workflows — reviewed and signed off with DE

![Documentation icon](Graphic124.jpg)

No early feedback during development
→
Share each sprint's planned features; give DE sandbox access to review within one week

![Feedback comment icon](Graphic125.jpg)

No internal QA before handover
→
GoKarya runs internal QA before releasing to DE; sandbox access is interim support only while under-resourced

![QA beaker icon](Graphic126.jpg)

SFDC heavily customized despite “out-of-the-box” assurance
→
DE accelerated SFDC Signature Success; a SFDC architect will review & approve GoKarya's design and per-sprint features

![SFDC customization gears icon](Graphic127.jpg)

<!-- Slide number: 28 -->
# Phase 2 faces an immediate resource risk: the current team is fully committed to Phase 1

![Warning icon for Issue card](Graphic19.jpg)

![No-sign icon for Recommendation card](Graphic20.jpg)

![Handshake icon for IT Actions card](Graphic21.jpg)
ISSUE
RECOMMENDATION
IT ACTIONS
Even if SoW 2 is signed next week, transitioning GoKarya resources from Phase 1 to Phase 2 carries risk, as SFDC stability for CRM and Quote-to-Order is not yet confirmed.
We do not recommend reallocating resources from Phase 1 to Phase 2, as this would jeopardize the revised Phase 1 go-live.
IT will engage external specialists to develop a high-level Phase 2 design, enabling GoKarya to plan delivery activities with confidence.