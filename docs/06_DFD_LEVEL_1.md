# DATA FLOW DIAGRAM (DFD) - LEVEL 1
## Personal Portfolio Management System

**Project:** MCA Minor Project  

---

### 1. Description
The Level 1 Data Flow Diagram decomposes the system process (0.0) into its major sub-processes, depicting the detailed movement of data between entities, sub-processes, and database tables.

---

### 2. DFD Level 1 Diagram (Mermaid)

```mermaid
flowchart TD
    User["Registered User / Candidate"]
    Recruiter["Visitor / Recruiter"]

    subgraph Processes ["Sub-Processes"]
        P1(("1.0<br/>Authentication &<br/>JWT Management"))
        P2(("2.0<br/>Dashboard &<br/>Analytics Processing"))
        P3(("3.0<br/>Profile<br/>Management"))
        P4(("4.0<br/>Education<br/>Management"))
        P5(("5.0<br/>Skills<br/>Management"))
        P6(("6.0<br/>Projects<br/>Management"))
        P7(("7.0<br/>Achievements<br/>Management"))
        P8(("8.0<br/>Public Portfolio<br/>Rendering"))
    end

    subgraph Data_Stores ["MySQL Database Tables"]
        D1[("D1: users")]
        D2[("D2: profiles")]
        D3[("D3: education")]
        D4[("D4: skills")]
        D5[("D5: projects")]
        D6[("D6: achievements")]
    end

    %% Flows from User
    User -->|Email, Password, Name| P1
    P1 -->|Store Credentials / Check Duplicate| D1
    P1 -->|Create Default Profile Record| D2
    P1 -->|Return JWT Token & User Info| User

    User -->|Request Stats with JWT| P2
    P2 -->|Query Profile, Counts| D2 & D3 & D4 & D5 & D6
    P2 -->|Return Completion % & Counts| User

    User -->|Update Profile Request| P3
    P3 -->|Write Profile Data| D2
    P3 -->|Return Updated Profile| User

    User -->|Education CRUD Request| P4
    P4 -->|Write / Query Education| D3
    P4 -->|Return Education Records| User

    User -->|Skills CRUD Request| P5
    P5 -->|Write / Query Skills| D4
    P5 -->|Return Skills Records| User

    User -->|Projects CRUD Request| P6
    P6 -->|Write / Query Projects| D5
    P6 -->|Return Project Records| User

    User -->|Achievements CRUD Request| P7
    P7 -->|Write / Query Achievements| D6
    P7 -->|Return Achievement Records| User

    %% Flows from Recruiter
    Recruiter -->|Lookup Portfolio Slug| P8
    P8 -->|Query User by Slug| D2
    P8 -->|Query Associated User Data| D3 & D4 & D5 & D6
    P8 -->|Render Public Showcase (JSON / HTML)| Recruiter
```

---

### 3. Sub-Process Breakdown
- **1.0 Authentication & JWT Management:** Validates credentials, executes BCrypt encryption, ensures unique emails/slugs, and issues signed JWT tokens.
- **2.0 Dashboard & Analytics Processing:** Aggregates section item counts and evaluates overall profile completion percentage based on field presence.
- **3.0 Profile Management:** Manages biographical details, contact info, photo data, and social URLs.
- **4.0 - 7.0 Modular Management Processes:** Enforces user-isolated CRUD queries on Education, Skills, Projects, and Achievements tables.
- **8.0 Public Portfolio Rendering:** Resolves public slug identifiers into candidate portfolios, returning sanitized public information without authentication.
