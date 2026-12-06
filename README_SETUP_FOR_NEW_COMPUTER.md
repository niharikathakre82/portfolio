# PortfolioHub – Naye Windows Computer par Setup aur Chalane ki Guide

Yeh guide **Personal Portfolio Management System (PortfolioHub)** ko kisi naye Windows 10/11 computer par aasani se setup aur run karne ke liye banayi gayi hai.

---

## 1. Project Introduction

**PortfolioHub** ek full-stack, multi-user web application hai jisme students, freshers aur working professionals apna professional portfolio bana sakte hain, manage kar sakte hain, aur ek unique public URL ke zariye recruiters ke saath share kar sakte hain.

- **Backend:** Java 21 + Spring Boot 3.2.5 + Spring Security (JWT) + Spring Data JPA
- **Frontend:** Pure HTML5, CSS3 aur Vanilla JavaScript (Spring Boot hi frontend ko port `8081` par serve karta hai)
- **Database:** MySQL 8.0 (ya XAMPP ke andar MariaDB/MySQL)

---

## 2. Zaroori (Mandatory) vs Optional Software

### Mandatory Software (Inke bina project nahi chalega)

| Software | Kyon Zaroori Hai | Version |
|---|---|---|
| **Windows 10 / Windows 11** | Operating System | 64-bit |
| **Java JDK 21** | Backend Spring Boot project ko compile aur run karne ke liye (`backend/pom.xml` me `java.version = 21` set hai) | JDK 21 (LTS) |
| **MySQL Server 8** | Database `portfolio_db` chalane ke liye (Standalone MySQL 8 ya XAMPP ka MySQL dono chalte hain) | MySQL 8.0+ |
| **Apache Maven** | **Zaroori hai** — is project me Maven Wrapper (`mvnw` / `mvnw.cmd`) nahi hai, aur sharing folder me pre-built JAR nahi rakha gaya hai, isliye source code se build karne ke liye Maven chahiye | Maven 3.8+ |
| **Google Chrome / Microsoft Edge** | Application aur public portfolio ko browser me dekhne ke liye | Latest |

### Optional Software (Sirf suvidha ke liye, zaroori nahi)

| Software | Kab Kaam Aata Hai |
|---|---|
| **XAMPP** | Agar aapne standalone MySQL 8 install nahi kiya hai, to XAMPP Control Panel se MySQL aasani se start/stop aur phpMyAdmin se manage karne ke liye |
| **VS Code** | Code dekhne ya edit karne ke liye |
| **IntelliJ IDEA** | Java project open karne ke liye (IntelliJ me built-in Maven bhi milta hai) |

---

## 3. Node.js / npm / `node_modules` Zaroori Hai Ya Nahi?

**Bilkul zaroori NAHI hai (NO).**

Project ki poori jaanch (inspection) me verify hua hai ki:
- Is project me koi `package.json`, `package-lock.json`, `node_modules/` folder ya `.npm/` cache **nahi** hai.
- Frontend pure **HTML5, CSS3 aur Vanilla JS** me bana hai (`frontend/` aur `backend/src/main/resources/static/`), jise Spring Boot backend khud serve karta hai.
- Isliye naye computer par **Node.js ya npm install karne ki koi zaroorat nahi hai**.

---

## 4. Installation Verify Karein (Command Prompt / PowerShell)

Project chalane se pehle terminal me check karein ki Java aur Maven sahi se installed hain:

```powershell
java -version
mvn -version
```

- `java -version` me **Java 21** dikhna chahiye.
- `mvn -version` me **Apache Maven 3.8+** aur **Java version: 21** dikhna chahiye.

---

## 5. Database Setup (`portfolio_db`)

### Step 1: MySQL Start Karein
- **Agar XAMPP use kar rahe hain:** XAMPP Control Panel kholein aur **MySQL** ke aage **Start** button dabayein (port `3306` par chalna chahiye).
- **Agar Standalone MySQL 8 use kar rahe hain:** PowerShell (Administrator) me chalayein ya Windows Services (`services.msc`) se `MySQL80` start karein:
  ```powershell
  net start MySQL80
  ```

### Step 2: `portfolio_db` Database Banayein aur SQL File Import Karein
Project me exact schema file yahan hai: **`database/schema.sql`**

Is file me `CREATE DATABASE IF NOT EXISTS portfolio_db;` aur saari 6 tables (`users`, `profiles`, `education`, `skills`, `projects`, `achievements`) banane ka SQL code hai.

**Command Prompt / PowerShell se import karne ke liye** (project ke root folder se):
```powershell
mysql -u root -p < database\schema.sql
```
*(Agar aapke MySQL `root` user ka koi password nahi hai — jaise XAMPP default — to `-p` hata kar `mysql -u root < database\schema.sql` chalayein, ya MySQL Workbench / phpMyAdmin me `database/schema.sql` file import karein.)*

> **Note:** `database/schema.sql` me sirf table structure (DDL) hai, koi sample user data nahi hai. App start hone ke baad aapko browser me **Register** page se apna naya account banana hoga.  
> *(Note: `application.properties` me `createDatabaseIfNotExist=true` aur `spring.jpa.hibernate.ddl-auto=update` bhi enabled hai, lekin proper `utf8mb4` encoding, foreign keys aur indexes ke liye `database/schema.sql` import karna recommended hai.)*

### Step 3: Database Username aur Password Check Karein
File kholein: **`backend/src/main/resources/application.properties`**

Usme yeh lines check karein:
```properties
server.port=8081
spring.datasource.url=jdbc:mysql://localhost:3306/portfolio_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true&createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=
```
- **XAMPP default:** `username=root` aur `password=` (khali) aise hi rehne dein.
- **Standalone MySQL 8:** Agar aapne MySQL install karte waqt `root` ka password set kiya tha, to `spring.datasource.password=` ke aage apna MySQL password likh kar file save kar dein.

---

## 6. First-Time Project Build Commands

Project ke root folder (`Personal-Portfolio-Management-System`) me terminal kholein aur `backend` folder me jaakar Maven build chalayein:

```powershell
cd backend
mvn clean package -DskipTests
```

- Pehli baar build hone me 1–3 minute lag sakte hain (Maven internet se zaroori dependencies `~/.m2` folder me download karega).
- Build successful hone par `backend/target/portfolio-management-system-1.0.0.jar` file ban jayegi.

---

## 7. Application Run Karne ke Commands (Har Baar Chalane ke Liye)

Build hone ke baad aap niche diye gaye **kisi bhi ek tarike** se project run kar sakte hain:

### Tarika 1: Generated JAR File Se Run Karein (Tez Tarika)
```powershell
cd backend
java -jar target/portfolio-management-system-1.0.0.jar
```

### Tarika 2: Seedha Maven Se Run Karein
```powershell
cd backend
mvn spring-boot:run
```

Jab terminal me `Started PortfolioApplication in ... seconds` dikhai de, to backend port **8081** par ready hai.

---

## 8. Browser URLs aur Application Use Karna

Chrome ya Edge kholein aur yeh URL open karein:

- **Home / Landing Page:** `http://localhost:8081/index.html` (ya `http://localhost:8081/`)
- **Register (Naya Account Banayein):** `http://localhost:8081/register.html`
- **Login:** `http://localhost:8081/login.html`
- **Dashboard:** `http://localhost:8081/dashboard.html`

### Public Portfolio URL Examples
Account register karte waqt jo **Portfolio Slug** (ya aapke naam se auto-generated slug, jaise `kapil-chilhate`) banta hai, usse bina login kiye public portfolio dekha ja sakta hai:
- Query format: `http://localhost:8081/portfolio.html?user=kapil-chilhate`
- Clean URL format: `http://localhost:8081/portfolio/kapil-chilhate`

*(Apne banaye gaye account ke slug se `kapil-chilhate` ko replace karein.)*

---

## 9. Application Band (Stop) Kaise Karein

Jis terminal / PowerShell window me application chal rahi hai, wahan jaakar keyboard par dabaiye:

```text
Ctrl + C
```

*(Agar `Terminate batch job (Y/N)?` pooche, to `Y` dabakar Enter karein.)*

---

## 10. Common Problems aur Unke Solutions

| Problem | Kaaran | Solution |
|---|---|---|
| **`'java' is not recognized...` (Java not found)** | JDK 21 install nahi hai ya `PATH` / `JAVA_HOME` set nahi hai | Oracle JDK 21 ya Eclipse Temurin JDK 21 install karein, `JAVA_HOME` set karein (`C:\Program Files\Java\jdk-21`), aur `%JAVA_HOME%\bin` ko System `Path` me add karke terminal dubara kholein. |
| **`'mvn' is not recognized...` (Maven not found)** | Apache Maven install nahi hai ya `PATH` me add nahi hai | Apache Maven binary zip download karke extract karein (e.g., `C:\Program Files\Apache\Maven\...`), uske `bin` folder ko System `Path` me add karein, aur naya terminal kholein. |
| **MySQL `Communications link failure` / Connection refused** | MySQL server chalu nahi hai ya port `3306` band hai | XAMPP Control Panel me MySQL **Start** karein, ya `net start MySQL80` chalayein. Confirm karein ki MySQL port `3306` par chal raha hai. |
| **`Access denied for user 'root'@'localhost'`** | `application.properties` me galat MySQL username ya password hai | `backend/src/main/resources/application.properties` me `spring.datasource.username` aur `spring.datasource.password` ko apne MySQL ke sahi credentials se update karein, aur dubara run/rebuild karein. |
| **Port `8081` already in use (`Web server failed to start`)** | Kisi aur program ya purane terminal me port `8081` pehle se chal raha hai | Purana running terminal `Ctrl + C` se band karein. Agar port change karna ho, to `backend/src/main/resources/application.properties` me `server.port=8082` karein aur `frontend/js/api.js` (tatha `backend/src/main/resources/static/js/api.js`) me port `8081` ko `8082` se update karein. |
| **Database or table missing (`Unknown database 'portfolio_db'` ya `Table doesn't exist`)** | `database/schema.sql` import nahi hui hai ya MySQL connection me issue hai | Pehle MySQL start karein aur `database/schema.sql` ko import karein (`mysql -u root -p < database\schema.sql`). |
