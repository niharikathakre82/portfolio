# SkillFolio (Personal Portfolio Management System)
> **SkillFolio — Build Your Future, Showcase Your Skills.**

[![Java](https://img.shields.io/badge/Java-21-orange.svg)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.5-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![Spring Security](https://img.shields.io/badge/Spring%20Security-JWT-blue.svg)](https://spring.io/projects/spring-security)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-blue.svg)](https://www.mysql.com/)
[![Frontend](https://img.shields.io/badge/Frontend-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-yellow.svg)]()

---

## 1. Project Introduction
**SkillFolio** is a full-stack, multi-user web platform designed for students, freshers, and technology professionals to build, manage, customize, and share their professional portfolios.

Every registered user has an independent dashboard and complete control over their career data. Recruiters, clients, and visitors can access public portfolios through unique, personalized URLs (e.g. `http://localhost:8081/portfolio.html?user=kapil-chilhate`) without logging in.

---

## 2. Technology Stack

### Frontend
- **HTML5:** Semantic, accessible markup.
- **CSS3:** Modern design system with CSS custom properties (variables), Flexbox, CSS Grid, animations, and dark/light accents.
- **Vanilla JavaScript (ES6+):** Pure client-side code for DOM manipulation, JWT management, modal controllers, and asynchronous `fetch` requests. Zero bulky external JS frameworks.

### Backend
- **Java 21:** Modern LTS release.
- **Spring Boot 3.2.5:** Enterprise application framework.
- **Spring Web:** RESTful API architecture.
- **Spring Data JPA & Hibernate 6:** Object-relational mapping, parameterized queries, and referential integrity.
- **Spring Security 6 & JWT (JJWT 0.12.5):** Stateless authentication filter chain, token validation, and authorization.
- **BCrypt:** Secure adaptive password hashing.
- **Apache Maven:** Dependency management and build lifecycle.

### Database
- **MySQL 8.0 / MariaDB:** Relational database with InnoDB engine, unique constraints, foreign keys with cascade operations, and indexes.

---

## 3. Core Features

### A. Authentication & Security
- User registration with duplicate email and duplicate slug prevention.
- Secure login generating a signed 24-hour expiration JWT.
- Passwords hashed using BCrypt.
- Complete server-side data isolation: users can only view, update, or delete their own records.
- Protected API routes and client-side route guards.

### B. Dashboard Overview
- Welcome header with personalized user greeting.
- Dynamic profile completion calculation (0% to 100%).
- Quick metric counters: Total Skills, Projects, Education, and Achievements.
- 1-Click "Copy Portfolio Link" and preview button.
- Profile snapshot card and quick action shortcuts.

### C. Comprehensive Portfolio Management Modules
- **Profile Management:** Update full name, professional headline, biography, location, phone, social URLs (GitHub, LinkedIn), custom slug, and upload profile photo (Base64 / URL).
- **Education CRUD:** Add, edit, list, and delete academic degrees, institutions, fields of study, graduation years, and grades.
- **Skills CRUD:** Manage Technical and Professional skills with proficiency ratings (Beginner, Intermediate, Advanced, Expert) and category filtering.
- **Project CRUD:** Showcase software projects with titles, descriptions, technology tags, screenshots, live demo links, and GitHub repositories.
- **Achievement CRUD:** Highlight honors, awards, hackathon prizes, and certifications with dates and verification links.

### D. Public Portfolio Showcase
- Unique, personalized public URL by slug (e.g., `/portfolio.html?user={slug}`).
- Recruiter-ready, modern, dark-themed responsive layout.
- Accessible without login or authentication.
- Invalid slugs return a clean, user-friendly 404 page.
- 1-click URL sharing via system clipboard or native `navigator.share` dialog.

---

## 4. Project Folder Structure

```
Personal-Portfolio-Management-System/
├── backend/                                # Spring Boot Application
│   ├── pom.xml                             # Maven Dependencies & Build Config
│   └── src/
│       ├── main/
│       │   ├── java/com/portfolio/
│       │   │   ├── PortfolioApplication.java
│       │   │   ├── config/                 # Security, JWT, WebMvc & UserDetails
│       │   │   ├── controller/             # REST API Controllers (Auth, CRUD, Public)
│       │   │   ├── dto/                    # Request & Response Data Transfer Objects
│       │   │   ├── entity/                 # JPA Entities (User, Profile, Education, etc.)
│       │   │   ├── exception/              # Global REST Exception Handler
│       │   │   ├── repository/             # Spring Data JPA Repositories
│       │   │   └── service/                # Business Logic & Validation Services
│       │   └── resources/
│       │       ├── application.properties  # App & DB Configuration
│       │       └── static/                 # Embedded Frontend Static Assets
│       └── test/
├── frontend/                               # Pure HTML5 / CSS3 / Vanilla JS Frontend
│   ├── index.html                          # Landing / Homepage
│   ├── login.html                          # User Sign-In Page
│   ├── register.html                       # User Sign-Up Page
│   ├── dashboard.html                      # Candidate Dashboard
│   ├── profile.html                        # Profile Management
│   ├── education.html                      # Education CRUD Management
│   ├── skills.html                         # Skills CRUD Management
│   ├── projects.html                       # Projects CRUD Management
│   ├── achievements.html                   # Achievements CRUD Management
│   ├── portfolio.html                      # Public Portfolio Showcase
│   ├── assets/
│   │   └── skillfolio-logo.png             # Official SkillFolio Brand Logo
│   ├── css/
│   │   ├── style.css                       # Core UI Design System & Components
│   │   ├── auth.css                        # Authentication Card Layouts
│   │   ├── dashboard.css                   # Sidebar, Dashboard Cards & Tables
│   │   └── portfolio.css                   # Recruiter Showcase Styles
│   └── js/
│       ├── api.js                          # Central API Client & JWT Interceptor
│       ├── ui.js                           # Toasts, Modals, Confirm Dialogs & Sidebar
│       ├── auth.js                         # Login & Registration Handlers
│       ├── dashboard.js                    # Dashboard Loader & Share Manager
│       ├── profile.js                      # Profile Management Handler
│       ├── education.js                    # Education CRUD Logic
│       ├── skills.js                       # Skills CRUD Logic & Filtering
│       ├── projects.js                     # Projects CRUD Logic & Image Upload
│       ├── achievements.js                 # Achievements CRUD Logic
│       └── portfolio.js                    # Public Portfolio Renderer
├── database/
│   └── schema.sql                          # Complete MySQL DDL Script
├── docs/                                   # Complete MCA Academic Documentation
│   ├── 01_PROJECT_SYNOPSIS.md
│   ├── 02_SOFTWARE_REQUIREMENT_SPECIFICATION.md
│   ├── 03_SYSTEM_ARCHITECTURE.md
│   ├── 04_ER_DIAGRAM.md
│   ├── 05_DFD_LEVEL_0.md
│   ├── 06_DFD_LEVEL_1.md
│   ├── 07_USE_CASE_DIAGRAM.md
│   ├── 08_DATABASE_SCHEMA.md
│   ├── 09_API_DOCUMENTATION.md
│   ├── 10_TESTING_REPORT.md
│   ├── 11_INSTALLATION_AND_EXECUTION_GUIDE.md
│   └── 12_FINAL_PROJECT_REPORT.md
└── README.md                               # Master Project Documentation
```

---

## 5. Database Configuration

### 1. Create the Database & Tables
Execute the DDL script in `database/schema.sql` via MySQL Workbench or command line:
```sql
mysql -u root -p < database/schema.sql
```
This creates `portfolio_db` and all 6 relational tables with primary keys, foreign keys, and indexes:
- `users`
- `profiles`
- `education`
- `skills`
- `projects`
- `achievements`

---

## 6. Execution Instructions

### Step 1: Start MySQL
Ensure MySQL is running on port `3306` (e.g. via XAMPP Control Panel or MySQL Windows service).

### Step 2: Build & Start Backend
Navigate to the `backend/` directory:
```powershell
cd backend
mvn clean package -DskipTests
java -jar target/portfolio-management-system-1.0.0.jar
```
*(Or use `mvn spring-boot:run`)*.

The Spring Boot application starts on **port 8081**:
```
http://localhost:8081
```

### Step 3: Access the Application
Open your web browser and navigate to:
- **Home / Landing:** [http://localhost:8081/index.html](http://localhost:8081/index.html)
- **Register:** [http://localhost:8081/register.html](http://localhost:8081/register.html)
- **Login:** [http://localhost:8081/login.html](http://localhost:8081/login.html)
- **Dashboard:** [http://localhost:8081/dashboard.html](http://localhost:8081/dashboard.html)
- **Public Portfolio:** [http://localhost:8081/portfolio/your-slug](http://localhost:8081/portfolio/your-slug) (or `http://localhost:8081/portfolio.html?user=your-slug`)

---

## 7. Automated Testing Results
- **Functional Testing:** 100% Passed (Registration, Login, CRUD in all 4 modules).
- **Security & Tenancy Isolation:** 100% Passed (Tokens verified; cross-user data alteration blocked with HTTP 404/401).
- **Public URL Validation:** 100% Passed (Accessible unauthenticated; invalid slugs return 404).

Refer to [`docs/10_TESTING_REPORT.md`](file:///d:/Personal-Portfolio-Management-System/docs/10_TESTING_REPORT.md) for full details.

---

## 8. Author & Academic Credits
- **Project:** SkillFolio (Personal Portfolio Management System)
- **Candidate:** Kapil Chilhate
- **Program:** Master of Computer Applications (MCA Minor Project)
- **Year:** 2026
