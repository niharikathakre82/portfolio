# PROJECT SYNOPSIS
## Personal Portfolio Management System

**Program:** Master of Computer Applications (MCA)  
**Project Category:** MCA Minor Project  
**Project Title:** Personal Portfolio Management System (PortfolioHub)  
**Academic Year:** 2026  

---

### 1. Introduction
In today’s digital era, having a professional online presence is indispensable for computer applications students, fresh graduates, software engineers, and freelance consultants. Resumes in traditional static formats (PDF, DOCX) fail to offer real-time updates, interactive project demonstrations, verifiable certificates, or dynamic public shareability.

The **Personal Portfolio Management System** is a production-quality, multi-user web application engineered to enable students and professionals to register, build, customize, and share their professional portfolios. Each registered user receives an isolated dashboard to manage their personal profile, educational qualifications, technical and professional skills, software projects with live demos and repository links, and academic or industry honors and certifications.

Recruiters, hiring managers, and visitors can access any user's public portfolio via a unique, personalized slug without logging into the platform.

---

### 2. Objectives
1. **Multi-User Architecture:** Provide secure user registration, authentication, and individual portfolio administration.
2. **Data Isolation:** Strictly segregate user records on the server side so that no user can access, modify, or delete another user's data.
3. **Comprehensive Portfolio Modules:** Support end-to-end CRUD (Create, Read, Update, Delete) management for:
   - Personal information & profile picture.
   - Educational qualifications.
   - Categorized skills (Technical & Professional) with proficiency ratings.
   - Projects with tech stacks, screenshots, live demo URLs, and GitHub links.
   - Achievements, certifications, and verifiable credential links.
4. **Public Shareability:** Generate unique, SEO-friendly portfolio URLs (e.g., `/portfolio.html?user=kapil-chilhate`) with one-click copy and native share capability.
5. **Modern, Responsive UI:** Implement a fast, clean, recruiter-friendly design system using HTML5, CSS3, and Vanilla JavaScript without external heavy frontend frameworks.
6. **Robust Backend:** Utilize Spring Boot 3, Spring Security, JWT stateless authentication, Spring Data JPA, Hibernate, and MySQL.

---

### 3. Strict Technology Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Backend:** Java 21, Spring Boot 3.2.5, Spring Web, Spring Data JPA, Spring Security 6, Hibernate 6
- **Security & Tokens:** JSON Web Tokens (JJWT 0.12.5), BCrypt Password Hashing
- **Database:** MySQL 8.0 (InnoDB engine, foreign key constraints, indexes)
- **Build & Dependency Management:** Apache Maven 3.9+
- **Tools:** VS Code, IntelliJ IDEA, MySQL Workbench, Postman, Git

---

### 4. Scope and Limitations
#### Scope:
- Complete full-stack web application with responsive desktop, tablet, and mobile layouts.
- RESTful API architecture adhering to standard HTTP methods and status codes.
- Zero client-side data leakage; server validates ownership from JWT token claims.
- Public portfolios accessible globally without login credentials.

#### Limitations:
- The system currently focuses on software and professional portfolios.
- Video hosting is supported via external URLs rather than local video streaming.

---

### 5. Expected Outcomes
- A fully functional, production-ready full-stack software system.
- Comprehensive technical documentation including SRS, System Architecture, ER Diagrams, DFDs, Use Case diagrams, API specifications, and testing reports.
