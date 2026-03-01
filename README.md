# MindCup: Affordable Mental Wellness Platform for Gen Z

**MindCup** is a wellness platform connecting Gen Z users with student and junior psychologists in comfortable settings—cafes with private spaces. Designed to provide affordable mental health consultation access, free from traditional clinical stigma, and focused on early support for everyday challenges like stress, burnout, and interpersonal relationships.

---

## Background

Generation Z faces complex mental health challenges. According to various studies, Gen Z reports the highest levels of anxiety and depression among all generations. However, access to professional mental health services remains a major barrier—primarily due to expensive consultation fees, lack of culturally safe therapist availability, and stigma surrounding mental health itself.

On the other hand, there's a population of student psychologists and junior practitioners who have the knowledge and high motivation to help, but they need opportunities to gain real client experience. They're hindered by traditional office overhead costs and lack of easy access pathways to potential clients. This gap creates an opportunity: connecting both groups through an innovative, affordable, and community-centered model.

---

## Motivation & Problem Statement

Initial research reveals several important observations about Gen Z and mental health:

**1. Cost as Primary Barrier**

Professional psychology consultations in Indonesia range from $50-100 per session, while average Gen Z purchasing power is limited. They prefer sharing problems with friends or seeking free online resources rather than paying for formal consultations. MindCup addresses this with flexible price tiers, starting from $22 for sessions with student psychologists up to $100 for expert tier.

**2. Traditional Clinical Stigma**

Psychologist offices or hospitals are often viewed as "places for crazy people," especially by young urban groups. In contrast, cafes are seen as safer, destigmatized social spaces. By placing consultation sessions in cafes, MindCup eliminates the initial psychological barrier—users feel they're "hanging out at a cafe" rather than "going to treatment."

**3. Junior Practitioners' Need for Experience**

Student and junior psychologists are highly motivated to help but need real clients to build their professional experience. They're often trapped in role-playing or academic practice only, without real client exposure. MindCup provides them direct pathways to gain real clients, build confidence, and develop their professional credentials.

**4. Technology Readiness**

Gen Z grew up with apps and digital platforms. They're comfortable with online booking, digital payments, and technology-mediated interactions. This makes them ideal for intuitive, mobile-friendly platform-based solutions.

Based on these observations, MindCup is designed with three main pillars: **affordability** (accessible pricing ranging $22-100), **accessibility** (in social spaces, not clinical ones), and **community building** (connecting two groups that need each other).

---

## Data & Target Market Insights

MindCup targets three main segments in the Gen Z mental health ecosystem:

**Gen Z Users (Ages 18-28)**

They seek support for stress, burnout, relationship issues, and quarter-life crises. Their characteristics are tech-savvy, budget-conscious, and seeking "normalized" experiences around mental health. They don't always need full clinical therapy but want a place to talk with trained individuals. These are early adopters who'll be more open to peer-based wellness models than traditional ones.

**Student & Junior Psychologists**

Want to build safe client experience and gain early industry exposure. They're willing to work at lower rates to develop their professional track record and confidence. This segment is highly interested in platforms that: connect them with real clients, provide structure for ethical consultations, and help them build their credentials without large overhead.

**Cafe Partners**

Venues offering private or semi-private spaces for consultations. This model creates network effects—cafes gain traffic from platform bookings, users get comfortable locations, and psychologists gain legitimacy from relaxed settings.

MindCup's positioning is clear: it's **not** a replacement for clinical therapy. For severe psychiatric cases, crises, or medication management, users are explicitly referred to fully licensed professionals. MindCup focuses on **wellness conversations**—practical support for everyday life challenges.

---

## Core Platform Features

**For End Users**

Users can select consultation topics (stress, burnout, relationship, quarter-life crisis), view a list of psychologists with their experience tiers and specializations, choose cafe locations matching their privacy and quietness preferences, complete payment, and receive coffee voucher codes for their sessions. This booking process is designed to be simple, transparent, and give users full control without hidden information or additional fees.

**For Psychologists**

Practitioners can register with their experience tier (Student/Junior/Senior/Expert), list their specializations, and start receiving bookings from users. New psychologist accounts require verification first to maintain platform security and quality. They can view incoming bookings, manage availability, and build their reputation through user interactions.

**Infrastructure & Security**

Backend uses Node.js with Express for scalable REST API. JWT-based authentication (7-day expiration) ensures secure sessions without server-side session storage. Passwords are hashed with bcryptjs using 10 salt rounds, making brute-force attacks impractical. Session notes are encrypted with AES-256-GCM before database storage—the same encryption technique used by international security standards. Frontend built with React + Vite for optimal performance and fast build times. Navigation supported by top navbar with state-based routing for SPA flexibility.

---

## Tech Stack & Tools

**Backend Stack**

Node.js runtime with Express.js framework for REST API. Sequelize ORM for database query abstraction and migrations. bcryptjs for password hashing with 10 salt rounds. jsonwebtoken for JWT-based authentication. Built-in Node.js crypto module for AES-256-GCM encryption. dotenv for secure environment variable management. PostgreSQL 18.3 relational database with proper ENUM types and constraints.

**Frontend Stack**

React 18.2 for component-based UI architecture. Vite 7.3 as modern build tool with fast dev server. Vanilla CSS with CSS custom properties (variables) for consistent and maintainable theming. Context API for state management, avoiding prop drilling. Fetch API for HTTP communication with backend.

**Database & Security Architecture**

PostgreSQL for relational data (users, bookings). ENUM types for roles (user/psychologist) and booking status (pending/confirmed/completed/cancelled). Unique constraints on email addresses and voucher codes. Encrypted JSON column for session notes—this allows data flexibility while maintaining security. Foreign key relationships for referential integrity.

**Development & DevOps**

Git + GitHub for version control and collaboration. npm for package management. GitHub Actions (ready for CI/CD). GitHub Pages for frontend hosting. DigitalOcean or Railway.app for backend + database deployment.

---

## Local Installation & Setup Guide

**System Prerequisites**

Node.js version 18 or newer, npm package manager, PostgreSQL 12+, and git for version control. All these tools are freely available for all operating systems.

**Step 1: Clone Repository**

Start by downloading the project from GitHub and navigate to the root directory:

```bash
git clone https://github.com/your-username/mindcup.git
cd mindcup
```

**Step 2: Backend Setup**

Enter the backend folder and install all dependencies:

```bash
cd mindcup-backend
npm install
```

Create a `.env` file in the backend root folder with this configuration:

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your-super-secret-key-here-min-32-chars-very-important
JWT_EXPIRES_IN=7d
DB_HOST=localhost
DB_PORT=5432
DB_NAME=mindcup_db
DB_USER=hafizhar
DB_PASSWORD=mindcup_password
ENCRYPTION_KEY=your-32-character-encryption-key-1234567890!@
CORS_ORIGIN=http://localhost:5173,http://localhost:3000
```

Ensure PostgreSQL server is running. Create database and role by connecting as postgres user:

```bash
sudo -u postgres psql
CREATE ROLE hafizhar WITH LOGIN PASSWORD 'mindcup_password' CREATEDB;
CREATE DATABASE mindcup_db OWNER hafizhar;
\q
```

Run migration to create table schema:

```bash
npm run migrate
```

Optional: seed database with demo data:

```bash
npm run seed
```

Start backend development server:

```bash
npm run dev
```

Backend now runs at `http://localhost:5000`. Check health endpoint by accessing `http://localhost:5000/`.

**Step 3: Frontend Setup**

In a separate terminal, navigate to the frontend folder and install dependencies:

```bash
cd ../mindcup-frontend
npm install
```

Run Vite development server:

```bash
npm run dev
```

Frontend will be available at `http://localhost:5173` with automatic hot reload for development.

**Step 4: Testing the Application**

Open browser to `http://localhost:5173` and use demo credentials to login:

- Regular User: `user@mindcup.com` | Password: `password123`
- Psychologist: `psychologist@mindcup.com` | Password: `password123`

You can perform complete end-to-end booking: select topic → select psychologist → select cafe → checkout. View the generated coffee voucher code and encrypted session notes in the database.

---

## Database Schema & Security Architecture

**Users Table**

Stores user information with fields: id (auto-increment), email (unique + validated), password (bcrypt hashed), name, role enum (user/psychologist), specialization (nullable), tier enum (Student/Junior/Senior/Expert), bio (text), verified boolean, and timestamps. Email is guaranteed unique to prevent duplicate registrations. Passwords are hashed before storage, never stored in plaintext.

**Bookings Table**

Records each consultation transaction with fields: id, userId, userEmail, psychologistId, psychologist name, cafeId, cafe name, userName, price fields (consultationPrice, lattePrice, totalPrice), coffeeVoucherCode (unique), encryptedNotes (JSON format), status enum, bookingDate, and timestamps. Unique voucher codes ensure each booking has an unpredictable identifier.

**Encryption Implementation**

Session notes stored in the `encryptedNotes` field use AES-256-GCM (Advanced Encryption Standard with Galois/Counter Mode). Each encryption operation generates three components: encrypted text in hex format, a 16-byte random initialization vector (IV), and an authentication tag to ensure data integrity. During decryption, all three components are required—this prevents tampering, replay attacks, and data corruption. This algorithm has security standards recognized by NIST and is used in many production-critical systems.

**Password Security Layer**

All passwords are hashed with bcryptjs using 10 salt rounds. This means each password hashing requires high computational cost (from milliseconds to seconds), making brute-force attacks and offline dictionary attacks computationally impractical. Even if the database is compromised, password hashes cannot be reversed to plaintext.

**JWT Authentication Flow**

User logs in with email and password → system verifies password, generates JWT token with user ID + email + role, returns token with 7-day expiration. Each request to protected endpoints must include token in Authorization header format `Bearer <token>`. Auth middleware verifies token signature and expiration. If valid, extracts user info and attaches to request object. If invalid/expired, rejects with 401 Unauthorized or 403 Forbidden. JWT-based tokens enable stateless authentication—server doesn't need to store session tables.

---

## Migration & Seeding Workflow

**Database Migration Process**

The `npm run migrate` script executes `scripts/migrate.js` which: loads environment variables from `.env`, establishes Sequelize connection to PostgreSQL, creates ENUM types (enum_users_role, enum_users_tier, enum_bookings_status), creates users table with constraints and indexes, creates bookings table with JSON column for encrypted notes, verifies connection and reports success. Migration is safe to run multiple times—uses `CREATE TABLE IF NOT EXISTS` and exception handling for duplicate ENUM types.

**Demo Data Seeding**

The `npm run seed` script creates two dummy user objects: a regular user (user@mindcup.com) and a psychologist (psychologist@mindcup.com), both with password "password123" (hashed via bcryptjs). Use these credentials for testing the application in local environment and understanding the complete flow without needing to create new users every development iteration.

---

## Deployment & Hosting Strategy (2-3 Year Viability)

**Current Status:** MindCup is in local development. Production deployment is deferred until financial stability.

For future deployment guidance, see [DEPLOYMENT.md](DEPLOYMENT.md) for front-to-end instructions. This document contains cost analysis, security checklist, and step-by-step setup.

**Summary:** Frontend via GitHub Pages (free forever), Backend via DigitalOcean/Railway using GitHub Student Pack credits ($100-200/year, covers 2-3 years).

---

## Security & Best Practices

MindCup implements production-level security measures even in development:

**Secrets Management:** All sensitive values (JWT_SECRET, ENCRYPTION_KEY, DB credentials) are stored in `.env` files marked in `.gitignore`. Never commit secrets to git.

**Password Security:** Passwords hashed with bcryptjs (10 salt rounds) preventing offline attacks.

**Data Encryption:** Session notes encrypted with AES-256-GCM before storage—same algorithm used by banking systems.

**Authentication:** JWT-based stateless auth with 7-day expiration, preventing session fixation attacks.

**API Security:** CORS whitelist configured for only trusted origins.

For detailed security documentation, see [SECURITY.md](SECURITY.md). For future deployment security checklist, see [DEPLOYMENT.md](DEPLOYMENT.md).

---

## Future Roadmap

**Phase 2: Enhanced Booking**

1. Payment gateway integration with Midtrans or Stripe for robust transactions and automatic settlement
2. Calendar & scheduling system for psychologists to set availability slots
3. Email/SMS reminders for upcoming sessions
4. Cancellation policy with refund logic

**Phase 3: Communication & Review**

5. In-app messaging between users and psychologists before/after sessions
6. Review & rating system with comment fields
7. Reputation scoring for psychologists based on average ratings and completion rates
8. Public psychologist profiles with career history and specializations

**Phase 4: Expansion & Monetization**

9. Video consultation option via WebRTC or Zoom integration
10. Analytics dashboard for psychologists (earnings, booking trends, feedback)
11. Admin dashboard for monitoring platform health and user disputes
12. Commission model for sustainability: platform charges 15-20% per booking

**Phase 5: Mobile & Offline**

13. React Native mobile app for iOS & Android
14. Offline-first sync for booking confirmations
15. Push notifications for booking reminders and messages

---

## Conclusion

MindCup is a practical demonstration of how technology can address social gaps—connecting Gen Z seeking affordable mental health support with young practitioners who need real client experience. With a focus on affordability, destigmatization, and community building, MindCup proves that wellness platforms don't have to be expensive or intimidating.

This platform is an MVP (Minimum Viable Product) that can evolve with feedback from users and psychologists. The scalable backend architecture (Sequelize ORM, PostgreSQL relational schema, stateless JWT auth) facilitates adding new features without major refactoring. The modular frontend (React components, Context API, Vite build optimization) supports rapid UI/UX iteration and long-term maintainability.

For young developers looking to build their professional skills, MindCup offers opportunities to demonstrate full-stack capabilities: database design with proper normalization and security, authentication & authorization layers, responsive frontend architecture, sustainable deployment strategy with cloud credits, and understanding of problem-solving in real-world business contexts.

Every technical decision in MindCup is driven by genuine business needs and production-ready best practices: AES-256-GCM encryption not because of hype but because of high user data sensitivity, bcryptjs hashing not as overkill but as industry standard, PostgreSQL not as random choice but because of ACID compliance and relational integrity important for financial transactions.

---

## License

This project is licensed under the MIT License - see below for how to add the license file.

### Adding MIT License

To add MIT License to this repository:

1. **Create LICENSE file** in the root directory:

```bash
touch LICENSE
```

2. **Add MIT License text** to the LICENSE file:

```text
MIT License

Copyright (c) 2026 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

3. **Commit the LICENSE file**:

```bash
git add LICENSE
git commit -m "Add MIT License"
```

**Why MIT License?**
- Most permissive open-source license
- Allows commercial and private use
- Simple and business-friendly
- Widely recognized in the developer community

---

## Links & Resources

- **GitHub Repository:** https://github.com/your-username/mindcup
- **Local Development:** Frontend `http://localhost:5173` | Backend `http://localhost:5000`
- **Documentation:** [DEPLOYMENT.md](DEPLOYMENT.md) | [SECURITY.md](SECURITY.md)
- **License:** MIT License
- **Last Updated:** March 2026

---

**Note:** MindCup is currently in development mode. To run locally, follow the installation steps above. Production deployment requires proper security configuration and environment variables setup.
