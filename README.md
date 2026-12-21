# SchemeMatch — Bilingual Scholarship & Scheme Eligibility Checker (AY 2026–27)

**SchemeMatch** is a zero-login, privacy-first web application that helps students and families in Karnataka and across India discover eligible public scholarships and welfare schemes across **Karnataka SSP**, the **National Scholarship Portal (NSP)**, and **Seva Sindhu / Welfare** portals in both **English** and **Kannada (ಕನ್ನಡ)**.

Developed as a **3rd Semester Computer Science & Engineering Community Project (`1BCP308`)** at **Cambridge Institute of Technology, Bengaluru**, aligned with **UN SDG 4 (Quality Education)**.

---

## Features

- **Rule-by-Rule Eligibility Engine (`src/utils/matching.ts`):** Evaluates **20** curated scholarship and welfare schemes across 9 profile attributes (`educationLevel`, `category`, `incomeBracket`, `gender`, `residentialStatus`, `domicile`, `previousMarksBand`, `parentOccupation`, and `hasDisabilityPwD`), showing exact pass/fail chips for every scheme.
- **Sample Student Presets:** One-click demo profiles (`be-obc-ka`, `girl-eng-gen`, `diploma-sc-hostel`) for instant testing and exploration.
- **Bilingual English & Kannada Parity:** Full UI, scheme details, academic guides, document checklists, and governance pages translated into English and Kannada (`Noto Sans Kannada`).
- **Portal Filters, Search & Shortlist Tracker:** Filter across `All`, `Karnataka SSP`, `National Portal (NSP)`, and `Seva Sindhu / Welfare`, search by keyword/department, sort by benefit/deadline/saved status, and track application stages (`saved`, `otr_done`, `applied`, `attested`, `disbursed`).
- **Browser-Saved Document Readiness Drawer:** Shared progress tracker across **14** required documents (`Aadhaar`, `RD Caste & Income`, `NSP OTR`, `NPCI Bank Passbook`, `UDID`, `KBOCWWB Labour Card`, etc.) persisted cleanly in `localStorage`.
- **Shareable Profile Links:** Encodes the active profile and language cleanly in URL query parameters (`parseProfileFromQuery` / `serializeProfileToQuery`).
- **Privacy by Design:** Zero accounts, zero backend student database uploads, and a one-click browser data reset in Privacy settings.

---

## Academic Team (`1BCP308`)

| ID | Team Member | Role |
| :--- | :--- | :--- |
| `DIP02` | **Adarsh Yalagoud** | Scheme Research & Rules Architecture |
| `DIP05` | **Charan A** | Eligibility Logic & Bilingual Localization |
| `DIP07` | **Dhileep Kumar GM** | Frontend Systems & Accessibility |

**Institution:** Department of Computer Science & Engineering, Cambridge Institute of Technology, Bengaluru  
**Target Goal:** UN SDG 4 — Quality Education

---

## Tech Stack

- **Framework:** React `19.0.1` + TypeScript (`~7.0.2`)
- **Build Tool:** Vite `8.3.0` (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/vite`)
- **Icons:** `lucide-react` (`^0.546.0`)
- **Fonts:** Plus Jakarta Sans, Hanken Grotesk, Inter, JetBrains Mono, Noto Sans Kannada

---

## Project Structure

```text
schemematch (1)/
├── index.html                        # App entry HTML & Google Fonts links
├── metadata.json                     # Project metadata
├── package.json                      # Dependencies & npm scripts
├── tsconfig.json                     # TypeScript compiler configuration
├── vite.config.ts                    # Vite & Tailwind v4 configuration
└── src/
    ├── App.tsx                       # Root state, hash routing & eligibility workspace
    ├── main.tsx                      # React 19 DOM mount
    ├── index.css                     # Tailwind CSS v4 styles & @media print rules
    ├── types/
    │   └── scheme.ts                 # Shared TypeScript domain interfaces
    ├── data/
    │   ├── schemes.ts                # 20 schemes, 14 document definitions, 3 presets
    │   ├── translations.ts           # Full EN / KN UI strings
    │   ├── pages.ts                  # Guides, About, Contact, Disclaimer, Privacy, Terms
    │   └── reportTemplate.ts         # Structured academic report template dataset
    ├── components/
    │   ├── Navbar.tsx                # Top navigation tabs & EN / ಕನ್ನಡ language toggle
    │   ├── EligibilityPanel.tsx      # 9-field student profile selector & quick presets
    │   ├── SummaryKpiBar.tsx         # 4-card KPI strip, portal tabs, search & sort bar
    │   ├── SchemeCard.tsx            # Scheme detail card, rule chips & status tracker
    │   ├── DocumentDrawer.tsx        # Slide-over 14-document checklist drawer
    │   ├── GuidesView.tsx            # AY 2026–27 SSP schedules, NSP OTR tips & checklist
    │   ├── ApplicationGuide.tsx      # 4-step workflow, verification portals & warnings
    │   ├── Footer.tsx                # Multi-column footer navigation & official portals
    │   ├── FooterPages.tsx           # About, Contact form, Disclaimer, Privacy & Terms
    │   ├── PrintSummary.tsx          # Print-ready @media print eligibility summary
    │   └── ReportBuilderView.tsx     # Report preview view
    └── utils/
        ├── matching.ts               # Deterministic eligibility evaluation & KPI stats
        ├── contactValidation.ts      # Client-side contact form & hash route helpers
        ├── matching.test.ts          # Unit tests for eligibility rules & filters
        └── pages.test.ts             # Unit tests for bilingual guide & page data
```

---

## Running Locally

### Prerequisites

- **Node.js** (v22+ recommended) and **npm**

### Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (runs on http://localhost:3000)
npm run dev

# 3. Run TypeScript type checking
npm run lint

# 4. Build for production (outputs to dist/)
npm run build

# 5. Preview the production build
npm run preview
```

---

## UI Notes & Browser Printing

- The header and results **Print Report** action buttons are hidden in the web UI while keeping `@media print` styling (`PrintSummary.tsx`) available when printing directly from the browser (`Ctrl+P` / `Cmd+P`).

---

## Official Portal Disclaimer

SchemeMatch provides informational eligibility guidance based on Academic Year **2026–27** scholarship guidelines. Students must verify final circulars, dates, and submit official applications only through government-hosted `.gov.in` portals:

- **Karnataka State Scholarship Portal (SSP):** https://ssp.postmatric.karnataka.gov.in/
- **National Scholarship Portal (NSP):** https://scholarships.gov.in/
- **Seva Sindhu Karnataka:** https://sevasindhu.karnataka.gov.in/
