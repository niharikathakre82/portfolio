# INSTALLATION AND EXECUTION GUIDE
## Personal Portfolio Management System

**Project:** MCA Minor Project  

---

### 1. Prerequisites & System Requirements
Ensure the following software packages are installed on your system:
- **Operating System:** Windows 10/11, macOS, or Linux
- **Java Development Kit (JDK):** JDK 21 (or OpenJDK 21)
- **Database Server:** MySQL Server 8.0+ or XAMPP (MariaDB 10.4+)
- **Build Tool:** Apache Maven 3.8+ (included in IDE or standalone)
- **Web Browser:** Google Chrome, Microsoft Edge, or Mozilla Firefox
- **Optional Tools:** Visual Studio Code / IntelliJ IDEA, MySQL Workbench, Postman

---

### 2. Database Setup

#### Step 1: Start MySQL Server
If using XAMPP:
1. Open the **XAMPP Control Panel**.
2. Click **Start** next to MySQL (running on port `3306`).

If using standalone MySQL:
Verify MySQL service is running:
```powershell
net start MySQL80
```

#### Step 2: Initialize Database & Schema
Run the provided DDL script `database/schema.sql`:
```bash
mysql -u root -p < database/schema.sql
```
*(If your root user has no password, simply omit `-p` or press Enter)*.

This creates the database `portfolio_db` and tables:
- `users`
- `profiles`
- `education`
- `skills`
- `projects`
- `achievements`

---

### 3. Backend Configuration & Startup

#### Step 1: Verify `application.properties`
Open `backend/src/main/resources/application.properties`:
```properties
server.port=8081
spring.datasource.url=jdbc:mysql://localhost:3306/portfolio_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true&createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=
```
*(Adjust username and password if your local MySQL instance has a non-empty password)*.

#### Step 2: Compile & Package using Maven
Navigate to the `backend` directory in your terminal:
```powershell
cd backend
mvn clean package -DskipTests
```

#### Step 3: Run the Application
You can run using either the Spring Boot Maven plugin:
```powershell
mvn spring-boot:run
```
OR by executing the generated packaged JAR:
```powershell
java -jar target/portfolio-management-system-1.0.0.jar
```

The application will start on:
```
http://localhost:8081
```

---

### 4. Frontend Access & Navigation

Because the backend serves the frontend static assets directly, you can access the application directly in your browser:
- **Landing / Home Page:** [http://localhost:8081/index.html](http://localhost:8081/index.html) (or `http://localhost:8081/`)
- **User Registration:** [http://localhost:8081/register.html](http://localhost:8081/register.html)
- **User Login:** [http://localhost:8081/login.html](http://localhost:8081/login.html)
- **Dashboard:** [http://localhost:8081/dashboard.html](http://localhost:8081/dashboard.html)
- **Profile Management:** [http://localhost:8081/profile.html](http://localhost:8081/profile.html)
- **Education Management:** [http://localhost:8081/education.html](http://localhost:8081/education.html)
- **Skills Management:** [http://localhost:8081/skills.html](http://localhost:8081/skills.html)
- **Projects Management:** [http://localhost:8081/projects.html](http://localhost:8081/projects.html)
- **Achievements Management:** [http://localhost:8081/achievements.html](http://localhost:8081/achievements.html)
- **Public Portfolio View:** `http://localhost:8081/portfolio.html?user=<slug>`

*(Alternatively, you can also open `frontend/index.html` via VS Code Live Server on `http://127.0.0.1:5500`, which communicates seamlessly with the backend REST APIs via CORS)*.

---

### 5. Troubleshooting & FAQs

- **Port 8081 already in use?**
  Change `server.port=8082` in `application.properties` and update `const API_BASE_URL` in `frontend/js/api.js`.
- **Database Connection Refused?**
  Verify MySQL service is active in XAMPP or Windows Services and port 3306 is open.
- **Java Version Mismatch?**
  Ensure JDK 21 is selected in your `JAVA_HOME` environment variable.
