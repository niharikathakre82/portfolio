# DATA FLOW DIAGRAM (DFD) - LEVEL 0 (CONTEXT DIAGRAM)
## Personal Portfolio Management System

**Project:** MCA Minor Project  

---

### 1. Description
The Level 0 Data Flow Diagram (Context Diagram) represents the entire **Personal Portfolio Management System** as a single high-level process interacting with its external entities:
1. **Registered User / Candidate:** Interacts with the system to create accounts, log in, manage profile info, and perform CRUD operations on their education, skills, projects, and achievements.
2. **Public Visitor / Recruiter:** Queries candidate portfolios using public portfolio slugs without authentication.

---

### 2. DFD Level 0 Diagram (Mermaid)

```mermaid
flowchart LR
    User["Registered Candidate / User"]
    System(("0.0<br/>Personal Portfolio<br/>Management System"))
    Recruiter["Recruiter / Public Visitor"]
    DB[("portfolio_db<br/>(MySQL)")]

    %% User interactions
    User -->|1. Registration & Login Credentials| System
    User -->|2. Profile, Skills, Projects, Education, Achievements Data| System
    System -->|3. JWT Auth Token, Dashboard Stats, CRUD Confirmations| User

    %% Recruiter interactions
    Recruiter -->|4. Request Public Portfolio by Slug| System
    System -->|5. Rendered Public Showcase (Resume, Projects, Skills)| Recruiter

    %% Database interactions
    System <-->|6. SQL CRUD Queries & Data Retrieval| DB
```

---

### 3. Data Flow Explanations
- **Flow 1 (Credentials):** Candidate supplies name, email, password, and custom slug to register or sign in.
- **Flow 2 (Portfolio Data):** Candidate creates, modifies, or deletes profile attributes, degrees, skill badges, project repositories, or certificates.
- **Flow 3 (Responses):** System returns JWT session token, dashboard statistics, error/success notifications, and query results.
- **Flow 4 (Public Query):** Recruiter opens a link such as `/portfolio.html?user=kapil-chilhate`.
- **Flow 5 (Public Output):** System responds with the candidate's approved public data (clean profile, project cards, skill tags, academic timeline).
- **Flow 6 (Database Storage):** System persists and reads state in MySQL using Spring Data JPA.
