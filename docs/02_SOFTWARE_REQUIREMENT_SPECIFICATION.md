# SOFTWARE REQUIREMENT SPECIFICATION (SRS)
## Personal Portfolio Management System

**Document Version:** 1.0  
**Project:** MCA Minor Project  

---

### 1. Introduction
#### 1.1 Purpose
This Software Requirement Specification (SRS) document details the functional, non-functional, interface, and security requirements for the **Personal Portfolio Management System**. It serves as the primary technical specification for developers, testers, and academic evaluators.

#### 1.2 Scope of the System
The system is a multi-user portfolio builder and recruitment-ready showcase platform. It enables registered candidates to manage their resumes in real-time, generate unique portfolio slugs, and share live portfolios with prospective employers and clients.

#### 1.3 Definitions and Acronyms
- **JWT:** JSON Web Token (RFC 7519)
- **BCrypt:** Adaptive cryptographic hash function based on the Blowfish cipher
- **CRUD:** Create, Read, Update, Delete
- **JPA:** Java Persistence API
- **REST:** Representational State Transfer
- **Slug:** A human-readable URL identifier (e.g. `kapil-chilhate`)

---

### 2. Overall Description
#### 2.1 Product Perspective
The application operates as an independent client-server system. The backend runs as a Spring Boot application connecting to a MySQL relational database. The frontend is served as responsive static assets (HTML5/CSS3/Vanilla JS) that communicate with the backend solely via RESTful JSON endpoints.

#### 2.2 User Classes and Characteristics
1. **Registered User (Candidate/Student/Professional):**
   - Can register an account and log in.
   - Manages personal profile, avatar, contact links.
   - Manages education qualifications, skills, projects, and achievements.
   - Can view personalized dashboard statistics and completion metrics.
   - Can share their unique public portfolio URL.
2. **Public Visitor / Recruiter:**
   - Can access candidate portfolios via unique public URLs without logging in.
   - Can view candidates' projects, live demos, code repositories, education, skills, and credentials.
   - Can initiate contact through public contact details or LinkedIn.

---

### 3. Functional Requirements
#### Module 1: Authentication & Authorization (AUTH)
- **AUTH-1:** User registration with full name, email, password, and custom portfolio slug.
- **AUTH-2:** System must reject duplicate emails with HTTP 400 Bad Request.
- **AUTH-3:** System must auto-generate or guarantee uniqueness of portfolio slugs.
- **AUTH-4:** Passwords must be hashed using BCrypt before storing in MySQL.
- **AUTH-5:** User login with email and password returning a signed 24-hour expiration JWT.
- **AUTH-6:** Logout mechanism clearing client-side tokens and redirecting to the login screen.
- **AUTH-7:** Protected API routes verifying JWT signature and expiration.

#### Module 2: Dashboard (DASH)
- **DASH-1:** Personalized welcome message.
- **DASH-2:** Dynamic profile completion percentage calculator (0% to 100%).
- **DASH-3:** Total metrics count for skills, projects, education records, and achievements.
- **DASH-4:** 1-click clipboard copy of the public portfolio link.
- **DASH-5:** Quick navigation action shortcuts to individual modules.

#### Module 3: Profile Management (PROF)
- **PROF-1:** Read current user profile.
- **PROF-2:** Update full name, professional headline, biography, location, phone, and social links.
- **PROF-3:** Upload and preview profile picture (Base64 data or image URL).
- **PROF-4:** Custom portfolio slug modification with conflict validation against existing slugs.

#### Module 4: Education Management (EDU)
- **EDU-1:** Add education record (institution, degree, field of study, start year, end year, grade).
- **EDU-2:** View all education records sorted by start year in descending order.
- **EDU-3:** Edit existing education record.
- **EDU-4:** Delete education record with confirmation modal.

#### Module 5: Skills Management (SKILL)
- **SKILL-1:** Add skill specifying name, category (Technical / Professional), and proficiency (Beginner, Intermediate, Advanced, Expert).
- **SKILL-2:** Filter skills by category.
- **SKILL-3:** Edit skill attributes.
- **SKILL-4:** Delete skill with confirmation modal.

#### Module 6: Project Management (PROJ)
- **PROJ-1:** Add project (title, description, comma-separated technologies, screenshot, demo link, github link).
- **PROJ-2:** View project card grid with active links.
- **PROJ-3:** Edit project details.
- **PROJ-4:** Delete project with confirmation modal.

#### Module 7: Achievement Management (ACH)
- **ACH-1:** Add achievement/certification (title, organization, date, description, certificate URL).
- **ACH-2:** View chronological achievements list.
- **ACH-3:** Edit achievement record.
- **ACH-4:** Delete achievement record with confirmation modal.

#### Module 8: Public Portfolio Showcase (PUB)
- **PUB-1:** Render full candidate portfolio without authentication using `GET /api/public/portfolio/{slug}`.
- **PUB-2:** Return HTTP 404 Not Found if slug does not exist.
- **PUB-3:** Do not expose sensitive internal user IDs or password hashes.

---

### 4. Non-Functional Requirements
- **Performance:** REST endpoints must respond in < 150ms under normal load.
- **Security:** Strict data isolation; SQL queries must be parameterized via Spring Data JPA; password hashing with BCrypt.
- **Availability:** Stateless session architecture allows seamless server restarts without invalidating active JWTs.
- **Usability:** Responsive layout supporting viewports from 320px mobile screens to 4K ultra-wide monitors.
- **Compatibility:** Google Chrome, Mozilla Firefox, Microsoft Edge, Safari.
