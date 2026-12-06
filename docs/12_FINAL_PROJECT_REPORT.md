# FINAL PROJECT REPORT
## Personal Portfolio Management System

**Project Type:** MCA Minor Project  
**Candidate Name:** Kapil Chilhate  
**Program:** Master of Computer Applications  
**Academic Year:** 2026  

---

### ABSTRACT
The **Personal Portfolio Management System** (PortfolioHub) is a comprehensive, production-grade web platform developed to empower computer application students, job seekers, and technology professionals to design, manage, and share personalized digital portfolios. The system addresses the limitations of conventional static curriculum vitae by providing real-time data persistence, interactive project showcases with live demonstrations, categorized skill matrices, verifiable certification credentials, and unique shareable URLs.

Engineered using modern Java 21, Spring Boot, Spring Security, Hibernate ORM, and MySQL, the backend delivers high-performance RESTful APIs secured through JSON Web Tokens (JWT) and BCrypt encryption. The user interface is developed strictly using HTML5, CSS3, and modern Vanilla JavaScript, achieving rapid load times without heavy external libraries. Complete server-side tenancy isolation guarantees that each registered candidate maintains exclusive control over their academic and career records while allowing recruiters to view public portfolios without friction.

---

### CHAPTER 1: INTRODUCTION
#### 1.1 Background
In an increasingly competitive tech hiring environment, an interactive, web-accessible portfolio serves as concrete proof of an engineer's coding capabilities, problem-solving skills, and academic achievements. Standard static resumes frequently become outdated and fail to showcase working prototypes or live deployments.

#### 1.2 Problem Definition
Existing portfolio builders either:
1. Demand high subscription fees.
2. Require complex developer configuration (e.g. Git-based markdown static site generators).
3. Lack multi-user dynamic management, forcing users to edit code to update a grade or project link.
4. Fail to offer recruiters a clean, focused, ad-free showcase experience.

#### 1.3 Proposed System
The proposed system provides a centralized, multi-user web application where users register in under two minutes, gain access to an intuitive dashboard, and manage six distinct career pillars: Personal Profile, Education, Skills, Projects, Achievements, and Public Sharing.

---

### CHAPTER 2: SYSTEM ANALYSIS & FEASIBILITY STUDY
#### 2.1 Technical Feasibility
The chosen technology stack (Java 21, Spring Boot 3, Spring Security 6, Hibernate 6, MySQL 8, Vanilla JS) is industry-standard, open-source, mature, and widely supported in modern enterprise application development.

#### 2.2 Operational Feasibility
The interface is clean and intuitive. Any candidate capable of filling a standard online form can manage their entire portfolio without writing code.

#### 2.3 Economic Feasibility
The system utilizes 100% open-source software, eliminating licensing costs. It can be hosted on standard cloud infrastructure or on-premise application servers.

---

### CHAPTER 3: SYSTEM DESIGN & ARCHITECTURE
The system employs a 3-Tier Layered Architecture:
- **Presentation Tier:** HTML5 semantic layouts, responsive CSS grid/flexbox, Vanilla JS event listeners and fetch client.
- **Application Tier:** Spring Boot REST controllers, business service layer, and Spring Security with OncePerRequestFilter token verification.
- **Data Tier:** MySQL database with InnoDB tables, primary keys, foreign key constraints with cascade updates and deletes.

The database schema comprises six core relational tables:
1. `users` (Authentication & Security)
2. `profiles` (Bio, Links, Custom Slug)
3. `education` (Academic Records)
4. `skills` (Technical & Soft Skills)
5. `projects` (Showcase Applications & Repos)
6. `achievements` (Awards & Certifications)

---

### CHAPTER 4: IMPLEMENTATION DETAILS
#### 4.1 Backend Implementation Highlights
- **Stateless Authentication:** Implemented via JJWT with 256-bit HMAC-SHA keys and 24-hour expiration.
- **Data Isolation:** All service methods accept the authenticated `UserPrincipal.getId()`, guaranteeing that user queries filter by `userId`.
- **Dynamic Profile Scoring:** The `DashboardService` calculates profile completeness based on field completion weights and section counts.
- **Exception Handling:** A global `@RestControllerAdvice` translates internal exceptions into uniform `ApiResponse<T>` JSON objects with clear status codes.

#### 4.2 Frontend Implementation Highlights
- **Modular Component Design:** Common responsive navigation, topbar, modal dialogs, and toast notifications.
- **Zero Framework Bloat:** Ultra-fast page rendering and execution using standard web standards.
- **Slug Preview & Auto-generation:** Live kebab-case conversion of the candidate's name.

---

### CHAPTER 5: TESTING & VALIDATION
Comprehensive functional, security, UI, and integration tests were conducted:
- **24 Test Cases executed:** 100% Pass rate.
- **Security Validation:** Verified that missing or tampered tokens receive 401 Unauthorized, and unauthorized cross-user data access is strictly blocked.
- **Public URL Testing:** Verified public endpoints respond with sanitized candidate information without requiring tokens.

---

### CHAPTER 6: RESULTS & DISCUSSION
The project successfully delivers all requirements specified in the approved MCA Minor Project synopsis. Multiple users can independently register, log in, manage their credentials, and share their live portfolios. The user interface is fluid, recruiter-friendly, and fully responsive across mobile and desktop devices.

---

### CHAPTER 7: CONCLUSION & FUTURE SCOPE
#### 7.1 Conclusion
The **Personal Portfolio Management System** demonstrates a full-stack Java/Spring Boot and web development implementation. It adheres to best practices in RESTful architecture, relational database design, stateless security, and responsive UI engineering.

#### 7.2 Future Enhancements
- Integration of PDF resume export directly from the public portfolio page.
- Addition of custom CSS themes (e.g. Light, Dark, Minimalist, Terminal).
- Analytics tracking (e.g. recruiter page views and location metrics).
- Integration of direct recruiter messaging with email notifications.
