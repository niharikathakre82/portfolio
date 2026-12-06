# ENTITY RELATIONSHIP (ER) DIAGRAM
## Personal Portfolio Management System

**Project:** MCA Minor Project  

---

### 1. Entity Descriptions
1. **USERS (`users`):** Represents the core authentication account. Stores email, hashed password, role, enabled flag, and timestamps.
2. **PROFILES (`profiles`):** Represents candidate details (one-to-one with User). Stores full name, professional headline, biography, location, phone, profile photo, social links, and unique portfolio slug.
3. **EDUCATION (`education`):** Represents academic credentials (many-to-one with User). Stores institution name, degree, field of study, start year, end year, and grade.
4. **SKILLS (`skills`):** Represents technical and professional skills (many-to-one with User). Stores skill name, category, and proficiency level.
5. **PROJECTS (`projects`):** Represents portfolio projects (many-to-one with User). Stores title, description, technologies used, screenshot, live demo link, and GitHub repository URL.
6. **ACHIEVEMENTS (`achievements`):** Represents awards, honors, and certifications (many-to-one with User). Stores title, organization, achievement date, description, and certificate verification link.

---

### 2. ER Diagram (Mermaid)

```mermaid
erDiagram
    USERS ||--|| PROFILES : has
    USERS ||--o{ EDUCATION : possesses
    USERS ||--o{ SKILLS : masters
    USERS ||--o{ PROJECTS : develops
    USERS ||--o{ ACHIEVEMENTS : earns

    USERS {
        BIGINT id PK
        VARCHAR email UK
        VARCHAR password
        VARCHAR role
        BOOLEAN enabled
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    PROFILES {
        BIGINT id PK
        BIGINT user_id FK, UK
        VARCHAR full_name
        VARCHAR headline
        TEXT bio
        VARCHAR phone
        VARCHAR location
        LONGTEXT profile_photo
        VARCHAR github_url
        VARCHAR linkedin_url
        VARCHAR portfolio_slug UK
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    EDUCATION {
        BIGINT id PK
        BIGINT user_id FK
        VARCHAR institution
        VARCHAR degree
        VARCHAR field_of_study
        INT start_year
        INT end_year
        VARCHAR grade
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    SKILLS {
        BIGINT id PK
        BIGINT user_id FK
        VARCHAR name
        VARCHAR category
        VARCHAR proficiency
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    PROJECTS {
        BIGINT id PK
        BIGINT user_id FK
        VARCHAR title
        TEXT description
        VARCHAR technologies
        LONGTEXT project_image
        VARCHAR live_url
        VARCHAR github_url
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    ACHIEVEMENTS {
        BIGINT id PK
        BIGINT user_id FK
        VARCHAR title
        TEXT description
        VARCHAR organization
        DATE achievement_date
        VARCHAR certificate_url
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
```

---

### 3. Cardinality & Multiplicity Details
- **User to Profile:** `1 : 1` (One user has exactly one profile; one profile belongs to exactly one user).
- **User to Education:** `1 : N` (One user can have zero, one, or many education records; each education record belongs to exactly one user).
- **User to Skills:** `1 : N` (One user can have multiple skills; each skill entry belongs to exactly one user).
- **User to Projects:** `1 : N` (One user can showcase multiple projects; each project belongs to exactly one user).
- **User to Achievements:** `1 : N` (One user can earn multiple achievements; each achievement belongs to exactly one user).

**Referential Integrity:** All child tables enforce `ON DELETE CASCADE ON UPDATE CASCADE`. When a user account is deleted, all corresponding profiles, education, skills, projects, and achievements are automatically purged by the database engine.
