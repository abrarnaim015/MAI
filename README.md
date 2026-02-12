# MAI Contact Form Take‑Home

This repository contains a small but production‑minded implementation of a **contact form landing page** built with **Next.js (App Router)** on the frontend and a **Laravel JSON API** on the backend.

It’s structured to highlight:

- **UI/UX quality and form experience**
- **Clean, maintainable code and clear component boundaries**
- **Explicit API contracts between frontend and backend**
- **Lightweight anti‑spam and analytics tracking**

---

## Screenshots

### Desktop view

![MAI Contact – Desktop](./public/MAI1.png)

### Mobile view

![MAI Contact – Mobile](./public/MAI2.png)

---

## High‑Level Architecture

The system is split into two logical parts:

- **Frontend**: Next.js (App Router) + React + Tailwind CSS
  - Location: this repository root (`MAI/`)
  - Responsibilities:
    - Render marketing landing page and contact form
    - Handle client‑side validation and UX states
    - Send form data to the Laravel API
    - Track form analytics events (console logging for now)

- **Backend**: Laravel API
  - Location: `backend/` (this folder contains the Laravel code you can copy into or use inside a full Laravel installation)
  - Responsibilities:
    - Expose `POST /api/contacts` endpoint
    - Validate payload and enforce response contract
    - Persist contact messages
    - Apply simple anti‑spam (honeypot field)

The two communicate over HTTP using a **small, typed API client** in `lib/api.ts` on the Next.js side.

---

## Project Structure

At a high level, the repository is organized as follows:

```text
MAI/
├─ app/                         # Next.js App Router entrypoints
│  ├─ layout.tsx                # Root layout (HTML shell, global styles)
│  └─ page.tsx                  # Landing page (Header, Hero, Contact form, Footer)
│
├─ components/                  # Reusable React components
│  ├─ layout/
│  │  ├─ Header.tsx             # Sticky header + navigation
│  │  └─ Footer.tsx             # Minimal footer
│  ├─ sections/
│  │  ├─ HeroSection.tsx        # Hero headline, description, primary CTA
│  │  └─ ContactFormSection.tsx # Main contact form section (client component)
│  └─ ui/
│     ├─ Button.tsx             # Reusable button component
│     ├─ Input.tsx              # Labeled input with inline error/hint
│     └─ Textarea.tsx           # Labeled textarea with inline error/hint
│
├─ lib/
│  ├─ api.ts                    # Frontend API client → Laravel /api/contacts
│  ├─ analytics.ts              # Lightweight analytics event logging
│  └─ cn.ts                     # Utility for composing Tailwind class names
│
├─ types/
│  └─ api.ts                    # Shared TS types for contact API request/response
│
├─ backend/                     # Laravel API reference implementation (to copy into a full Laravel app)
│  ├─ app/
│  │  ├─ Models/
│  │  │  └─ Contact.php         # Eloquent model for stored contacts
│  │  └─ Http/
│  │     ├─ Controllers/
│  │     │  └─ ContactController.php  # Handles POST /api/contacts
│  │     └─ Requests/
│  │        └─ StoreContactRequest.php # Validation + honeypot anti‑spam + JSON error shape
│  ├─ config/
│  │  └─ cors.php               # CORS config allowing Next.js origin in dev
│  ├─ database/
│  │  └─ migrations/
│  │     └─ 2026_02_11_000000_create_contacts_table.php # contacts table schema
│  └─ routes/
│     └─ api.php                # Declares POST /api/contacts route
│
├─ context/                     # Take‑home prompt & context (not used at runtime)
│  ├─ context.md
│  ├─ PART A — NEXT.JS.md
│  └─ PART B — LARAVEL API.md
│
├─ .env                         # Local env (example in .env.local.example for Next.js)
├─ .env.local.example           # Next.js env example (NEXT_PUBLIC_API_BASE_URL)
├─ next.config.mjs              # Next.js configuration
├─ postcss.config.mjs           # PostCSS config for Tailwind
├─ tailwind.config.ts           # Tailwind CSS configuration
├─ tsconfig.json                # TypeScript configuration
├─ package.json                 # Frontend dependencies & scripts
├─ package-lock.json
└─ README.md                    # This documentation
```

Runtime build artifacts such as `.next/` and `node_modules/` are omitted here for brevity.

## Frontend (Next.js) Overview

### Tech Stack

- **Next.js** 14 (App Router, `app/` directory)
- **React** 18 (function components, hooks)
- **TypeScript**
- **Tailwind CSS** for styling

### Structure

- `app/layout.tsx`
  - Root layout, sets HTML `<html>`/`<body>` structure and global styling.
  - Enables `scroll-smooth` on the `<html>` element for nicer in‑page navigation.

- `app/page.tsx`
  - Main landing page composition:
    - `Header`
    - `HeroSection`
    - `ContactFormSection`
    - `Footer`

- `components/layout/Header.tsx`
  - Sticky header with:
    - Brand label
    - Accessible navigation linking to the contact form (`#contact`).

- `components/layout/Footer.tsx`
  - Minimal footer with copyright text.

- `components/sections/HeroSection.tsx`
  - Hero content:
    - Clear headline and supporting copy
    - CTA button that scrolls to the form section
  - Uses semantic `<section>` and headings, mobile‑first sizing.

- `components/sections/ContactFormSection.tsx`
  - Client component (`"use client"`).
  - Implements the contact form UX and behavior:
    - **Controlled inputs** using React state
    - **Inline validation** on blur and as the user types
    - **Disabled submit button** when invalid or during submission
    - **Loading state** while submitting (`"Sending..."`)
    - **Success state** banner after successful submit
    - **Error state** banner for validation / API / unexpected errors
    - **Keyboard accessible**, with semantic HTML and focus states
    - **Honeypot field** hidden from users but present in markup for anti‑spam
  - Delegates actual network calls to `lib/api.ts`.

- `components/ui/Input.tsx` and `components/ui/Textarea.tsx`
  - Reusable form inputs:
    - Render `<label>` + `<input>` / `<textarea>` + error/hint text
    - Attach ARIA attributes (`aria-invalid`, `aria-describedby`) for accessibility
    - Style via Tailwind with visible focus rings

- `components/ui/Button.tsx`
  - Reusable button with `primary` and `ghost` variants.
  - Handles disabled state and consistent sizing.

- `lib/cn.ts`
  - Tiny class name utility to combine conditional Tailwind classes.

- `lib/api.ts`
  - Frontend API client responsible for talking to the Laravel backend.
  - Uses the shared `ContactRequest`/`ContactResponse` types from `types/api.ts`.
  - Reads the base URL from `NEXT_PUBLIC_API_BASE_URL` (defaults to `http://localhost:8000` for local dev).
  - Sends a `POST` request to `/api/contacts` with JSON payload.
  - Normalizes any unexpected server error into a safe `"status": "error"` response.

- `lib/analytics.ts`
  - Lightweight analytics tracker that currently just logs to `console`:
    - `form_start` (first interaction with any input; fires only once per page load)
    - `form_submit`
    - `form_submit_success`
    - `form_submit_error`
  - Centralized functions so UI layer doesn’t mix in logging logic everywhere.

- `types/api.ts`
  - Shared TypeScript types for the contact API contract:
    - Request payload structure
    - Success and error response structures

---

## Backend (Laravel API) Overview

The `backend/` folder in this repo contains **Laravel‑specific PHP files only** (controller, model, request, migration, and CORS config).  
You are expected to create a full Laravel app (via Composer) and then copy/merge these files into that app, so you benefit from a clean separation between:

- `MAI/` → pure Next.js frontend
- `backend/` (inside this repo) → reference implementation for your Laravel API layer

### API Endpoint

- **Method**: `POST`
- **Path**: `/api/contacts`
- **Consumes**: `application/json`
- **Produces**: `application/json` only (API‑first, no Blade views)

### Request Payload

Expected JSON payload:

```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "message": "string",
  "honeypot": "" // should be empty for real users
}
```

### Validation Rules

Defined in `App\Http\Requests\StoreContactRequest`:

- `name`: `required|string|min:2`
- `email`: `required|email`
- `phone`: `required|string`
- `message`: `required|string`
- `honeypot`: `nullable|string`

#### Honeypot Anti‑Spam

The `StoreContactRequest` uses `withValidator` to perform a simple honeypot check:

- If `honeypot` is **non‑empty**, it adds an error:
  - `honeypot: ["Spam detected."]`
- This is triggered when bots fill in all inputs, including the hidden honeypot field.
- No external services, very lightweight, and easy to adjust or remove later.

### Error Response Format

On validation failure (including honeypot), `StoreContactRequest::failedValidation()` returns:

- HTTP status: **422 Unprocessable Entity**
- Body:

```json
{
  "status": "error",
  "errors": {
    "field": ["Error message"],
    "another_field": ["Another message"]
  }
}
```

The Next.js client relies on this shape to display field‑specific errors and a general message.

### Success Response Format

When validation passes, `App\Http\Controllers\ContactController@store`:

- Persists the contact in the `contacts` table.
- Returns:

```json
{
  "status": "success",
  "contact_id": 123,
  "message": "Contact submitted successfully"
}
```

with HTTP status **201 Created**.

### Data Model

- `App\Models\Contact`
  - `fillable` attributes:
    - `name`, `email`, `phone`, `message`, `honeypot`

- Migration: `create_contacts_table`
  - Columns:
    - `id` (primary key)
    - `name` (`string`)
    - `email` (`string`)
    - `phone` (`string`)
    - `message` (`text`)
    - `honeypot` (`string`, nullable)
    - `created_at`, `updated_at` timestamps

### Routing & CORS

- `routes/api.php`
  - Declares `POST /api/contacts` → `ContactController@store` inside the `api` middleware group.

- `config/cors.php`
  - Allows CORS from the Next.js frontend during development:
    - `paths`: `['api/*', 'sanctum/csrf-cookie']`
    - `allowed_origins`: `[env('FRONTEND_ORIGIN', 'http://localhost:3000')]`
    - `allowed_methods`: `['*']`
    - `allowed_headers`: `['*']`
  - In production, this should be tightened to your actual frontend URL(s).

---

## How Frontend and Backend Work Together

1. **User opens the Next.js landing page** (`/`).
2. **User interacts with the form**:
   - Controlled inputs inside `ContactFormSection` update state.
   - Client‑side validation runs on blur and on change.
   - Analytics `form_start` event fires on first interaction.
3. **User submits the form**:
   - All fields are validated on the client.
   - If any client‑side validation fails:
     - Inline errors are shown.
     - Analytics `form_submit_error` fires with reason `validation_failed`.
   - If client‑side validation passes:
     - Submit button enters `Sending...` loading state.
     - Analytics `form_submit` fires.
     - The form payload, including a (typically empty) `honeypot` field, is sent to `POST /api/contacts` via `lib/api.ts`.
4. **Laravel validates the request**:
   - Field rules + honeypot check run in `StoreContactRequest`.
   - If validation fails:
     - Returns `status: "error"` with `errors` object.
     - Next.js maps those to field errors and a general error banner.
     - Analytics `form_submit_error` fires with reason `api_error`.
   - If validation passes:
     - Contact is stored.
     - Returns `status: "success"` with `contact_id` and message.
     - Next.js shows success banner.
     - Analytics `form_submit_success` fires.

Throughout, responses are strictly JSON; no HTML is returned from the API.

---

## Analytics Events

Analytics in this project are intentionally lightweight and are implemented in `lib/analytics.ts`.  
Rather than sending data to a third‑party service, events are logged to the browser console in a consistent format:

```text
[analytics] <event_name> <payload>
```

### Event Reference

- **`form_start`**
  - **When it fires**:
    - On the **first interaction** with any contact form field (`name`, `email`, `phone`, or `message`), on either:
      - `onChange` (user types into a field), or
      - `onBlur` (user focuses and leaves a field),
    - and only **once per page load** (subsequent interactions do not re‑emit this event).
  - **Where implemented**:
    - `components/sections/ContactFormSection.tsx`:
      - Inside `handleChange` and `handleBlur`, via `trackFormStart({ field })`.
  - **Payload shape**:
    - `{ field: string }`
    - Example: `{ field: "email" }`
  - **Notes**:
    - A module‑level flag `formStarted` in `lib/analytics.ts` ensures this is only logged once.

- **`form_submit`**
  - **When it fires**:
    - Right after the user successfully submits the form on the client (i.e. after client‑side validation passes, before the API call is awaited).
  - **Where implemented**:
    - `ContactFormSection` → `handleSubmit`, just before `submitContactForm(values)` is called:
      - `trackFormSubmit();`
  - **Payload shape**:
    - Currently `{}` (no additional fields).
    - The function accepts an optional payload for future extension.

- **`form_submit_success`**
  - **When it fires**:
    - After the API call to `POST /api/contacts` completes **successfully** (`status: "success"` from the backend), and after the form has been reset to its initial empty state.
  - **Where implemented**:
    - `ContactFormSection` → success branch of `handleSubmit`:
      - `trackFormSubmitSuccess();`
  - **Payload shape**:
    - Currently `{}`.

- **`form_submit_error`**
  - **When it fires**:
    - In three scenarios:
      1. **Client‑side validation failure** before calling the API:
         - When required fields are missing or the email format is invalid.
         - Called as: `trackFormSubmitError({ reason: "validation_failed" })`.
      2. **Backend (API) validation failure**:
         - When the Laravel API returns `status: "error"` with validation messages.
         - Called as: `trackFormSubmitError({ reason: "api_error", fields: string[] })`
           where `fields` is an array of the field names that had backend errors (e.g. `["email", "message"]`).
      3. **Unexpected exceptions** during the API call:
         - Network problems, non‑JSON responses, or thrown errors.
         - Called as: `trackFormSubmitError({ reason: "unexpected_error" })`.
  - **Where implemented**:
    - `ContactFormSection` → `handleSubmit`:
      - On client‑side validation failure.
      - On `response.status === "error"` from the backend.
      - In the `catch` block for unexpected runtime errors.
  - **Payload shape**:
    - Variant 1 (client validation failure):
      - `{ reason: "validation_failed" }`
    - Variant 2 (backend validation failure):
      - `{ reason: "api_error", fields: string[] }`
    - Variant 3 (unexpected error):
      - `{ reason: "unexpected_error" }`

---

## Testing Analytics Events

Because analytics are implemented as `console.log` calls, all testing is done with standard browser dev tools—no external dashboards are required.

### Prerequisites

- Run the frontend from the repository root:

```bash
npm run dev
```

- Open the app in your browser (by default):
  - `http://localhost:3000`
- Open **DevTools Console**:
  - Chrome: `Cmd+Option+J` (macOS) / `Ctrl+Shift+J` (Windows/Linux).

All events will appear in the console with the `[analytics]` prefix.

### How to trigger each event

- **Trigger `form_start`**
  1. With the page loaded and console open, click into any form field (e.g. the `Name` field).
  2. Either:
     - Type a character, or
     - Focus and blur the field.
  3. Expected console output (field name may vary):
     ```text
     [analytics] form_start { field: "name" }
     ```
  4. Repeat interactions with other fields (`email`, `phone`, `message`):
     - **`form_start` should not log again** (fires only once).

- **Trigger `form_submit`**
  1. Fill in the form with **valid** data for all fields.
  2. Click **Send message**.
  3. Expected console output:
     ```text
     [analytics] form_submit {}
     ```
  4. This appears once per submit attempt, regardless of success or failure.

- **Trigger `form_submit_success`**
  1. Ensure the Laravel backend is running and healthy (so the API returns `status: "success"`).
  2. Fill out the form with valid data.
  3. Click **Send message**.
  4. After the request completes:
     - You should see the green success banner in the UI.
     - In the console:
       ```text
       [analytics] form_submit {}
       [analytics] form_submit_success {}
       ```
  5. The form fields will be cleared, ready for another submission.

- **Trigger `form_submit_error` – client‑side validation**
  1. Leave at least one required field empty (e.g. `email`).
  2. Click **Send message**.
  3. Expected:
     - Inline error messages appear under the invalid fields.
     - Console:
       ```text
       [analytics] form_submit_error { reason: "validation_failed" }
       ```
     - No network request is sent to `/api/contacts` in the Network tab.

- **Trigger `form_submit_error` – backend validation / API error**
  1. Temporarily misconfigure the backend or force a validation error. Examples:
     - Use an invalid email format and rely on backend rules only (if client validation is relaxed), or
     - Manually adjust the Laravel `StoreContactRequest` to require another field, then submit without it.
  2. Submit the form.
  3. Expected:
     - Red error banner is shown with a generic message.
     - Console:
       ```text
       [analytics] form_submit {}
       [analytics] form_submit_error { reason: "api_error", fields: ["email", ...] }
       ```
     - The `fields` array lists which fields the backend reported errors for.

- **Trigger `form_submit_error` – unexpected error**
  1. Stop the Laravel server so the API becomes unreachable, or change `NEXT_PUBLIC_API_BASE_URL` to a non‑existent host and restart the frontend dev server.
  2. Fill the form with valid data and click **Send message**.
  3. Expected:
     - Red error banner with a generic “Unexpected error” message.
     - Console:
       ```text
       [analytics] form_submit {}
       [analytics] form_submit_error { reason: "unexpected_error" }
       ```
     - In the Network tab, the request will fail (e.g. with a network error).

Using these flows, you can quickly validate that **all analytics events**:

- Are triggered at the intended points in the UX.
- Carry the expected payloads.
- Show up consistently in the browser console for inspection.

## Local Setup & Running Instructions

### 1. Prerequisites

- **Backend**
  - PHP 8.1+
  - Composer
  - MySQL/Postgres/SQLite (any supported DB)

- **Frontend**
  - Node 18+
  - npm

---

### 2. Backend – Laravel API

If you do **not** already have a Laravel project, create one alongside this repo and then copy the files from the `backend/` folder into it:

```bash
composer create-project laravel/laravel backend
```

Then copy the Laravel files from `MAI/backend/` into the new Laravel project, matching their paths:

- `MAI/backend/app/Models/Contact.php` → `backend/app/Models/Contact.php`
- `MAI/backend/app/Http/Controllers/ContactController.php` → `backend/app/Http/Controllers/ContactController.php`
- `MAI/backend/app/Http/Requests/StoreContactRequest.php` → `backend/app/Http/Requests/StoreContactRequest.php`
- `MAI/backend/database/migrations/2026_02_11_000000_create_contacts_table.php` → `backend/database/migrations/2026_02_11_000000_create_contacts_table.php`
- `MAI/backend/routes/api.php` → merge into (or replace) the Laravel app’s `routes/api.php`
- `MAI/backend/config/cors.php` → replace the Laravel app’s `config/cors.php`

#### 2.1. Configure `.env`

From the `backend/` directory:

```bash
cp .env.example .env
php artisan key:generate
```

Edit `.env` to set up your database and allowed frontend origin:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=mai
DB_USERNAME=your_user
DB_PASSWORD=your_password

FRONTEND_ORIGIN=http://localhost:3000
```

> You can also use SQLite for simplicity by changing `DB_CONNECTION` and pointing `DB_DATABASE` to a `.sqlite` file.

#### 2.2. Run migrations

```bash
php artisan migrate
```

This creates the `contacts` table.

#### 2.3. Start Laravel server

```bash
php artisan serve --host=127.0.0.1 --port=8000
```

The API is available at `http://127.0.0.1:8000`.

Quick sanity check with `curl`:

```bash
curl -X POST http://127.0.0.1:8000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","phone":"123","message":"Hello","honeypot":""}'
```

You should receive a JSON response with `"status": "success"` and a `201` status code.

---

### 3. Frontend – Next.js App

#### 3.1. Environment variables

Create a local env file based on the included example:

```bash
cp .env.local.example .env.local
```

By default, `.env.local` contains:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

If your Laravel server runs on a different host/port, adjust this value accordingly.

#### 3.2. Install dependencies

```bash
npm install
```

#### 3.3. Run Next.js dev server

```bash
npm run dev
```

The frontend will be available at:

- `http://localhost:3000`

---

### 4. Verifying End‑to‑End Behavior

With both servers running:

- Laravel: `http://127.0.0.1:8000`
- Next.js: `http://localhost:3000`

#### 4.1. Visual & UX checks

1. Open `http://localhost:3000` in a browser.
2. Confirm:
   - Sticky header with brand and a “Contact” link that scrolls to the form.
   - Hero section with a meaningful headline and CTA that also scrolls to the form.
   - Contact form in a card layout with good spacing and readable type on mobile.

3. Interaction:
   - Blur away from required fields without filling → inline error messages appear.
   - Enter an invalid email → email‑specific error appears.
   - Submit button remains disabled until the form passes client‑side validation.

#### 4.2. Successful submission

1. Fill in all fields with valid data.
2. Click **Send message**:
   - Button changes to `"Sending..."` while the request is in flight.
   - After a successful response:
     - The green success banner appears.
     - Check the Laravel terminal: a `POST /api/contacts` request should be logged.
     - Check your database; a new row should be present in `contacts`.

#### 4.3. Validation & error paths

1. **Client‑side validation**:
   - Try leaving some fields empty and clicking **Send message**.
   - The form should:
     - Show field‑level errors for missing data.
     - Show a general error banner indicating corrections are needed.

2. **Backend validation**:
   - With DevTools → Network open, submit the form.
   - If you intentionally send invalid data (e.g. bypass client validation or use `curl`), the API returns:
     - HTTP 422
     - JSON with `"status": "error"` and field‑wise `errors`.
   - The frontend maps these backend errors to the corresponding fields.

3. **Anti‑spam (honeypot)**:
   - Use `curl` or Postman to send a request with `"honeypot": "bot"`:

   ```bash
   curl -X POST http://127.0.0.1:8000/api/contacts \
     -H "Content-Type: application/json" \
     -d '{"name":"Spam","email":"spam@example.com","phone":"000","message":"Hi","honeypot":"bot"}'
   ```

   - Expected:
     - HTTP 422
     - JSON `status: "error"` with an entry for `honeypot`.
     - No record created in `contacts`.

#### 4.4. CORS & analytics

- **CORS**
  - In DevTools → Network, inspect the `api/contacts` request:
    - It should **not** be blocked by CORS.
    - You should see the expected JSON response.

- **Analytics**
  - In DevTools → Console, interact with the form:
    - On first click/typing in any field:
      - `[analytics] form_start { field: "name" }` (or whichever field first).
    - On submit:
      - `[analytics] form_submit {}`
      - On success: `[analytics] form_submit_success {}`
      - On validation/API error: `[analytics] form_submit_error { ... }`

---

## Possible Future Improvements

If this were to evolve into a production system, some natural follow‑ups would be:

- **Persistence & monitoring**
  - Add an admin UI or export mechanism for reviewing contacts.
  - Integrate logging/monitoring for API errors and spam rates.

- **Security & robustness**
  - Add rate‑limiting on `POST /api/contacts`.
  - Consider CSRF protection if moving to authenticated flows.
  - Add more detailed logging for honeypot hits (IP, user‑agent).

- **UX refinements**
  - Microcopy tuning in the hero and form.
  - Fine‑tuned spacing/typography for tablet and larger breakpoints.
  - Motion/animation for subtle transitions (while maintaining performance).

For the purposes of this take‑home, the implementation focuses on:

- A smooth, accessible form experience.
- A clear, explicit API contract.
- A small but realistic example of frontend–backend collaboration.

