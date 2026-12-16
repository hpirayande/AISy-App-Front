# AIPsy Frontend

Persian RTL clinical documentation assistant for therapists. The product supports clinical documentation workflows; AI-generated content is a draft for therapist review, not an autonomous diagnosis.

## Stack

- Next.js 16 + React 19 + TypeScript
- Tailwind CSS 4
- shadcn/ui conventions with AIPsy-owned wrappers and tokens
- Radix UI primitives
- Lucide React
- Vazirmatn

## Routes

- `/clients` — client directory (prototype data)
- `/login` — separate sign-in screen
- `/signup` — separate registration screen

## Development

```bash
npm install
npm run dev
```

## Design system

See `DESIGN_SYSTEM.md` for colors, typography, component conventions and layout rules.

> Authentication, OTP delivery, persistence, and API integration are not connected yet. Current client records are local prototype data only.
