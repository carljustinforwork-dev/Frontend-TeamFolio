# Teamfolio frontend

Teamfolio is an academic collaboration frontend converted from the 25 frames in the existing Google Stitch project. The project includes 24 desktop source frames and one dedicated mobile source frame. The converted desktop pages also adapt to smaller viewports. [Google Stitch project](https://stitch.google.com/projects/2585695937901062432)

## Run locally

Use Node.js 22.12 or later and pnpm. Run these commands from the project root.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm test
pnpm build
pnpm preview
```

If `pnpm` is not available in PowerShell, use the Node.js package manager that is already installed:

```powershell
npm install
npm run dev
```

Open the URL printed by Vite. Visiting the root URL opens `index.html`, which redirects to the Teamfolio splash screen. Use the landing page to sign up or sign in with the sample fields, then select a role. The demo verification code is `123456`. The sample invitation code is `SCMS-2026-IT`. To switch roles after onboarding, open the account menu in a workspace.

In VS Code, open the `teamfolio` folder and run `pnpm dev` in the integrated terminal. Open Vite's **Local** HTTP URL in your browser. VS Code's direct preview of `index.html` uses a `file://` URL, which can trigger the trusted-folder error and bypasses Vite's module and CSS processing.

## Source layout

```text
teamfolio/
├── index.html                        Vite entry
├── package.json
├── pnpm-lock.yaml
├── screens.json                      Stitch frame IDs and build routes
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── assets/
│       ├── fonts/                     Local fonts and notices
│       └── images/                    Local illustration and photo
├── src/
│   ├── css/
│   │   ├── components.css
│   │   ├── global.css
│   │   ├── stitch-shared.css
│   │   ├── typography.css
│   │   └── variables.css
│   ├── js/
│   │   ├── components/ui.js           Controls, dialogs, toasts, downloads
│   │   ├── services/demo-store.js      Browser-local demo data
│   │   ├── entry.js
│   │   └── main.js                    Routing and workspace shell behavior
│   └── pages/
│       ├── onboarding/
│       ├── projects/
│       ├── student/
│       ├── leader/
│       ├── shared/
│       └── professor/
└── tests/
    └── source.test.js
```

Each frame has its own HTML, CSS, and JavaScript files. Shared style rules, design tokens, and workspace behaviors live in the shared modules. Tailwind compiles at build time through the Vite plugin. Inline SVGs provide the added workspace controls, and the bundled Material Symbols font preserves the existing Stitch glyphs. [Tailwind Vite setup](https://tailwindcss.com/docs/installation/using-vite)

## Reference styling

Display headlines and compact labels use the bundled Barlow Condensed font to match the supplied reference. Primary actions across the interface use a square Teamfolio blue box, uppercase label, and a small diagonal arrow on key calls to action. Body copy and existing Teamfolio surfaces retain their original typography and shapes.

## Demo features

- Registration, sign-in, code verification, role selection, profile setup, invitation-code or link joining, project creation, and invitation drafting.
- Student dashboard, milestone list and Kanban views, milestone-to-upload navigation, file picker and drag-and-drop, external links, progress simulation, drafts, status filters, and revision resubmission.
- Leader queue selection, approval, change requests, comment persistence, contribution filtering, project completion, archiving, and restoration.
- Professor course and report navigation, CSV export, and browser print-to-PDF. The final report also opens the browser print dialog.
- Workspace navigation and search, notification read state, dark mode, mobile navigation, reusable accessible dialogs, feedback messages, and table scroll regions.

## Demo boundaries and asset differences

Authentication, verification, invitation delivery, role permissions, uploaded attachments, and activity use demo behavior. Data and preferences are stored in the current browser. Passwords are never persisted. File selection records metadata and simulates transfer. The review download produces a receipt because Stitch did not supply actual submission files. Google OAuth and password reset show their integration requirements. The PDF action opens the browser print dialog, where you can select **Save as PDF**.

The two image links embedded in the Stitch export redirected to Google sign-in when retrieved for bundling. The landing frame uses a local collaboration photo by Brooke Cagle, and verification uses a recreated envelope illustration. The exported layout, brand palette, font hierarchy, and icon treatments were retained, with responsive adjustments for smaller widths. [Photo source](https://unsplash.com/photos/a-group-of-friends-at-a-coffee-shop--uHVRvDr7pg) · [Unsplash license](https://unsplash.com/license)

## Stitch screen checklist

### Branding and onboarding

- [x] 1. Splash Screen (desktop source) — [HTML](src/pages/onboarding/splash-screen.html) · [CSS](src/pages/onboarding/splash-screen.css) · [JS](src/pages/onboarding/splash-screen.js)
- [x] 2. Welcome / Landing (desktop source) — [HTML](src/pages/onboarding/landing-page.html) · [CSS](src/pages/onboarding/landing-page.css) · [JS](src/pages/onboarding/landing-page.js)
- [x] 3. Log In (desktop source) — [HTML](src/pages/onboarding/login.html) · [CSS](src/pages/onboarding/login.css) · [JS](src/pages/onboarding/login.js)
- [x] 4. Sign Up (desktop source) — [HTML](src/pages/onboarding/signup.html) · [CSS](src/pages/onboarding/signup.css) · [JS](src/pages/onboarding/signup.js)
- [x] 5. Email Verification (desktop source) — [HTML](src/pages/onboarding/email-verification.html) · [CSS](src/pages/onboarding/email-verification.css) · [JS](src/pages/onboarding/email-verification.js)
- [x] 6. Select Your Role (desktop source) — [HTML](src/pages/onboarding/role-selection.html) · [CSS](src/pages/onboarding/role-selection.css) · [JS](src/pages/onboarding/role-selection.js)

### Account and project lifecycle

- [x] 7. Complete Your Profile (desktop source) — [HTML](src/pages/projects/complete-profile.html) · [CSS](src/pages/projects/complete-profile.css) · [JS](src/pages/projects/complete-profile.js)
- [x] 8. Join a Project (desktop source) — [HTML](src/pages/projects/join-project.html) · [CSS](src/pages/projects/join-project.css) · [JS](src/pages/projects/join-project.js)
- [x] 9. Create Project (desktop source) — [HTML](src/pages/projects/create-project.html) · [CSS](src/pages/projects/create-project.css) · [JS](src/pages/projects/create-project.js)
- [x] 10. Invite Team Members (desktop source) — [HTML](src/pages/projects/invite-team-members.html) · [CSS](src/pages/projects/invite-team-members.css) · [JS](src/pages/projects/invite-team-members.js)
- [x] 24. Project Completion & Final Report (desktop source) — [HTML](src/pages/projects/project-completion.html) · [CSS](src/pages/projects/project-completion.css) · [JS](src/pages/projects/project-completion.js)
- [x] 25. Archived Projects (desktop source) — [HTML](src/pages/projects/archived-projects.html) · [CSS](src/pages/projects/archived-projects.css) · [JS](src/pages/projects/archived-projects.js)

### Student Member

- [x] 11. Student Dashboard (desktop source) — [HTML](src/pages/student/student-dashboard.html) · [CSS](src/pages/student/student-dashboard.css) · [JS](src/pages/student/student-dashboard.js)
- [x] 12. Milestone Board (desktop source) — [HTML](src/pages/student/milestone-board.html) · [CSS](src/pages/student/milestone-board.css) · [JS](src/pages/student/milestone-board.js)
- [x] 13. Submit Work (desktop source) — [HTML](src/pages/student/submit-work.html) · [CSS](src/pages/student/submit-work.css) · [JS](src/pages/student/submit-work.js)
- [x] 14. My Work (desktop source) — [HTML](src/pages/student/my-work.html) · [CSS](src/pages/student/my-work.css) · [JS](src/pages/student/my-work.js)
- [x] 23. Mobile Student Dashboard (mobile) — [HTML](src/pages/student/mobile-student-dashboard.html) · [CSS](src/pages/student/mobile-student-dashboard.css) · [JS](src/pages/student/mobile-student-dashboard.js)

### Student Leader

- [x] 15. Leader Dashboard (desktop source) — [HTML](src/pages/leader/leader-dashboard.html) · [CSS](src/pages/leader/leader-dashboard.css) · [JS](src/pages/leader/leader-dashboard.js)
- [x] 16. Review Queue (desktop source) — [HTML](src/pages/leader/review-queue.html) · [CSS](src/pages/leader/review-queue.css) · [JS](src/pages/leader/review-queue.js)
- [x] 17. Request Changes Feedback (desktop source) — [HTML](src/pages/leader/request-changes.html) · [CSS](src/pages/leader/request-changes.css) · [JS](src/pages/leader/request-changes.js)

### Shared workspace

- [x] 18. Contribution Dashboard (desktop source) — [HTML](src/pages/shared/contribution-dashboard.html) · [CSS](src/pages/shared/contribution-dashboard.css) · [JS](src/pages/shared/contribution-dashboard.js)
- [x] 21. Notifications (desktop source) — [HTML](src/pages/shared/notifications.html) · [CSS](src/pages/shared/notifications.css) · [JS](src/pages/shared/notifications.js)
- [x] 22. Settings (desktop source) — [HTML](src/pages/shared/settings.html) · [CSS](src/pages/shared/settings.css) · [JS](src/pages/shared/settings.js)

### Professor

- [x] 19. Professor Dashboard (desktop source) — [HTML](src/pages/professor/professor-dashboard.html) · [CSS](src/pages/professor/professor-dashboard.css) · [JS](src/pages/professor/professor-dashboard.js)
- [x] 20. Professor Reports (desktop source) — [HTML](src/pages/professor/professor-reports.html) · [CSS](src/pages/professor/professor-reports.css) · [JS](src/pages/professor/professor-reports.js)

