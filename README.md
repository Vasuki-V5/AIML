# ⚡ HireIQ — AI Hiring Intelligence System

> **A smart, fair, and bias-free AI-powered resume analysis and hiring decision system.**

![HireIQ Banner](https://img.shields.io/badge/HireIQ-AI%20Hiring%20System-6366f1?style=for-the-badge&logo=sparkles)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![No Server](https://img.shields.io/badge/No%20Server-Required-10b981?style=for-the-badge)

---

## 📌 Project Overview

**HireIQ** is an advanced AI Hiring Intelligence System built as a fully client-side web application. It goes beyond traditional resume screening by performing deep skill analysis, experience matching, growth potential prediction, and authenticity verification — all within the browser with **zero backend required**.

This system is designed to make hiring decisions:
- ✅ **Fair** — Ignores name, gender, college, and personal details
- ✅ **Skills-First** — Focuses purely on technical and professional skills
- ✅ **Helpful** — Provides actionable feedback, not just a pass/fail verdict
- ✅ **Intelligent** — Predicts growth potential and future readiness

---

## 🎯 Features

### 6-Step AI Analysis Pipeline

| Step | Feature | Description |
|------|---------|-------------|
| **Step 1** | 📄 Resume Understanding | Extracts 100+ skills across 9 categories from resume text |
| **Step 2** | 🏢 Job Matching | Calculates Skill Match Score (0–100) and Experience Score (0–100) |
| **Step 3** | ⚠️ Skill Gap Analysis | Identifies missing skills with urgency levels (High/Medium/Low) |
| **Step 4** | 🚀 Growth Potential | Predicts candidate's future potential (High / Medium / Low) |
| **Step 5** | 🔒 Authenticity Check | Detects inflated claims, title mismatches, suspicious patterns |
| **Step 6** | ✅ Final Decision | Issues: **Strong Hire**, **Consider**, or **Reject** with reasoning |

### UI/UX Highlights
- 🌑 Premium **dark glassmorphism** design
- 🎨 Animated gradient background orbs
- 📊 **SVG ring animations** for scores
- ⏳ **6-step progressive loading** animation with progress bar
- 🏷️ Color-coded skill tags (green = JD match, purple = others)
- 📋 **Export Report** → downloads a `.txt` hiring report
- ♻️ **New Analysis** button to reset and analyze again
- 📱 Fully **responsive** (mobile/tablet/desktop)

---

## 📁 Project Structure

```
AIML PROJECT/
│
├── index.html        # Main HTML — UI structure, layout, sections
├── style.css         # Premium dark CSS — glassmorphism, animations
├── app.js            # AI analysis engine — all logic and rendering
└── README.md         # Project documentation (this file)
```

---

## 🚀 How to Run

### ▶️ Method 1 — Direct Open (Simplest)
```
1. Navigate to: C:\Users\ELCOT\Desktop\AIML PROJECT\
2. Double-click index.html
3. It opens in your default browser instantly ✅
```

### ▶️ Method 2 — VS Code Live Server (Recommended)
```
1. Open the folder in VS Code
2. Install the "Live Server" extension (if not installed)
3. Right-click index.html → "Open with Live Server"
4. Opens at: http://127.0.0.1:5500
```

### ▶️ Method 3 — Python Local Server
```bash
cd "C:\Users\ELCOT\Desktop\AIML PROJECT"
python -m http.server 8080
```
Then visit: **http://localhost:8080**

### ▶️ Method 4 — Node.js HTTP Server
```bash
cd "C:\Users\ELCOT\Desktop\AIML PROJECT"
npx http-server . -p 8080
```
Then visit: **http://localhost:8080**

> ⚡ **No installation needed** — This is a pure HTML/CSS/JS project with zero dependencies.

---

## 🎮 How to Use

### Step 1 — Load Resume & Job Description
- **Option A:** Click a **Quick Template** button:
  - `ML Engineer` — Machine Learning Engineer profile
  - `Web Developer` — Full Stack Developer profile
  - `Data Scientist` — Analytics & Data Science profile
  - `Fresher` — Entry-level/fresh graduate profile
- **Option B:** Paste your own resume text and job description manually

### Step 2 — Analyze
- Click the **🔍 Analyze Resume** button
- Watch the **6-step loading animation** as analysis runs

### Step 3 — View Results
| Section | What You See |
|---------|-------------|
| **Decision Banner** | Strong Hire / Consider / Reject + reason |
| **Skill Match Ring** | Animated % score (0–100) |
| **Experience Ring** | Experience relevance % score |
| **Growth Potential** | High / Medium / Low badge |
| **Authenticity** | VERIFIED / SUSPECT / FLAGGED |
| **Skills Extracted** | All detected skills, color-coded by JD match |
| **Skill Gap Analysis** | Missing skills ranked by priority |
| **Learning Path** | Specific course recommendations with links |
| **Complete Report Table** | Full 9-row analysis summary |

### Step 4 — Export
- Click **⬇ Export Report** to download a `.txt` hiring report
- Click **↩ New Analysis** to reset and analyze another candidate

---

## 🧠 How the AI Engine Works

### Skill Extraction
- Matches against a taxonomy of **100+ skills** across 9 categories:
  - Programming Languages, ML/AI, Data Science, MLOps, Databases, Cloud & DevOps, Web Development, Big Data, Tools
- Uses **word-boundary regex** to avoid false positives

### Skill Match Score
```
Score = (matched JD skills) / (total JD skills) × 100
```

### Experience Score
```
If resumeExp >= required: Score = min(100, 90 + bonus)
If resumeExp < required:  Score = (resumeExp / required) × 85
```

### Growth Potential Algorithm
Considers:
- Project complexity (keywords: distributed, production, million requests, led, speaker...)
- Learning signals (GitHub, hackathon, certification, kaggle, promoted...)
- Number of quantifiable achievements
- Trending/modern skills (PyTorch, LLMs, LangChain, Kubernetes, Rust...)

### Authenticity Checks
| Check | Trigger |
|-------|---------|
| Multiple Perfect Metrics | >2 claims of ~100% accuracy |
| Generic Buzzwords | >3 phrases like "team player", "passionate" |
| Title vs Experience Mismatch | Claimed Senior/Lead with <2 years exp |
| Thin Resume, High Claims | Very short resume with many achievements |

### Final Decision Logic
```
Composite = matchScore × 0.45 + expScore × 0.35 + potentialScore × 0.20

Composite ≥ 75 AND potential ≠ Low → Strong Hire ✅
Composite ≥ 50                     → Consider 🤔
Composite < 50                     → Reject ❌
Auth = FLAGGED (any)               → Consider 🔍 (verify first)
```

---

## 📊 Output Format

```
- Skills Extracted:     [categorized list with match highlights]
- Match Score:          0–100 (animated ring)
- Experience Score:     0–100 (animated ring)
- Missing Skills:       [list with urgency: HIGH / MEDIUM / LOW]
- Suggested Learning:   [courses with platform and links]
- Growth Potential:     High / Medium / Low
- Authenticity Check:   VERIFIED / SUSPECT / FLAGGED
- Final Decision:       Strong Hire / Consider / Reject
- Reason:              [clear explanation paragraph]
```

---

## 🛠️ Technology Stack

| Technology | Usage |
|-----------|-------|
| **HTML5** | Page structure, semantic elements |
| **CSS3** | Glassmorphism UI, animations, gradients, responsive layout |
| **Vanilla JavaScript (ES6+)** | Analysis engine, DOM rendering, async/await |
| **Google Fonts** | Inter + JetBrains Mono typography |
| **SVG** | Animated score ring charts |

> ✅ **Zero external libraries** — No React, No jQuery, No Bootstrap, No Python backend

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#080b14` (deep navy) |
| Primary | `#6366f1` (indigo) |
| Accent | `#22d3ee` (cyan) |
| Purple | `#a78bfa` (violet) |
| Success | `#10b981` (emerald) |
| Warning | `#f59e0b` (amber) |
| Danger | `#ef4444` (red) |
| Font | Inter (UI) + JetBrains Mono (scores) |

---

## 🔮 Future Enhancements

- [ ] PDF resume file upload and parsing
- [ ] Integration with real AI APIs (OpenAI / Gemini) for deeper NLP analysis
- [ ] Candidate comparison mode (side-by-side)
- [ ] ATS (Applicant Tracking System) score simulation
- [ ] Interview question generator based on skill gaps
- [ ] Database to store and compare multiple candidates
- [ ] Email report sending functionality
- [ ] Multi-language resume support

---

## 👨‍💻 Author

**AIML PROJECT**
- Built with ⚡ by AI-assisted development
- Course: Artificial Intelligence & Machine Learning
- Date: April 2026

---

## 📄 License

This project is created for **educational purposes** as part of an AIML course project.

---

## 📞 Important Notes

> **Privacy:** All analysis happens **100% in your browser**. No resume data is ever sent to any server.

> **Bias-Free:** The system intentionally ignores candidate name, gender, age, college name, and location. Only skills and experience matter.

> **Accuracy:** The skill matching is based on keyword pattern recognition. For production use, integrate with a proper NLP model for deeper semantic understanding.

---

*⚡ HireIQ — Smarter Hiring, Fairer Decisions*
