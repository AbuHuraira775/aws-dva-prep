# Cert Prep

Original practice exams and a NestJS-inspired syllabus for **AWS Certified Developer – Associate (DVA-C02)**, plus unofficial predicted **DVA-C03**, **AWS Certified AI Practitioner (AIF-C01)**, and **Couchbase Associate Python Developer (CB130py)** practice.

> **Disclaimer:** Not affiliated with Amazon Web Services or Couchbase. Original practice content. Results are simulations only and are not official exam scores.

## Quick start

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

## Scripts

| Command              | Description                  |
| -------------------- | ---------------------------- |
| `npm run dev`        | Vite development server      |
| `npm run test`       | Vitest unit tests            |
| `npm run test:watch` | Vitest watch mode            |
| `npm run build`      | Typecheck + production build |
| `npm run preview`    | Preview the production build |
| `npm run lint`       | ESLint                       |
| `npm run format`     | Prettier write               |

## Features

- 6 course tracks / 18 exams: DVA dumps+predicted, AIF-C01 dumps+predicted, CB130py dumps+predicted
- AWS-style launch flow: overview → checklist → agreement → tutorial → countdown
- Timed exam UI with palette, flagging, keyboard shortcuts, autosave/resume via `endsAt`
- Scaled scoring (100–1000), domain bars, answer review with per-option explanations
- Docs-style syllabus for DVA, AIF-C01, and CB130py tracks, Ctrl+K search, comparison cheat sheets
- Study checklist per track with streaks and recommended next topic
- Light theme by default, with dark/light toggle

## Architecture

```mermaid
flowchart TB
  UI[React Router pages] --> Stores[Zustand stores]
  Stores --> LS[(localStorage)]
  UI --> Data[Typed exam and syllabus data]
  Data --> Zod[Zod validation at load]
  UI --> Lib[scoring / shuffle / time]
  Lib --> Tests[Vitest unit tests]
```

### Key folders

```
src/
  app/           Router and providers
  components/    UI, layout, exam, syllabus, charts
  features/      Route-level pages
  stores/        examStore, historyStore, progressStore, uiStore
  data/exams/    18 exams across 6 dumps/predicted tracks (parts + assembly)
  data/syllabus/ Service lessons + comparisons
  lib/           Pure scoring, shuffle, time helpers
  tests/         Vitest suites
```

## How to add questions

1. Prefer the existing helper pattern in `src/data/exams/*-question.ts`.
2. Append questions to a part file (`*-part1.ts` … `*-part3.ts`) or add a new part.
3. Keep domain totals near **21 / 17 / 15 / 12**, ~10 multiple-response items, and **15 unscored** questions.
4. Every option needs an explanation. Link official AWS docs in `referenceLinks`.
5. Run `npm run test` — `examContent.test.ts` validates counts, domains, and correct-answer shape.
6. The assembly file (for example `dva-c02-exam-1.ts`) must export an `ExamDefinition` consumed by `src/data/exams/index.ts` (Zod-parsed).

## Exam groups

| Group | Exams |
| --- | --- |
| DVA-C02 – Past Exam Pattern Practice | Exam 1–3 |
| DVA-C03 – Predicted Exams (Unofficial) | Exam 1–3 |
| AIF-C01 – Past Exam Pattern Practice | Exam 1–3 (65 Q / 90 min) |
| AIF-C01 – Predicted Exams (Unofficial) | Predicted Exam 1–3 |
| CB130py – Past Exam Pattern Practice | Exam 1–3 (40 Q / 60 min) |
| CB130py – Predicted Exams (Unofficial) | Predicted Exam 1–3 |

## Stack

Vite · React 18 · TypeScript (strict + `noUncheckedIndexedAccess`) · Zustand persist · React Router · Tailwind CSS v4 · Framer Motion · Recharts · prism-react-renderer · Zod · Vitest · Testing Library

## License / trademark

AWS, Couchbase, and related marks are trademarks of their respective owners. Cert Prep is an independent study project.
