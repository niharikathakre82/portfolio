# PortfolioHub – Share Checklist (ZIP Sharing Verification)

Is checklist ka use karke verify karein ki doosre Windows computer par bhejne ke liye kaunse folders/files ZIP me include karne hain aur kaunse exclude karne hain.

---

## 1. Quick Summary (YES / NO)

| Check Item | Status | Notes |
|---|---|---|
| **Essential source code intact?** | **YES** | Backend Java, Frontend HTML/CSS/JS, SQL schema aur docs sab safe hain |
| **Node.js / `node_modules` present?** | **NO** | Project pure HTML/CSS/Vanilla JS use karta hai; koi `package.json` ya `node_modules/` nahi hai |
| **Maven Wrapper (`mvnw`) included?** | **NO** | Recipient PC par Apache Maven 3.8+ (ya IntelliJ ka built-in Maven) hona zaroori hai |
| **Pre-built JAR included?** | **NO** | Stale aur heavy (`~50 MB`) `backend/target/` cleanup me remove kar diya gaya hai; recipient `mvn clean package -DskipTests` se fresh JAR banayega |
| **Database schema SQL included?** | **YES** | `database/schema.sql` included hai (table structure / DDL ke saath) |
| **Database sample/user data export included?** | **NO** | `database/schema.sql` me sirf tables hain, sample records nahi; naye PC par `register.html` se user register karein |
| **User uploaded files / certificates folder present?** | **NO** | Photos aur certificates database me `LONGTEXT` (Base64/URL) ke roop me store hote hain, disk uploads folder nahi hai |
| **Sensitive `.env` files present?** | **NO** | Project me koi `.env` file nahi hai |

---

## 2. Exact Folders to INCLUDE in the ZIP

| Folder Path | Include in ZIP? | Purpose |
|---|---|---|
| `backend/` | **YES** | Spring Boot Java source code (`src/`), `pom.xml`, `application.properties`, aur embedded static assets |
| `frontend/` | **YES** | Pure HTML5, CSS3 aur Vanilla JS pages (`index.html`, `portfolio.html`, `css/`, `js/`, etc.) |
| `database/` | **YES** | MySQL schema script (`database/schema.sql`) |
| `docs/` | **YES** | Project documentation aur academic reports (12 Markdown files) |

---

## 3. Exact Files to INCLUDE in the ZIP (Project Root)

| File Path | Include in ZIP? | Purpose |
|---|---|---|
| `README.md` | **YES** | Master project documentation |
| `README_SETUP_FOR_NEW_COMPUTER.md` | **YES** | Beginner-friendly Hindi/Hinglish setup aur run guide |
| `SHARE_CHECKLIST.md` | **YES** | Yeh sharing aur verification checklist |
| `.gitignore` | **YES** (Optional but recommended) | Git ignore rules |

---

## 4. Folders That Should NOT Be Shared (Exclude from ZIP)

| Folder Path | Exclude from ZIP? | Reason |
|---|---|---|
| `backend/target/` | **YES (Do NOT share)** | Maven generated build artifacts (`classes/`, `.jar`); cleanup me already remove kar diya gaya hai. Agar aap sharing se pehle local test build chalate hain, to ZIP banane se pehle `mvn clean` chala dein |
| `.git/` | **YES (Recommended to exclude for normal sharing)** | Local Git commit history (~182 KB); normal ZIP sharing ke liye zaroori nahi hai *(sirf tab include karein agar recipient ko Git history bhi chahiye)* |
| `node_modules/` / `.npm/` | **N/A (Not present)** | Project me exist hi nahi karta |
| `.idea/` / `.vscode/` / `.settings/` | **N/A (Not present)** | Koi IDE folder present nahi hai |

---

## 5. Files That Should NOT Be Shared (Exclude from ZIP)

| File Pattern | Exclude from ZIP? | Reason |
|---|---|---|
| `*.jar` / `*.jar.original` | **YES (Do NOT share)** | Build ke dauran dubara generate ho jate hain |
| `*.log`, `Thumbs.db`, `Desktop.ini`, `.DS_Store` | **YES (Do NOT share)** | OS/runtime temporary files (currently koi present nahi hai) |
| `.classpath`, `.project`, `*.iml` | **YES (Do NOT share)** | IDE-specific metadata (currently koi present nahi hai) |

---

## 6. Node / npm Findings

- **Findings:** Project ke kisi bhi folder me `package.json`, `package-lock.json`, `node_modules/`, ya `.npm/` nahi mila.
- **Conclusion:** Frontend bina kisi Node.js build tool ke seedha HTML5, CSS3, aur Vanilla JS par chalta hai. Recipient ko Node.js ya npm install karne ki zaroorat **nahi** hai.

---

## 7. Manual Steps Required by the Recipient (Naye Computer Par)

1. **Software Install Karein:** Windows 10/11 par **Java JDK 21**, **Apache Maven 3.8+**, aur **MySQL Server 8** (ya XAMPP) install karein.
2. **ZIP Extract Karein:** Project ZIP ko kisi simple path par extract karein (jaise `D:\Personal-Portfolio-Management-System`).
3. **MySQL Start & Schema Import Karein:** MySQL start karke `database/schema.sql` import karein (`mysql -u root -p < database\schema.sql`).
4. **DB Credentials Verify Karein:** `backend/src/main/resources/application.properties` me `spring.datasource.username` aur `spring.datasource.password` apne local MySQL ke hisaab se set karein.
5. **Build & Run Karein:** `backend/` folder me `mvn clean package -DskipTests` chalakar `java -jar target/portfolio-management-system-1.0.0.jar` (ya `mvn spring-boot:run`) run karein.
6. **Account Register Karein:** Browser me `http://localhost:8081/register.html` kholkar pehla user account banayein.

---

## 8. Remaining Notes / Uncertainties for Manual Review

1. **Duplicate CSS files in `backend/src/main/resources/static/`:**
   - `backend/src/main/resources/static/` ke root me 4 CSS files (`auth.css`, `dashboard.css`, `portfolio.css`, `style.css`) aur `backend/src/main/resources/static/css/` ke andar bhi wahi 4 CSS files maujood hain.
   - HTML pages `css/*.css` path link karte hain. Kyonki root wali 4 CSS files Git me tracked hain, safety rule ke tahat unhe delete nahi kiya gaya hai.
2. **Uncommitted local edits in Git:**
   - `frontend/portfolio.html`, `frontend/js/portfolio.js`, `frontend/css/portfolio.css` aur unki `backend/src/main/resources/static/` copies me uncommitted changes hain (Git working tree me). ZIP me yeh latest edits automatically include honge.
3. **Security Note before Public/Internet Sharing:**
   - `backend/src/main/resources/application.properties` me default development `app.jwt.secret` aur empty DB password config hai. Agar aap is project ko kisi public server par deploy karein (not local Windows sharing), to production JWT secret aur strong DB password zaroor badal lein.
4. **Missing `backend/src/test/` directory:**
   - `README.md` ke folder diagram me `backend/src/test/` likha hai, lekin actual project me `src/test/` folder maujood nahi hai (Maven `-DskipTests` aur normal build dono bina error ke chalte hain).
