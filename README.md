# MediFlow - Full Stack Clinic Management System

MediFlow is a premium healthcare management platform built as a production-quality portfolio project for professional clients, Fiverr listings, and SaaS demonstrations.

## Overview

The app combines a polished healthcare landing page with a protected clinic workspace for administrators, doctors, and receptionists. It includes authentication, role-aware dashboards, patient management, doctor profiles, appointment scheduling, medical records, billing, analytics, settings, loading states, empty states, dark mode, and responsive navigation.

## Features

- JWT authentication with login, registration, logout, password hashing, and protected routes
- Demo account: `doctor@mediflow.com` / `Demo1234`
- Role-specific dashboard widgets for Administrator, Doctor, and Receptionist
- Landing page with hero, features, doctors/roles, testimonials, pricing, FAQ, and footer
- Admin dashboard with statistics, revenue chart, appointment chart, schedule, activity, and notifications
- Patient list with search, filters-ready structure, status badges, pagination, details, and medical history UI
- Doctor management with departments, availability, ratings, and contact info
- Appointments calendar, schedule table, create appointment form, and status management UI
- Medical records UI for notes, diagnoses, prescriptions, lab results, and attachments
- Billing with invoices, payment status, revenue summary, outstanding payments, and charts
- Analytics with revenue, appointments, patient growth, departments, and monthly report cards
- Settings for clinic info, working hours, notifications, account controls, and dark mode

## Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Shadcn/UI-style reusable components
- Next.js Route Handlers as Express-style APIs
- MongoDB and Mongoose models
- JWT authentication
- bcryptjs password hashing
- React Hook Form and Zod validation
- TanStack Table
- Recharts
- Framer Motion-ready architecture
- next-themes dark mode

## Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Create `.env.local`:

```env
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster.mongodb.net/mediflow
JWT_SECRET=replace-with-a-long-random-secret
```

The demo account works without MongoDB. Registration requires `MONGODB_URI`.

## Folder Structure

```text
app/              Next.js routes, pages, layouts, and API route handlers
components/       Reusable application and UI components
components/ui/    Shadcn-style primitives
hooks/            Client hooks
lib/              Auth, database, validations, utilities, demo data
models/           Mongoose models
services/         Application data services
types/            Shared TypeScript types
utils/            Small reusable helpers
```

## Deployment

1. Push the project to GitHub.
2. Import it into Vercel.
3. Add `MONGODB_URI` and `JWT_SECRET` as environment variables.
4. Deploy.

## Screenshots Placeholder

Add screenshots for:

- Landing page
- Login page
- Admin dashboard
- Patient management
- Appointment scheduler
- Billing and analytics
- Dark mode
- Mobile sidebar

## Demo Credentials

```text
Email: doctor@mediflow.com
Password: Demo1234
```

## Portfolio Description

MediFlow is a modern full-stack clinic management system designed for healthcare teams that need a clean, reliable workspace for patient operations. The project demonstrates production-grade frontend architecture, secure authentication, reusable UI components, typed data models, validated API routes, responsive design, analytics dashboards, and a premium SaaS visual style suitable for client delivery.
