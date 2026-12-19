# Creators.app — Login and Booking Flow

A polished, responsive frontend implementation of the Creators.app login and creator-booking experience. The project follows the supplied Figma designs and includes authentication, profile onboarding, website personalization, availability setup, call management, call states, and a public booking preview.

## Highlights

- Figma-led responsive UI with modular React components
- Complete authentication and onboarding journey
- Interactive booking setup, pricing, scheduling, and date selection
- Call request management with accept, decline, undo, and empty states
- Lobby and live-call interfaces
- Public creator booking page
- Local session persistence for demo data
- Accessible form controls, keyboard focus, dialog behavior, and validation states
- Tailwind CSS v4 integration with a shared design-token layer

## Technology Stack

| Area | Technology |
| --- | --- |
| Framework | React 19 |
| Language | TypeScript |
| Build Tool | Vite 8 |
| Routing | React Router DOM 7 |
| Styling | Tailwind CSS 4 and shared CSS |
| Icons | Lucide React |
| Linting | Oxlint |
| Package Manager | npm |

## User Flows

### 1. Authentication

1. Start at `/login`.
2. Choose email or mobile login.
3. Email addresses receive the appropriate create-account or password path.
4. Mobile numbers validate and continue to OTP verification.
5. Social sign-in shortcuts can continue the demo journey.
6. Password recovery is available from `/login/forgot-password`.

### 2. Creator Onboarding

1. Complete the profile with name, username, and optional profile photo.
2. The profile supports image upload, file validation, crop/zoom preview, and username validation.
3. Continue to the website preview.
4. Customize the preview with a theme color and font.
5. Complete setup or skip directly to the dashboard.

### 3. Booking Setup

1. Open `/booking` for the booking overview.
2. Set call hours and pricing.
3. Configure availability by day, time slots, breaks, notice periods, and booking limits.
4. Add unavailable date ranges with calendar controls.
5. Complete the setup and manage booking requests.

### 4. Call Management

1. Open `/booking/calls`.
2. Review tabs and upcoming call states.
3. Accept or decline requests.
4. Undo a decline where available.
5. Open the lobby or live-call experience from scheduled calls.

### 5. Public Booking Page

Visit `/book/aisha` to preview the public creator booking page and its booking journey.

## Route Map

| Route | Screen |
| --- | --- |
| `/login` | Email or mobile login |
| `/login/password` | Password entry |
| `/login/create-account` | Account creation |
| `/login/otp` | Mobile OTP verification |
| `/login/forgot-password` | Password recovery |
| `/onboarding/profile` | Profile completion |
| `/onboarding/website` | Website preview and customization |
| `/booking` | Booking dashboard |
| `/booking/availability` | Hours, pricing, and blocked dates |
| `/booking/calls` | Call request management |
| `/booking/calls/lobby` | Call lobby |
| `/booking/calls/live` | Live-call state |
| `/book/aisha` | Public creator booking page |

All unknown routes redirect to `/login`.

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm 9 or newer
- A modern browser

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open the local URL printed by Vite, normally:

```text
http://localhost:5173
```

### Production Build

```bash
npm run build
```

The optimized build is written to `dist/`.

### Preview the Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Recommended Demo Path

```text
/login
  -> Enter a valid email
  -> Create account or password flow
  -> /onboarding/profile
  -> /onboarding/website
  -> /booking
  -> /booking/availability
  -> /booking/calls
```

To test existing-email behavior, use:

```text
aanya@example.com
```

## Project Structure

```text
src/
├── App.tsx                     # Browser router and route composition
├── App.css                     # Product-level responsive UI styles
├── index.css                   # Tailwind setup and global design tokens
├── assets/
│   └── figma/                  # Figma-exported icons and visual assets
├── components/
│   ├── AuthShell.tsx           # Shared authentication layout
│   ├── BookingShell.tsx        # Dashboard navigation and shell
│   ├── WebsiteBuilderPreview.tsx
│   └── booking/                # Reusable booking and call components
├── contexts/
│   └── ProfilePhotoProvider.tsx
└── pages/
    ├── LoginPage.tsx
    ├── PasswordPage.tsx
    ├── CreateAccountPage.tsx
    ├── OtpPage.tsx
    ├── ForgotPasswordPage.tsx
    ├── ProfileCompletionPage.tsx
    ├── WebsiteSetupPage.tsx
    ├── BookingIntroPage.tsx
    ├── AvailabilityPage.tsx
    ├── CallManagementPage.tsx
    ├── CallExperiencePage.tsx
    └── BookingPreviewPage.tsx
```

## Implementation Standards

- **Component boundaries:** Pages handle route-level behavior; reusable UI belongs in `src/components/`.
- **Typed React:** Components use TypeScript props and explicit event types.
- **Controlled interactions:** Forms, tabs, inputs, ranges, and modals use React state.
- **Route-oriented navigation:** React Router owns the complete product flow.
- **Responsive CSS:** Desktop and mobile layouts are handled with shared CSS breakpoints.
- **Design consistency:** Repeated colors, radius, typography, and form patterns use centralized tokens.
- **Validation:** User inputs validate locally with clear, accessible error feedback.
- **Session state:** Demo profile and setup values persist in `sessionStorage` for a smooth browser flow.
- **Accessibility:** Inputs have labels, dialogs use modal semantics, errors use live alert roles, and controls have keyboard focus styles.
- **Non-destructive demo actions:** Call, decline, copy, crop, and confirmation interactions are implemented without backend side effects.

## State and Persistence

The demo uses `sessionStorage` for values that should survive navigation but reset when the browser session ends.

Examples:

| Key | Purpose |
| --- | --- |
| `creatorEmail` | Email login value |
| `creatorPhone` | Mobile login value |
| `creatorAuthMethod` | Selected login method |
| `creatorName` | Creator display name |
| `creatorUsername` | Creator website handle |
| `creatorProfileComplete` | Profile completion state |
| `websiteAccent` | Selected website accent |
| `websiteFont` | Selected website font |

Profile photos are held in the React provider context and are not uploaded to a server in this frontend-only implementation.

## Validation and Quality Checks

Before submission, run:

```bash
npm run lint
npm run build
npm run preview
```

The production build should complete with no TypeScript or Vite errors.

## Deployment

This is a static Vite application and can be deployed on Vercel, Netlify, Render, or any static hosting provider.

### General steps

1. Push the repository to GitHub.
2. Import the repository into the hosting provider.
3. Use `npm run build` as the build command.
4. Use `dist` as the output directory.
5. Configure a SPA rewrite that sends unknown routes to `/index.html`.

### BrowserRouter note

Because the app uses `BrowserRouter`, production hosting must serve `index.html` for route paths such as `/login` and `/booking/calls`. This is required for direct URLs and page refreshes to work.
