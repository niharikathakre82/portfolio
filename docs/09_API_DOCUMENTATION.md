# REST API SPECIFICATION
## Personal Portfolio Management System

**Base URL:** `http://localhost:8081`  
**Authentication Scheme:** `Bearer <JWT_TOKEN>` in `Authorization` header  
**Standard Response Envelope:**
```json
{
  "success": true,
  "message": "Operation description",
  "data": { ... },
  "timestamp": "2026-11-29T19:22:20"
}
```

---

### 1. Authentication Endpoints

#### 1.1 Register New User
- **Method:** `POST`
- **Endpoint:** `/api/auth/register`
- **Access:** Public
- **Request Body:**
  ```json
  {
    "fullName": "Kapil Chilhate",
    "email": "kapil@example.com",
    "password": "password123",
    "portfolioSlug": "kapil-chilhate"
  }
  ```
- **Response (201 Created):**
  ```json
  {
    "success": true,
    "message": "User registered successfully!",
    "data": {
      "token": "eyJhbGciOi...",
      "tokenType": "Bearer",
      "id": 1,
      "email": "kapil@example.com",
      "fullName": "Kapil Chilhate",
      "portfolioSlug": "kapil-chilhate"
    }
  }
  ```
- **Error (400 Bad Request):** If email is duplicate or inputs fail validation.

#### 1.2 User Login
- **Method:** `POST`
- **Endpoint:** `/api/auth/login`
- **Access:** Public
- **Request Body:**
  ```json
  {
    "email": "kapil@example.com",
    "password": "password123"
  }
  ```
- **Response (200 OK):**
  ```json
  {
    "success": true,
    "message": "Login successful!",
    "data": {
      "token": "eyJhbGciOi...",
      "tokenType": "Bearer",
      "id": 1,
      "email": "kapil@example.com",
      "fullName": "Kapil Chilhate",
      "portfolioSlug": "kapil-chilhate"
    }
  }
  ```
- **Error (401 Unauthorized):** Bad credentials.

---

### 2. Dashboard Endpoint

#### 2.1 Get Dashboard Statistics
- **Method:** `GET`
- **Endpoint:** `/api/dashboard`
- **Access:** Authenticated (Bearer Token)
- **Response (200 OK):**
  ```json
  {
    "success": true,
    "message": "Dashboard data retrieved successfully",
    "data": {
      "welcomeMessage": "Welcome back, Kapil Chilhate!",
      "profileCompletionPercentage": 100,
      "totalSkills": 2,
      "totalProjects": 1,
      "totalEducation": 1,
      "totalAchievements": 1,
      "portfolioSlug": "kapil-chilhate",
      "profile": { ... }
    }
  }
  ```

---

### 3. Profile Endpoints

#### 3.1 Get Profile
- **Method:** `GET`
- **Endpoint:** `/api/profile`
- **Access:** Authenticated

#### 3.2 Update Profile
- **Method:** `PUT`
- **Endpoint:** `/api/profile`
- **Access:** Authenticated
- **Request Body:**
  ```json
  {
    "fullName": "Kapil Chilhate",
    "portfolioSlug": "kapil-chilhate",
    "headline": "MCA Student & Full-Stack Java Engineer",
    "bio": "Passionate software engineer experienced in Java, Spring Boot, MySQL...",
    "phone": "+91 9876543210",
    "location": "Pune, Maharashtra, India",
    "profilePhoto": "data:image/png;base64,...",
    "githubUrl": "https://github.com/kapil-chilhate",
    "linkedinUrl": "https://linkedin.com/in/kapil-chilhate"
  }
  ```

---

### 4. Education Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/api/education` | Get all education for logged in user | Authenticated |
| `POST` | `/api/education` | Add new education record | Authenticated |
| `PUT` | `/api/education/{id}` | Update education record by ID | Authenticated |
| `DELETE` | `/api/education/{id}`| Delete education record by ID | Authenticated |

**Education Request Payload:**
```json
{
  "institution": "Savitribai Phule Pune University",
  "degree": "Master of Computer Applications (MCA)",
  "fieldOfStudy": "Computer Science",
  "startYear": 2024,
  "endYear": 2026,
  "grade": "9.2 CGPA"
}
```

---

### 5. Skills Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/api/skills` | Get all skills for logged in user | Authenticated |
| `POST` | `/api/skills` | Add new skill | Authenticated |
| `PUT` | `/api/skills/{id}` | Update skill by ID | Authenticated |
| `DELETE` | `/api/skills/{id}` | Delete skill by ID | Authenticated |

**Skill Request Payload:**
```json
{
  "name": "Spring Boot",
  "category": "TECHNICAL",
  "proficiency": "EXPERT"
}
```

---

### 6. Projects Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/api/projects` | Get all projects for logged in user | Authenticated |
| `POST` | `/api/projects` | Add new project | Authenticated |
| `PUT` | `/api/projects/{id}` | Update project by ID | Authenticated |
| `DELETE` | `/api/projects/{id}`| Delete project by ID | Authenticated |

**Project Request Payload:**
```json
{
  "title": "Personal Portfolio Management System",
  "description": "Full-stack multi-user application with JWT and MySQL.",
  "technologies": "Java, Spring Boot, MySQL, JavaScript",
  "projectImage": "https://example.com/img.png",
  "liveUrl": "http://localhost:8081/index.html",
  "githubUrl": "https://github.com/kapil-chilhate/portfolio-system"
}
```

---

### 7. Achievements Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/api/achievements` | Get all achievements for logged in user | Authenticated |
| `POST` | `/api/achievements` | Add new achievement | Authenticated |
| `PUT` | `/api/achievements/{id}` | Update achievement by ID | Authenticated |
| `DELETE`| `/api/achievements/{id}` | Delete achievement by ID | Authenticated |

---

### 8. Public Portfolio Endpoint

#### 8.1 Get Public Portfolio by Slug
- **Method:** `GET`
- **Endpoint:** `/api/public/portfolio/{slug}`
- **Access:** Public (No token required)
- **Response (200 OK):**
  ```json
  {
    "success": true,
    "message": "Portfolio retrieved successfully",
    "data": {
      "profile": { ... },
      "education": [ ... ],
      "skills": [ ... ],
      "projects": [ ... ],
      "achievements": [ ... ]
    }
  }
  ```
- **Error (404 Not Found):** If slug does not exist.
