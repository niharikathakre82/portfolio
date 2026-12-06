# USE CASE DIAGRAM & SPECIFICATION
## Personal Portfolio Management System

**Project:** MCA Minor Project  

---

### 1. Actors
1. **Registered User / Candidate:** Primary actor who authenticates and administers their personal portfolio data.
2. **Public Visitor / Recruiter:** Secondary unauthenticated actor who browses candidate portfolios.
3. **System / Backend Engine:** Automated actor handling password encryption, JWT validation, and database persistence.

---

### 2. Use Case Diagram (Mermaid)

```mermaid
flowchart LR
    subgraph Actors
        Candidate["Candidate / Registered User"]
        Recruiter["Recruiter / Public Visitor"]
    end

    subgraph System_Boundary ["Personal Portfolio Management System"]
        UC1["Register Account"]
        UC2["Login / Authenticate"]
        UC3["View Dashboard & Metrics"]
        UC4["Manage Profile & Photo"]
        UC5["Manage Education (CRUD)"]
        UC6["Manage Skills (CRUD)"]
        UC7["Manage Projects (CRUD)"]
        UC8["Manage Achievements (CRUD)"]
        UC9["Copy / Share Portfolio Link"]
        UC10["Logout"]
        UC11["View Public Portfolio"]
    end

    %% Candidate Connections
    Candidate --> UC1
    Candidate --> UC2
    Candidate --> UC3
    Candidate --> UC4
    Candidate --> UC5
    Candidate --> UC6
    Candidate --> UC7
    Candidate --> UC8
    Candidate --> UC9
    Candidate --> UC10

    %% Recruiter Connections
    Recruiter --> UC11
    Recruiter --> UC9
```

---

### 3. Detailed Use Case Specifications

#### UC-1: Register Account
- **Actor:** Candidate
- **Preconditions:** Candidate has an active email address not already registered.
- **Main Flow:**
  1. Candidate enters full name, unique portfolio slug, email, and password.
  2. System validates input formats and verifies email uniqueness.
  3. System hashes password using BCrypt and persists the new user.
  4. System generates default profile and returns JWT token.
- **Postconditions:** User is logged in and redirected to the Dashboard.

#### UC-2: Login
- **Actor:** Candidate
- **Main Flow:**
  1. Candidate provides email and password.
  2. Backend matches email and validates BCrypt password hash.
  3. Backend issues JWT token containing user ID.
  4. Client stores JWT in local storage.

#### UC-5 to UC-8: Portfolio Data Management (CRUD)
- **Actor:** Candidate
- **Preconditions:** Valid JWT in HTTP Authorization header.
- **Main Flow:**
  1. Candidate requests list, creates, edits, or deletes an item in Education, Skills, Projects, or Achievements.
  2. System checks `userId` from security context.
  3. System executes action strictly scoped to `userId`.
  4. System returns updated item or deletion confirmation.

#### UC-11: View Public Portfolio
- **Actor:** Recruiter / Public Visitor
- **Preconditions:** Recruiter navigates to `/portfolio.html?user={slug}`.
- **Main Flow:**
  1. Frontend sends unauthenticated request to `/api/public/portfolio/{slug}`.
  2. Backend looks up profile by slug.
  3. If found, backend aggregates public details (profile, skills, projects, education, achievements) and returns them.
  4. If not found, backend returns HTTP 404 and frontend displays a clear "Portfolio Not Found" message.
