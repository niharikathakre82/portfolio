# SYSTEM ARCHITECTURE
## Personal Portfolio Management System

**Project:** MCA Minor Project  
**Architecture Style:** 3-Tier Client-Server Architecture with RESTful Services & Stateless Security  

---

### 1. Architectural Overview
The Personal Portfolio Management System follows a classic, clean **3-Tier Layered Architecture**:
1. **Presentation Tier (Client / Frontend):**
   - Implemented with standard HTML5, CSS3, and modern Vanilla JavaScript (ES6+).
   - Responsible for rendering user interfaces, client-side input validation, responsive layouts, API communication via `fetch`, and JWT session token caching in local storage.
2. **Application Tier (Backend / Business Logic):**
   - Engineered using Java 21 and Spring Boot 3.2.5.
   - Structured into clean sub-layers:
     - **Security Layer:** `SecurityFilterChain`, `JwtAuthenticationFilter`, `JwtTokenProvider`, `CustomUserDetailsService`.
     - **Controller Layer:** Handles HTTP requests, parses payloads, enforces `@Valid` constraints, and returns standardized `ApiResponse<T>`.
     - **Service Layer:** Encapsulates business logic, profile completion algorithms, slug uniqueness verification, and CRUD workflows.
     - **Data Access Layer:** Spring Data JPA Repositories executing parameterized queries and enforces user ID isolation.
3. **Data Tier (Database):**
   - MySQL 8.0 relational database engine with InnoDB storage.
   - Enforces referential integrity through foreign keys with `ON DELETE CASCADE`.

---

### 2. High-Level Architecture Diagram

```mermaid
flowchart TD
    subgraph Presentation_Tier ["Presentation Tier (Frontend)"]
        UI_Home["Landing Page (index.html)"]
        UI_Auth["Auth Pages (login.html, register.html)"]
        UI_Dash["Dashboard (dashboard.html)"]
        UI_Modules["Management Pages (profile, education, skills, projects, achievements)"]
        UI_Public["Public Portfolio View (portfolio.html)"]
        JS_Client["API Client & JWT Manager (api.js, ui.js)"]
    end

    subgraph Security_Layer ["Spring Security & Filter Chain"]
        CORS["CORS Filter"]
        JWT_Filter["JwtAuthenticationFilter"]
        Sec_Context["SecurityContext (UserPrincipal)"]
    end

    subgraph Controller_Layer ["REST API Controllers"]
        AuthCtrl["AuthController"]
        DashCtrl["DashboardController"]
        ProfCtrl["ProfileController"]
        EduCtrl["EducationController"]
        SkillCtrl["SkillController"]
        ProjCtrl["ProjectController"]
        AchCtrl["AchievementController"]
        PubCtrl["PublicPortfolioController"]
    end

    subgraph Service_Layer ["Business Logic Services"]
        AuthSvc["AuthService"]
        DashSvc["DashboardService"]
        ProfSvc["ProfileService"]
        EduSvc["EducationService"]
        SkillSvc["SkillService"]
        ProjSvc["ProjectService"]
        AchSvc["AchievementService"]
        PubSvc["PublicPortfolioService"]
    end

    subgraph Persistence_Layer ["Spring Data JPA Repositories"]
        UserRepo["UserRepository"]
        ProfRepo["ProfileRepository"]
        EduRepo["EducationRepository"]
        SkillRepo["SkillRepository"]
        ProjRepo["ProjectRepository"]
        AchRepo["AchievementRepository"]
    end

    subgraph Data_Tier ["Database Tier"]
        MySQL[("MySQL 8.0 Database (portfolio_db)")]
    end

    %% Flows
    UI_Home & UI_Auth & UI_Dash & UI_Modules & UI_Public --> JS_Client
    JS_Client -->|HTTP REST Requests| CORS
    CORS --> JWT_Filter
    JWT_Filter --> Sec_Context
    Sec_Context --> Controller_Layer

    AuthCtrl --> AuthSvc
    DashCtrl --> DashSvc
    ProfCtrl --> ProfSvc
    EduCtrl --> EduSvc
    SkillCtrl --> SkillSvc
    ProjCtrl --> ProjSvc
    AchCtrl --> AchSvc
    PubCtrl --> PubSvc

    AuthSvc & DashSvc & ProfSvc & EduSvc & SkillSvc & ProjSvc & AchSvc & PubSvc --> Persistence_Layer
    Persistence_Layer -->|Hibernate ORM / JDBC| MySQL
```

---

### 3. Security Architecture
The application adopts **Stateless Token-Based Authentication**:
1. When a user logs in, the `AuthService` verifies credentials using BCrypt.
2. Upon successful authentication, the `JwtTokenProvider` signs an HMAC-SHA256 JWT containing the user's `email` as Subject and `userId` as Claim.
3. Every subsequent authenticated request sends the HTTP header:
   ```http
   Authorization: Bearer <jwt_token>
   ```
4. The `JwtAuthenticationFilter` intercepts the request, verifies token signature and expiration date, loads the user identity into Spring's `SecurityContextHolder`, and authorizes access.
5. In controllers and services, data is queried exclusively by `currentUser.getId()`, guaranteeing complete multi-tenant data isolation.
