# 🎓 CollegeIQ — Higher Education Discovery, Comparison & Predictor Platform

> **Full Stack Developer Internship Evaluation MVP**  
> Built with **Next.js (App Router)**, **React**, **TypeScript**, **TailwindCSS**, **Prisma ORM**, and **PostgreSQL (Neon ready)**.

---

## 📌 1. Project Overview & Problem Statement

Choosing a college in India is often overwhelmed by scattered cutoffs across counseling portals (JoSAA, CSAB), opaque fee structures, unverified placement averages, and fragmented student feedback.

**CollegeIQ** is an engineering-first decision platform designed to bring clarity, transparency, and structure to higher education discovery. Aspirants can evaluate cutoffs, compare metrics side-by-side (up to 3 colleges), predict their admission chances categorized by safety margins, and maintain a private shortlist.

---

## ✨ 2. Key Features Implemented

### 🔍 Feature 1: Database-Driven College Discovery & Search (`/colleges`)
- **Real-Time Database Search**: Case-insensitive multi-field search against name, short name, city, state, and descriptions.
- **Dynamic Multi-Faceted Filters**:
  - Location / State (dynamic dropdown generated from database records)
  - Institute Classification (`IIT`, `NIT`, `IIIT`, `BITS`, `State University`, `Private`)
  - Minimum Rating Thresholds (3.5+, 4.0+, 4.5+)
  - Maximum Annual Tuition Fees Range Slider
- **Server-Side Sorting**: By Rating, Average Package, Highest Package, Tuition Fees (low-to-high / high-to-low), and NIRF Ranking.
- **Backend Pagination**: Strict database-level `skip` and `take` queries with complete pagination metadata (`total`, `page`, `limit`, `totalPages`).
- **Resilience & UX**: Loading skeletons, dynamic empty states with one-click reset, active filter pills, and bookmarkable URL parameters.

### 🏛️ Feature 2: College Detail Engine (`/colleges/[slug]`)
- **Dynamic Route**: Resolves colleges by unique URL slug (e.g. `/colleges/iit-indore`) or database CUID ID.
- **Structured Sections**:
  - **Header**: Official name, NIRF rank badge, institute type, establishment year, location, and official website.
  - **Key Highlights Strip**: Tuition fees, average CTC, highest CTC, and placement success rate.
  - **Academic Programs Table**: Offered courses, degree level, duration, fees, and seat intake.
  - **Historical Cutoff Matrix**: Past closing ranks categorized by exam (`JEE Advanced`, `JEE Main`, `BITSAT`), quota, and category (`General`, `OBC`, `EWS`, `SC`, `ST`).
  - **Student Reviews**: Verified peer feedback with star ratings, category tags, and submission form.
  - **Infrastructure & Top Recruiters**: Verified tags of visiting tech/consulting firms and campus amenities.

### ⚖️ Feature 3: Side-by-Side College Comparison (`/compare`)
- **Multi-College Comparison Matrix**: Compare **2 to 3 colleges** concurrently.
- **Enforced Constraints**: Hard limit of maximum 3 colleges with instant toast warnings on 4th addition attempt; prevents duplicate additions.
- **Persistent State**: Synced via React Context and `localStorage` with floating bottom dock indicator (`CompareBar`) across page navigation.
- **Comparative Highlighting**: Automatically highlights the lowest tuition fees, highest average package, and best NIRF rank across selected institutes.
- **Direct Autocomplete Add**: Search and add a 2nd or 3rd college directly within the comparison view.

### 🎯 Feature 4: Entrance Cutoff Predictor Engine (`/predictor`)
- **Custom Matching Algorithm**: Match user's exam rank (`JEE Main`, `JEE Advanced`, `BITSAT`, `MHT CET`), reservation category, and optional home-state against database cutoffs.
- **Probability Categorization**:
  - 🟢 **High Chance (>85% Safety)**: User rank is comfortably within historical closing rank.
  - 🟡 **Moderate Chance (Borderline)**: User rank sits near past cutoff boundary.
  - 🔴 **Low Chance (Aspirational)**: Reach options or spot-round opportunities.
- **Match Score & Transparent Rationale**: Displays exact match percentage, historical closing rank comparison, and algorithmic reasoning.
- **Ethical Disclaimer**: Clear transparent notice clarifying that predictions are sample benchmark estimates and official allotments depend on JoSAA/CSAB.

### 🔐 Feature 5: Authentication & Shortlisted Colleges (`/saved`, `/login`, `/signup`)
- **Secure Password Hashing**: Passwords hashed with `bcryptjs` (salt rounds: 10). Never stored in plaintext.
- **Stateless Session Management**: Signed JWTs via `jose` stored in secure, `HTTP-only`, `SameSite=Lax` cookies.
- **Protected User Data**: User isolation ensures users only see and manage their own shortlisted institutions.
- **Optimistic UI Synchronization**: Heart/Bookmark toggle updates instantly on the frontend with rollback on error.

---

## 🛠️ 3. Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 14 (App Router)](https://nextjs.org/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Frontend UI** | [React 18](https://react.dev/), [TailwindCSS 3](https://tailwindcss.com/) |
| **Icons & Design** | [Lucide React](https://lucide.dev/) (Restrained Navy/Slate SaaS Theme) |
| **Database** | [PostgreSQL](https://www.postgresql.org/) (Compatible with [Neon](https://neon.tech/)) |
| **ORM** | [Prisma ORM 5](https://www.prisma.io/) |
| **Validation** | [Zod](https://zod.dev/) |
| **Authentication** | [Jose (JWT)](https://github.com/panva/jose), [Bcrypt.js](https://github.com/dcodeIO/bcrypt.js) |
| **Deployment** | Vercel (Frontend & Edge/Serverless APIs) + Neon (PostgreSQL) |

---

## 🏗️ 4. Architecture & Project Structure

```
├── app/
│   ├── layout.tsx                     # Global Root Layout (Inter Font, Auth & Compare Providers)
│   ├── page.tsx                       # Homepage (Hero search, Quick Discovery, Featured Cards)
│   ├── globals.css                    # Tailwind tokens & custom scrollbar
│   ├── colleges/
│   │   ├── page.tsx                   # Discovery & Listing (Filters, Search, Sort, Pagination)
│   │   └── [slug]/
│   │       └── page.tsx               # Dedicated College Detail View
│   ├── compare/
│   │   └── page.tsx                   # Side-by-Side Comparison Matrix
│   ├── predictor/
│   │   └── page.tsx                   # Admission Probability Engine
│   ├── saved/
│   │   └── page.tsx                   # User Shortlist (Protected)
│   ├── login/
│   │   └── page.tsx                   # Authentication Sign In
│   ├── signup/
│   │   └── page.tsx                   # Authentication Sign Up
│   └── api/
│       ├── auth/                      # Login, Signup, Logout, Me Handlers
│       ├── colleges/                  # College Search, Detail, Compare, Reviews APIs
│       ├── predict/                   # Predictor Calculation Endpoint
│       └── saved-colleges/            # Shortlist CRUD APIs
│
├── components/
│   ├── ui/                            # Navbar, Footer, RatingBadge, Pagination, Skeletons, Error/Empty States
│   ├── college/                       # CollegeCard, FilterPanel, SortDropdown, SaveButton, ReviewSection
│   ├── compare/                       # CompareBar, CompareTable, CompareContext
│   ├── predictor/                     # PredictorForm, PredictorResult
│   └── auth/                          # AuthContext, LoginForm, SignupForm
│
├── lib/
│   ├── prisma.ts                      # Global PrismaClient Singleton
│   ├── auth.ts                        # Password hashing, JWT signing, Cookie management
│   ├── validation.ts                  # Zod input validation schemas
│   └── utils.ts                       # Currency (₹ Lakhs), formatting, rating color helpers
│
├── services/
│   ├── college.service.ts             # College search, pagination, comparison queries
│   ├── predictor.service.ts           # Cutoff algorithm and chance classification
│   ├── auth.service.ts                # User registration, authentication, profile lookup
│   └── saved.service.ts               # Shortlist persistence & checks
│
├── prisma/
│   ├── schema.prisma                  # PostgreSQL Relational Schema & Indexes
│   ├── seed.ts                        # TypeScript Seed Script
│   └── seed.js                        # Zero-Transpile Node Seed Script (30+ Colleges)
│
└── types/
    └── index.ts                       # Comprehensive TypeScript Type Definitions
```

---

## 🗄️ 5. Database Schema & Data Modeling

```mermaid
erDiagram
    USER ||--o{ REVIEW : "writes"
    USER ||--o{ SAVED_COLLEGE : "shortlists"
    COLLEGE ||--o{ COURSE : "offers"
    COLLEGE ||--o{ REVIEW : "receives"
    COLLEGE ||--o{ SAVED_COLLEGE : "saved_in"
    COLLEGE ||--o{ CUTOFF : "has"

    USER {
        string id PK
        string name
        string email UK
        string passwordHash
        string role
        datetime createdAt
    }

    COLLEGE {
        string id PK
        string name
        string slug UK
        string shortName
        string city
        string state
        string type
        int nirfRank
        int fees
        float rating
        int reviewCount
        float averagePackage
        float highestPackage
        string topRecruiters
        string image
    }

    COURSE {
        string id PK
        string collegeId FK
        string name
        string degree
        string duration
        int fees
        int seats
    }

    CUTOFF {
        string id PK
        string collegeId FK
        string exam
        string courseName
        string category
        string quota
        int year
        int closingRank
    }

    REVIEW {
        string id PK
        string collegeId FK
        string userId FK
        float rating
        string title
        string comment
        string category
        datetime createdAt
    }

    SAVED_COLLEGE {
        string id PK
        string userId FK
        string collegeId FK
        datetime createdAt
    }
```

### Database Performance Optimizations:
- **Composite Indexes**:
  - `Cutoff`: `@@index([exam, category, closingRank])` for fast predictor queries.
  - `SavedCollege`: `@@unique([userId, collegeId])` to prevent duplicate saves at DB level.
- **Search Indexes**: `College` has indexes on `state`, `type`, `rating`, `fees`, and `averagePackage`.

---

## 📡 6. API Documentation

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/colleges` | Search, filter, sort & paginate colleges | No |
| `GET` | `/api/colleges/:slug` | Retrieve single college details with courses & cutoffs | No |
| `GET` | `/api/colleges/compare?ids=...` | Fetch 2-3 colleges for side-by-side matrix | No |
| `POST` | `/api/colleges/:id/reviews` | Submit a verified student review | **Yes** |
| `POST` | `/api/predict` | Calculate admission probability by rank & exam | No |
| `POST` | `/api/auth/signup` | Register new user account & set session cookie | No |
| `POST` | `/api/auth/login` | Verify credentials & issue session cookie | No |
| `POST` | `/api/auth/logout` | Clear authentication cookie | No |
| `GET` | `/api/auth/me` | Fetch currently logged-in user profile & saved IDs | No |
| `GET` | `/api/saved-colleges` | Get list of user's saved colleges | **Yes** |
| `POST` | `/api/saved-colleges` | Save college to shortlist | **Yes** |
| `DELETE` | `/api/saved-colleges/:id` | Remove college from shortlist | **Yes** |

### Sample Pagination Response:
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 35,
    "totalPages": 4
  },
  "filters": {
    "availableStates": ["Delhi", "Karnataka", "Madhya Pradesh", "Maharashtra", "Tamil Nadu"],
    "availableTypes": ["BITS", "IIIT", "IIT", "NIT", "Private", "State University"],
    "maxFees": 540000
  }
}
```

---

## 🚀 7. Local Setup & Installation

### Prerequisites
- Node.js `v18+` or `v20+` (Tested on Node `v23.5.0`)
- PostgreSQL instance (Local PostgreSQL or free [Neon](https://neon.tech) database)

### Step-by-Step Instructions

1. **Clone the Repository**:
   ```bash
   git clone <repo-url>
   cd THE-AI_SIGNAL
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Provide your PostgreSQL connection string:
   ```env
   DATABASE_URL="postgresql://username:password@ep-sample.us-east-2.aws.neon.tech/neondb?sslmode=require"
   AUTH_SECRET="your_secure_32_character_jwt_secret_key_here"
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

4. **Push Prisma Schema & Seed Database**:
   ```bash
   npm run prisma:generate
   npm run prisma:push
   npm run prisma:seed
   ```
   > 💡 **Demo Credentials automatically created**:
   > - Email: `aarav@example.com`
   > - Password: `password123`

5. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

6. **Production Build Verification**:
   ```bash
   npm run build
   npm start
   ```

---

## 🚢 8. Deployment Guide (Vercel + Neon)

### Deploy Database on Neon
1. Create a free PostgreSQL database at [neon.tech](https://neon.tech).
2. Copy the pooled connection string (`postgresql://...`).

### Deploy Application on Vercel
1. Import the repository into [Vercel](https://vercel.com).
2. Set Environment Variables in Project Settings:
   - `DATABASE_URL`: Your Neon connection string.
   - `AUTH_SECRET`: A 32+ character random secret string.
3. Set Build Command:
   `npm run build` (which automatically executes `prisma generate && next build`).
4. Trigger Deploy.
5. In your local terminal, run `npm run prisma:seed` with the remote `DATABASE_URL` to seed your production database.

---

## 🛡️ 9. Security & Error Handling Considerations

- **Password Protection**: Salting and hashing with `bcryptjs` (salt rounds: 10). Password hashes are stripped before returning user data.
- **Stateless Session Security**: JWT tokens signed with `HS256` secret and stored in `HttpOnly`, `SameSite=Lax`, `Secure` cookies preventing XSS access.
- **Strict Input Validation**: Zod parses all API payloads, query strings, and form submissions on the backend before database interaction.
- **User Resource Isolation**: Route handlers authenticate session user before granting access or modification rights to saved colleges.
- **Graceful Error Responses**: Standard HTTP status codes (`400 Bad Request`, `401 Unauthorized`, `404 Not Found`, `409 Conflict`, `500 Server Error`).

---

## ⚖️ 10. Engineering Tradeoffs & Design Decisions

1. **Prisma ORM over Raw SQL**: Prisma provides type-safe query builders and automatic schema migrations. For our relational models (`College -> Courses / Reviews / Cutoffs`), Prisma's `include` syntax simplified parallel aggregated fetching.
2. **Next.js App Router & Server Components**: Homepage and detail pages leverage React Server Components for fast initial data delivery and SEO. Listing, comparison, and predictor utilize client components with `<Suspense>` boundaries for reactive state.
3. **Restrained Human SaaS UI over Flashy AI Effects**: Deliberately avoided purple glowing gradients, 3D animations, and neon glassmorphism in favor of a clean, structured Navy/Slate design system inspired by real education platforms.
4. **Transparent Predictor Engine**: Instead of opaque ML "black boxes", CollegeIQ uses a deterministic, explainable comparison against multi-year closing ranks, clearly communicating safety margins to students.

---

## ⚠️ 11. Data Disclaimer & Reference Resources

- **Data Disclaimer**: CollegeIQ is an independent demo application created for technical evaluation. Fee structures, placement metrics, and cutoffs are compiled sample/benchmark data. Official allotments are governed by JoSAA/CSAB and respective university academic councils.
- **Reference Websites**:
  - [Careers360](https://www.careers360.com/)
  - [CollegeDunia](https://collegedunia.com/)
