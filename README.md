```markdown
# 🧪 Allure QA Exploration

Technical exploration of the [Allure Security](https://www.alluresecurity.com) main website’s frontend, focusing on **security headers, performance, internal links, and UI structure**.  
This project was created as part of my preparation for a potential technical interview.

---

## 🎯 Objectives

- Analyze HTTP security headers and detect missing configurations  
- Validate internal navigation links and identify broken URLs  
- Measure homepage loading and rendering performance  
- Verify visibility of key structural components (header and footer)  
- Demonstrate best practices for Playwright test automation and reporting  

---

## 🧰 Tech Stack

| Technology | Description |
|-------------|-------------|
| [Playwright](https://playwright.dev) | Modern end-to-end testing framework |
| TypeScript | Static typing for cleaner and safer code |
| [dotenv](https://www.npmjs.com/package/dotenv) | Environment variable management |
| [Allure Reporter](https://github.com/allure-framework) | Rich and interactive test reporting |
| Node.js | JavaScript runtime environment |

---

## ⚙️ Project Structure

```

📁 allure-qa-exploration/
├── 📁 tests/               # E2E test suites (headers, links, homepage)
├── 📁 pages/               # Page Object Models
├── 📁 helpers/             # Utility functions (e.g., HTTP helpers)
├── .env                    # Base URL for production
├── .env.local              # Base URL for local environment
├── playwright.config.ts    # Playwright global configuration
├── package.json
└── README.md


## 🚀 How to Run

### 1️⃣ Install dependencies
```
npm install
````

### 2️⃣ Set up environment file

Create a `.env` or `.env.local` file at the project root:

```
BASE_URL=https://www.alluresecurity.com
```

### 3️⃣ Run tests

```
npm run test
```

### 4️⃣ View Allure report (optional)

```
npm run allure:open
```

## 🧩 Example Tests

* **`securityHeaders.spec.ts`**
  Validates the presence of critical HTTP headers (`x-frame-options`, `content-security-policy`, etc.)

* **`linksHealth.spec.ts`**
  Crawls internal website links and identifies any broken or invalid URLs.

* **`homepage.spec.ts`**
  Checks homepage loading time, title validation, structural elements, and captures final screenshot evidence.

---

## 🧠 Notes

This project is an **independent, exploratory QA exercise** with **no official affiliation** to Allure Security.
It is intended purely for **educational and demonstrative purposes**, showcasing technical QA skills, automation design, and analytical testing mindset.

---

## 👤 Author

**Hezio Fernandes**
Head of QA & Testing | Automation Engineer | Test Strategist
📍 Maia, Porto – Portugal
🌐 [LinkedIn](https://www.linkedin.com/in/heziofernandes)
```
