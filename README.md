# 🎬 SetReady

### Ready. Set. Shoot.

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## 📖 Overview

SetReady is a lightweight, responsive digital call sheet application designed to simplify film production scheduling.

It allows production teams to organise shoot details, scene schedules and cast call times within a single workspace. Call sheets can be previewed in real time, shared with crew members through read-only links, and printed or saved as PDFs.

The application was developed as part of a technical recruitment assignment for Pauly Jr Pictures, with an emphasis on simplicity, usability and practical functionality.

## 🌐 Live Demo

**Live Application:** https://set-ready-chi.vercel.app/

**Source Code:** https://github.com/Zaaal04/SetReady

## ✨ Key Features

### Production Management

- Configure shoot date, location and general call time.
- Add, edit and delete scenes.
- Manage cast members, character names and individual call times.
- Automatically organise scenes and cast members chronologically.

### Live Call Sheet Preview

- Real-time updates as production details change.
- Dedicated call sheet preview mode.
- Responsive layouts for desktop and mobile devices.
- Cinematic dark-themed interface.

### Smart Scene Import

Import multiple scenes at once using structured plain text.

Example:

```text
07:00 - Scene 01 - Opening sequence
09:30 - Scene 04 - Cafe conversation
11:30 - Scene 05A - Beachside dialogue
```

The application uses rule-based parsing to extract scene numbers, descriptions and scheduled times while identifying incorrectly formatted entries.

### Read-Only Sharing

- Generate shareable call sheet links.
- Allow cast and crew to view call sheets without signing in.
- Display a read-only badge for shared call sheets.
- Hide editing and sharing controls from the receiver's interface.
- Prevent shared call sheets from overwriting locally saved production data.

### Print and PDF Export

- Print production call sheets directly from the browser.
- Save call sheets as PDFs using the browser's print functionality.
- Use a dedicated print-friendly layout.

### Automatic Data Persistence

Production details are automatically saved using browser LocalStorage, allowing users to resume their work after refreshing or reopening the application.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| TypeScript | Type safety and maintainability |
| Tailwind CSS | Responsive styling |
| Vite | Development server and production bundling |
| Lucide React | Interface icons |
| LocalStorage | Browser-based data persistence |
| Vitest | Automated unit testing |
| Git and GitHub | Version control |
| Vercel | Hosting and deployment |

## 🏗️ Application Architecture

SetReady follows a modular, component-based frontend architecture.

```text
User Input
    │
    ▼
React Components
    │
    ▼
Central Call Sheet State
    │
    ├──► LocalStorage Persistence
    │
    ├──► Chronological Sorting
    │
    ├──► Live Call Sheet Preview
    │
    ├──► Shareable Read-Only Snapshot
    │
    └──► Print / PDF Export
```

React state acts as the central source of truth. Updates to production information are reflected immediately in the call sheet preview and saved locally.

## 📁 Project Structure

```text
SetReady/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── ShootDetails.tsx
│   │   ├── SceneManager.tsx
│   │   ├── CastManager.tsx
│   │   ├── CallSheetPreview.tsx
│   │   └── SmartImport.tsx
│   ├── types/
│   │   └── callsheet.ts
│   ├── utils/
│   │   ├── helpers.ts
│   │   ├── helpers.test.ts
│   │   ├── parser.ts
│   │   ├── parser.test.ts
│   │   ├── storage.ts
│   │   └── share.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── vite.config.ts
```

## 🚀 Getting Started

### Prerequisites

- Node.js compatible with the project's Vite version
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Zaaal04/SetReady.git
```

Navigate to the project directory:

```bash
cd SetReady
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local address displayed in the terminal.

### Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 🧪 Automated Testing

SetReady includes 20 automated unit tests implemented using Vitest.

| Test Suite | Tests |
|---|---:|
| Helper Functions | 12 |
| Smart Scene Import | 8 |
| **Total** | **20** |

The tests cover:

- Time formatting.
- Date formatting.
- Chronological scene sorting.
- Chronological cast sorting.
- Input immutability.
- Empty input handling.
- Scene parsing.
- Alphanumeric scene numbers.
- Invalid time detection.
- Malformed input detection.

Run the tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## 🔒 Sharing and Data Privacy

SetReady operates without a backend, database or authentication system.

Production information is stored locally in the user's browser. Shared links contain an encoded snapshot of the call sheet, allowing receivers to view it without accessing the creator's local data.

Shared call sheets are read-only within the application interface. However, URL snapshots are not encrypted or cryptographically signed. Anyone possessing a shared link can view its contents, and manually modifying the encoded data can produce an altered snapshot.

Changes made to the original call sheet after sharing require a new link to be generated.

## ⚠️ Current Limitations

- Supports one locally stored production call sheet per browser.
- No cloud-based storage or cross-device synchronisation.
- Shared links represent snapshots rather than live documents.
- Smart Scene Import requires a supported text format.
- No authentication or centralised permission management.
- No real-time collaboration.
- Large call sheets may encounter practical URL length limitations.
- Chronological sorting assumes a single shoot day.

These limitations reflect the decision to prioritise a lightweight, functional application without unnecessary infrastructure.

## 🔮 Future Improvements

- Multiple production and call sheet management.
- Cloud-based storage and synchronisation.
- Crew feedback and change requests.
- Secure, centrally managed sharing links.
- AI-assisted extraction of unstructured scene schedules.
- Real-time collaboration.
- Expanded integration and end-to-end testing.

## 👨‍💻 Developer

**George Salvio**

GitHub: https://github.com/Zaaal04

Portfolio: https://george-salvio-portfolio.vercel.app/

---

**SetReady — Ready. Set. Shoot.**

*Built for the people behind the camera.*
