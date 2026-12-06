# DATABASE SCHEMA & DATA DICTIONARY
## Personal Portfolio Management System

**Database Name:** `portfolio_db`  
**RDBMS:** MySQL 8.0+ / MariaDB  
**Charset:** `utf8mb4`  
**Collation:** `utf8mb4_unicode_ci`  
**Engine:** InnoDB  

---

### 1. Data Dictionary

#### 1.1 Table: `users`
Stores user credentials, role, and authentication status.

| Column Name | Data Type | Nullable | Key / Constraint | Description |
|-------------|-----------|----------|------------------|-------------|
| `id` | BIGINT | No | PK, AUTO_INCREMENT | Unique user identifier |
| `email` | VARCHAR(150) | No | UNIQUE, INDEX | User login email address |
| `password` | VARCHAR(255) | No | None | BCrypt encrypted password hash |
| `role` | VARCHAR(50) | No | DEFAULT 'ROLE_USER' | User security authorization role |
| `enabled` | BOOLEAN | No | DEFAULT TRUE | Account activation status |
| `created_at` | TIMESTAMP | No | DEFAULT CURRENT_TIMESTAMP | Account creation timestamp |
| `updated_at` | TIMESTAMP | No | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Last update timestamp |

---

#### 1.2 Table: `profiles`
Stores user profile information, bio, contact details, and unique portfolio slug.

| Column Name | Data Type | Nullable | Key / Constraint | Description |
|-------------|-----------|----------|------------------|-------------|
| `id` | BIGINT | No | PK, AUTO_INCREMENT | Profile record identifier |
| `user_id` | BIGINT | No | FK, UNIQUE | Foreign key referencing `users(id)` |
| `full_name` | VARCHAR(150) | No | None | Candidate full display name |
| `headline` | VARCHAR(255) | Yes | None | Professional tagline / title |
| `bio` | TEXT | Yes | None | Comprehensive biography / summary |
| `phone` | VARCHAR(30) | Yes | None | Contact telephone number |
| `location` | VARCHAR(150) | Yes | None | City, State, Country |
| `profile_photo` | LONGTEXT | Yes | None | Base64 encoded image or avatar URL |
| `github_url` | VARCHAR(255) | Yes | None | Link to GitHub profile |
| `linkedin_url`| VARCHAR(255) | Yes | None | Link to LinkedIn profile |
| `portfolio_slug` | VARCHAR(120) | No | UNIQUE, INDEX | Unique URL slug identifier |
| `created_at` | TIMESTAMP | No | DEFAULT CURRENT_TIMESTAMP | Record creation timestamp |
| `updated_at` | TIMESTAMP | No | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Record update timestamp |

---

#### 1.3 Table: `education`
Stores candidate academic background and degrees.

| Column Name | Data Type | Nullable | Key / Constraint | Description |
|-------------|-----------|----------|------------------|-------------|
| `id` | BIGINT | No | PK, AUTO_INCREMENT | Education record identifier |
| `user_id` | BIGINT | No | FK, INDEX | Foreign key referencing `users(id)` |
| `institution`| VARCHAR(200) | No | None | School / College / University |
| `degree` | VARCHAR(150) | No | None | Degree earned (e.g. MCA, B.Sc) |
| `field_of_study` | VARCHAR(150) | No | None | Academic major (e.g. Computer Science) |
| `start_year` | INT | No | None | Starting year of program |
| `end_year` | INT | Yes | None | Completion year (NULL if ongoing) |
| `grade` | VARCHAR(50) | Yes | None | Percentage, CGPA, or GPA |
| `created_at` | TIMESTAMP | No | DEFAULT CURRENT_TIMESTAMP | Creation timestamp |
| `updated_at` | TIMESTAMP | No | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Update timestamp |

---

#### 1.4 Table: `skills`
Stores candidate technical competencies and soft skills.

| Column Name | Data Type | Nullable | Key / Constraint | Description |
|-------------|-----------|----------|------------------|-------------|
| `id` | BIGINT | No | PK, AUTO_INCREMENT | Skill record identifier |
| `user_id` | BIGINT | No | FK, INDEX | Foreign key referencing `users(id)` |
| `name` | VARCHAR(100) | No | None | Name of skill (e.g. Java, Docker) |
| `category` | VARCHAR(50) | No | DEFAULT 'TECHNICAL' | Skill type: TECHNICAL or PROFESSIONAL |
| `proficiency`| VARCHAR(50) | No | DEFAULT 'INTERMEDIATE' | Level: BEGINNER, INTERMEDIATE, ADVANCED, EXPERT |
| `created_at` | TIMESTAMP | No | DEFAULT CURRENT_TIMESTAMP | Creation timestamp |
| `updated_at` | TIMESTAMP | No | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Update timestamp |

---

#### 1.5 Table: `projects`
Stores software projects, showcase applications, and code repositories.

| Column Name | Data Type | Nullable | Key / Constraint | Description |
|-------------|-----------|----------|------------------|-------------|
| `id` | BIGINT | No | PK, AUTO_INCREMENT | Project record identifier |
| `user_id` | BIGINT | No | FK, INDEX | Foreign key referencing `users(id)` |
| `title` | VARCHAR(200) | No | None | Project title |
| `description`| TEXT | No | None | Technical project description |
| `technologies` | VARCHAR(255) | No | None | Comma-delimited list of tech stack |
| `project_image` | LONGTEXT | Yes | None | Screenshot URL or Base64 data |
| `live_url` | VARCHAR(255) | Yes | None | Production URL or live demo |
| `github_url` | VARCHAR(255) | Yes | None | Git repository URL |
| `created_at` | TIMESTAMP | No | DEFAULT CURRENT_TIMESTAMP | Creation timestamp |
| `updated_at` | TIMESTAMP | No | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Update timestamp |

---

#### 1.6 Table: `achievements`
Stores awards, hackathon prizes, honors, and verified certifications.

| Column Name | Data Type | Nullable | Key / Constraint | Description |
|-------------|-----------|----------|------------------|-------------|
| `id` | BIGINT | No | PK, AUTO_INCREMENT | Achievement identifier |
| `user_id` | BIGINT | No | FK, INDEX | Foreign key referencing `users(id)` |
| `title` | VARCHAR(200) | No | None | Achievement title or award name |
| `description`| TEXT | Yes | None | Summary of honor or evaluation |
| `organization` | VARCHAR(200) | Yes | None | Issuing authority or contest host |
| `achievement_date` | DATE | Yes | None | Date received |
| `certificate_url` | LONGTEXT | Yes | None | Link or Base64 uploaded certificate data |
| `created_at` | TIMESTAMP | No | DEFAULT CURRENT_TIMESTAMP | Creation timestamp |
| `updated_at` | TIMESTAMP | No | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Update timestamp |

---

### 2. Indexes and Foreign Key Constraints
- `fk_profiles_user`: `profiles(user_id) -> users(id)` ON DELETE CASCADE ON UPDATE CASCADE
- `fk_education_user`: `education(user_id) -> users(id)` ON DELETE CASCADE ON UPDATE CASCADE
- `fk_skills_user`: `skills(user_id) -> users(id)` ON DELETE CASCADE ON UPDATE CASCADE
- `fk_projects_user`: `projects(user_id) -> users(id)` ON DELETE CASCADE ON UPDATE CASCADE
- `fk_achievements_user`: `achievements(user_id) -> users(id)` ON DELETE CASCADE ON UPDATE CASCADE
- Indexes: `idx_users_email`, `idx_profiles_slug`, `idx_education_user`, `idx_skills_user`, `idx_projects_user`, `idx_achievements_user`.
