# BINUS Sports Hub

A web app prototype for booking sports facilities at BINUS @Malang. Students and lecturers can browse courts and reserve two-hour slots, and facility administrators can manage facilities and reservations.

> **Note:** This is a front-end demo. It has no backend or real authentication, and all data is fictional and stored in your browser.

## Features

**Students and lecturers**
- Browse and search futsal, basketball, badminton and volleyball facilities
- View facility details, amenities and rules
- Save favorite facilities
- Book two-hour slots between 06:00 and 22:00, with taken slots blocked
- View, track and cancel bookings
- Get a booking code and a QR-style check-in pass

**Administrators**
- Dashboard with booking and facility usage statistics
- Add facilities and activate or deactivate them
- Filter reservations and update their status
- Daily reports with CSV export and print / save as PDF

## Tech Stack

- [React 18](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/) icons

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18, 20, or 22 and later
- npm

### Installation

```bash
git clone https://github.com/Raffy626/booking-facility-binus.git
cd booking-facility-binus
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

### Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the development server             |
| `npm run build`   | Type-check and build for production      |
| `npm run preview` | Preview the production build locally     |

## Demo Accounts

Use a one-click demo login, or enter one of these IDs with any password of at least 4 characters.

| Role     | Name              | ID           |
| -------- | ----------------- | ------------ |
| Student  | Nadia Kusuma      | `2700000101` |
| Lecturer | Dr. Hendra Wijaya | `DSN-0042`   |
| Admin    | Raka Pratama      | `ADM-001`    |

Other IDs also work and create a temporary user. An ID containing `admin` gets the admin role. An ID containing `lecturer` or `dosen`, or starting with `D`, gets the lecturer role. Anything else is a student.

## Project Structure

```
src/
├── components/   # Shared UI and admin layout
├── context/      # App state, routing, auth and booking logic
├── data/         # Demo users, facilities and bookings
├── pages/        # User and admin screens
├── App.tsx       # Page switching
├── main.tsx      # Entry point
├── types.ts      # Shared TypeScript types
└── index.css     # Global styles
```

## Data and Storage

The session, facilities, bookings and favorites are saved in `localStorage`. To restore the default facilities, bookings and favorites, use the reset option on the Profile page.

## Limitations

- Login is simulated, so anyone can get admin access. Do not use it with real data.
- Bookings are not shared between browsers or devices, so double-booking is only prevented locally.
- The QR pass is a visual placeholder and cannot be scanned.
- Navigation uses in-app state, so pages have no unique URLs and a refresh returns to the landing page.

## Possible Improvements

- Backend API and database
- Real campus authentication (SSO)
- Server-side booking conflict checks
- Scannable QR check-in
- URL-based routing
