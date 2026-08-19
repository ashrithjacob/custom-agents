<!-- project-journal-format:per-source-v1 -->
# Salesforce Project Source Journal

This append-only journal contains one block per cleaned source document.
Each block keeps its source metadata directly above the extracted project facts.

## Scope

- Primary project: Salesforce
- Known aliases: Salesforce, SF, the CRM programme

<!-- ingestion-batch:8fb499530140b51c1ebc -->
<!-- source-revision:8fb499530140b51c1ebc -->
## Source: Next Gen Apps Project Status - 2026-07-24.pptx

### Source Metadata

- Project journal: Salesforce
- Source file: Next Gen Apps Project Status - 2026-07-24.pptx
- Markdown file: `Enterprise Apps/Next-gen Apps/00. Project Management/04. Project Status/Next Gen Apps Project Status - 2026-07-24.md`
- Source URL: https://digitaledgeasia.sharepoint.com/sites/ITDept/_layouts/15/Doc.aspx?sourcedoc=%7B752A4982-BAB9-48DB-A676-ED3098C5A2CB%7D&file=Next%20Gen%20Apps%20Project%20Status%20-%202026-07-24.pptx&action=edit&mobileredirect=true
- Source type: Not available
- Folder: 04. Project Status
- Last modified/received: 2026-07-23T01:33:20Z
- Source/deck date: 2026-07-24
- Content hash: `ba32d31bd8d1ffcaa6ce3ddec1c2c4913af3ba5db0cb63e34ea6c2a86deed158`
- Ingested at: 2026-07-23T19:40:12.948453+00:00
- Prompt version: `project-markdown-v3`
- Model: `databricks-claude-haiku-4-5`

### Extracted Content

## Programme Timeline

- **Salesforce Go-live w/ CRM, Quote & Order** planned as Phase 1
- Timeline as of 17 July 2026

## Key Implementation Activities (Next 2 Weeks)

- Finalise SoW for OneStream integration from Spaulding Ridge
- Go-Live preparation for Phase 1

## License & Implementation Cost Updates

### Budget vs Actual Summary – Licenses (2026)

- **Total License Budget:** $969,606
- **Total Committed:** $1,018,891
- **Budget Balance (Over):** ($49,285)
- **Utilisation:** 105% of budget used

| Product | 2026 Budget | Current Committed | Remaining | % Used | Status |
|---------|-------------|-------------------|-----------|--------|--------|
| Salesforce | $314,134 | $357,370 | ($43,236) | 114% | Over the Budget |
| Workato (iPaaS) | $30,000 | $49,050 | ($19,050) | 164% | Over the Budget |

### Budget vs Actual Summary – Implementation (2026)

- **Total Implementation Budget:** $1,973,500
- **Total Committed:** $1,588,057
- **Budget Balance:** $385,443
- **Utilisation:** 80% of budget used

| Product | 2026 Budget | Current Committed | Remaining | % Used | Status |
|---------|-------------|-------------------|-----------|--------|--------|
| Salesforce (GoKarya) | $503,500 | $510,840 | ($7,340) | 101% | Over the Budget |
| Consultancy (Data / Integration) | $125,000 | $21,007 | $103,993 | 17% | In Progress |
| Workato (iPaaS) | $75,000 | $94,830 | ($19,830) | 126% | Over the Budget |
| Training | $95,000 | $23,980 | $71,020 | 25% | In Progress |

## Outstanding Cost Items (Next Two Weeks)

### Implementation

- Add: Case Management Implementation: $21K
- **Total:** $21K

## Salesforce Phase 1 Implementation

### CRM and Quote-to-Order Implementation

#### UAT Review and Acceptance (15 July)

**All BUs participated in UAT review:**
- Sales Ops: William Dew, Elvira Lai
- Finance: Wendy Lee, Harry Ho, James Wong
- Product & SE: Indra Sebastian Lim
- Operations: Alvin Kuah
- IT: John Yung, Ricky Wong, Henry Wang, Darren Wahyono, Sze Yu Hung
- CEO Office: Nigel Mukherjee
- GoKarya: Alosh Paul, Cyril Abilash

#### UAT Acceptance Sign-off

- **Sales Ops:** Elvira Lai
- **Finance:** Wendy Lee
- **Product & Sales Engineering:** Indra Sebastian Lim
- **Operations:** Alvin Kuah
- **Sponsor Acceptance:** William Dew (sponsor of SFDC Phase 1 project) granted UAT acceptance and will recommend SteerCo proceed with production deployment

**Meeting Summary:**
- All business units confirmed UAT results are satisfactory and meet agreed acceptance criteria
- Finance and Product noted minor, non-blocking issues to be addressed post-implementation
- UAT accepted by all BUs and sponsor — SteerCo approval requested to proceed with 3 August go-live

#### Go-Live Timeline

**KEY MILESTONE: 03 AUG – SFDC IS LIVE**

**Deployment & Verification:** 17 – 21 JUL
**Preparation & Training:** 23 – 28 JUL
**Data Migration:** 29 – 31 JUL
**Verification Day:** 01 AUG (SAT)
**Buffer Day:** 02 AUG (SUN)
**End-User Training:** 03 – 06 AUG

**Detailed Timeline:**
- **17 Jul (Fri):** Change freeze FDC Partial Copy Sandbox change freeze
- **20 Jul (Mon):** GoKarya deploys code, metadata, and 1 Jul data to Full Copy Sandbox
- **20 Jul (Mon):** IT points Odoo staging integration to Full Copy Sandbox
- **21 Jul (Tue):** IT smoke test in Full Copy Sandbox (1 Jul data): end-to-end order + roles & permissions check by persona
- **21 Jul (Tue):** Super Users verify migrated 1 Jul data in Full Copy Sandbox
- **22 Jul (Wed):** Deploy code and metadata and configure email server into production
- **23 Jul (Thu):** IT shares user list with GoKarya to create production users
- **24 Jul (Fri):** IT migrates UAT feedback & missed Phase 1 items into DE JIRA
- **27 - 31 Jul:** GoKarya delivers technical handover
- **28 Jul (Tue):** Last day for Sales to create accounts, contacts, opportunities, quotes, and orders in Odoo
- **28 Jul (Tue):** IT points Odoo production integration to SFDC production
- **29 Jul (Wed):** Sales access to Odoo goes read-only (except Elvira, Gloria & Indra)
- **29 Jul (Wed):** IT exports YTD orders, quotes, accounts, approved BAN, contacts & PDFs from Odoo
- **30 Jul (Thu):** IT loads exported data into SFDC production
- **30 Jul (Thu):** Ops update inventory by 9pm HKT (Space, Breaker, Install Base)
- **31 Jul (Fri):** Elvira confirms sales closing & data cleansing complete
- **31 Jul (Fri):** IT extracts YTD opportunities & assets from Odoo; cleanses data
- **31 Jul (Fri):** Restrict Capacity manager access in Odoo
- **01 Aug (Sat) 9am – 1pm HKT:** IT loads YTD opportunities & assets into SFDC production
- **01 Aug (Sat) 2pm – 6pm HKT:** Super Users smoke test end-to-end (incl. integration) on JKT2 and OSA1 using dummy data with asset indication. If passed: IT deletes test data from SFDC & Odoo; GoKarya & IT (incl. Odoo devs) on standby
- **01 Aug (Sat) 6pm:** Go / No-Go decision for Business Live
- **02 Aug (Sun):** Buffer day for urgent fixes from production smoke test
- **03 – 06 Aug:** End-user training for all functions
- **03 Aug (Mon):** Set up Einstein Activity Capture

#### End-User Training Schedule

| Date | Tentative Time (HKT) | Session / Audience | Contents to be covered |
|------|-------------------|-------------------|------------------------|
| Tue 28 Jul | 9:00am – 12:00pm | IT | Topics to be provided by GoKarya later |
| Wed 29 Jul | 9:00am – 12:00pm | IT | Topics to be provided by GoKarya later |
| Mon 03 Aug | 11:00am – 11:30am | All users | Jira training for creating support tickets for SFDC |
| | 2:30pm – 3:00pm | Sales, Sales Ops | Jira training for creating support tickets for SFDC |
| | 3:00pm – 5:00pm | Sales, Sales Ops, Product, SE | SFDC Navigation Account Contact Lead |
| Tue 04 Aug | 11:00am – 12:00pm | Finance | Approvals (e.g. Finance, KYC, BAN, Special billing instructions) |
| | 2:00pm – 4:00pm | Sales, Sales Ops, Product, SE | Opportunity, Quote to Order (New and Ramp) |
| Wed 05 Aug | 10:00am – 11:00am | Product | Pricebook, product setup, etc. |
| | 11:00am – 12:00pm | Ops | Inventory Management Capacity Reservation |
| | 2:00pm – 3:30pm | Sales, Sales Ops, Product | Creation of change, termination, and renewal orders |
| Thu 06 Aug | 11:00am – 12:00pm | Ops | Inventory Management Capacity Reservation |

#### Upcoming Activities

**GoKarya:**
- Deployment to Full Copy Sandbox and Production
- Smoke Test on Full Copy Sandbox: Prepare code and metadata to be deployed into full copy sandbox and production environment; ensure no critical/high go-live blockers from code and metadata deployment
- Upload 1 July data into Full Copy Sandbox: Data Migration Dry Run to reduce errors in data migration exercise on 31 July; verify 1 July data to reduce errors
- Preparation of Knowledge Transfer: Training material, knowledge transfer documents, updating project documentation

**Digital Edge:**
- Continuous Communication: BU leads to continuously communicate Go-Live plan so end users follow on Go-Live plan

## Salesforce Phase 2 Implementation

### Billing, Provisioning (Inventory, Installed Base, Space), and Case Management

#### Architecture Bridge Assessment

**Status:** Bridging customised Phase 1 to standard Revenue Cloud appears feasible, pending independent review

**Assessment:** Applikon (independent 3rd party) engaged to evaluate bridging feasibility

**Option 1 (Not Ideal):**
- Keep existing SalesCloud architecture and proceed to Phase 2 on Revenue Cloud (feasibility to be confirmed)
- Phase 1: SalesCloud with GoKarya build — heavy UI and functional customisation (~2.5 months)
- Bridge by GoKarya — plan to be validated

**Option 2 (Not Ideal):**
- Re-implement Phase 1 Quote/Order in Revenue Cloud
- Phase 2: Revenue Cloud with standard architecture — DE contracted
- GoKarya advised they can technically bridge Phase 1 to Phase 2 while maintaining timeline
- Common Revenue Cloud data model & objects

**Next Steps:**
1. Understand GoKarya's bridging plan in detail
2. Independent review by Applikon and SFDC Signature Success

#### Custom Invoice Engine

- **Status:** Confirmed solution
- **Collaboration:** GoKarya and PSGC to collaborate on SFDC–NetSuite integration
- **What PSGC received:** Walkthrough of SFDC data model to confirm integration requirements for all touchpoints between SFDC and NetSuite
- **Next Step:** Custom Invoicing Engine technical solution design will be sent to GoKarya for validation

#### Case Management

**Constraint:** BSA team stretched

**Risk:** Resourcing risk; competing commitments; insufficient BSA capacity for Case Management implementation

**Action:** Engaging Applikon; mitigation in progress — external support being contracted; DE IT recruiting temporary external resources to close gap

**Status:** Finalising review of SoW provided by Applikon for Case Management implementation

**Competing Commitments:**
- SFDC Phase 1 support
- Odoo support

**Next Step:** Complete SoW review ▶ SoW sign-off (target: 24 Jul) ▶ Mobilise Applikon for implementation

## Salesforce – Odoo Integration Status

**Status:** No updates on development of integration points. Team focused on verifying integration could support different use cases (new, change, ramp, termination orders).

**Summary:**
- Integration Points: 9
- In Progress (non-critical): 7
- Ready for UAT: 2

| Integration Point | Name | Direction | Status Summary | SFDC Status | Odoo Status |
|-------------------|------|-----------|-----------------|-------------|-------------|
| IP-1 | New & Renewal Orders | SFDC → Odoo | Ready for UAT | Ready for UAT | Ready for UAT |
| IP-2 | Asset Sync (IB / Subscription Line) | Odoo → SFDC | Ready for UAT | Ready for UAT | Ready for UAT |
| IP-3 | Space Locking | SFDC → Odoo | Ready for UAT | Ready for UAT | Ready for UAT |
| IP-4 | Change Orders | SFDC → Odoo | Ready for UAT | Ready for UAT | Ready for UAT |
| IP-5* | Invoice Sync | Odoo → SFDC | In Progress | In Progress | Development Completed |
| IP-6* | Cross-Connect Event | Odoo → SFDC | In Progress | In Progress | Development Completed |
| NEW-A | Account / Partner Sync | SFDC → Odoo | Ready for UAT | Ready for UAT | Ready for UAT |
| NEW-B | BAN Sync | SFDC → Odoo | Ready for UAT | Ready for UAT | Ready for UAT |
| NEW-C | Asset Fetch | Odoo → SFDC | Ready for UAT | Ready for UAT | Ready for UAT |

*For IP-5 and IP-6, they are considered non-critical for go-live.

## Phase 1 Key Delivery Gaps

**Phase 2 success depends on GoKarya closing five Phase 1 key delivery gaps:**

| Phase 1 Issue | Expectation for GoKarya |
|---------------|------------------------|
| Too little time on requirements discovery | Dedicate minimum one sprint to discovery |
| Poor documentation of requirements & design | Dedicate a sprint to document requirements, design, architecture & workflows — reviewed and signed off with DE |
| No early feedback during development | Share each sprint's planned features; give DE sandbox access to review within one week |
| No internal QA before handover | GoKarya runs internal QA before releasing to DE; sandbox access is interim support only while under-resourced |
| SFDC heavily customized despite "out-of-the-box" assurance | DE accelerated SFDC Signature Success; a SFDC architect will review & approve GoKarya's design and per-sprint features |

## Phase 2 Resource Risk

**Issue:** Current team fully committed to Phase 1. Even if SoW 2 is signed next week, transitioning GoKarya resources from Phase 1 to Phase 2 carries risk, as SFDC stability for CRM and Quote-to-Order is not yet confirmed.

**Recommendation:** Do not reallocate resources from Phase 1 to Phase 2, as this would jeopardize revised Phase 1 go-live.

**IT Actions:** Engage external specialists to develop high-level Phase 2 design, enabling GoKarya to plan delivery activities with confidence.

