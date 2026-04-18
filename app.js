/* =============================================
   AI Hiring Intelligence System — app.js
   Full AI Analysis Engine (Client-Side)
   ============================================= */

"use strict";

// ─── TEMPLATE DATA ──────────────────────────────────────────────────────────────

const TEMPLATES = {
  ml: {
    resume: `Jane Smith | Machine Learning Engineer
Skills: Python, TensorFlow, Scikit-learn, NumPy, Pandas, SQL, Git, Flask
Experience: 3 years at DataAI Corp
- Built image classification model (ResNet-50) achieving 96.4% accuracy
- Deployed NLP pipeline serving 2M requests/day using Docker
- Reduced model training time by 35% through distributed computing
- Led team of 3 engineers on fraud detection project
Projects:
- Real-time Fraud Detection System: XGBoost + Kafka pipeline (97.8% AUC)
- Sentiment Analysis API: BERT fine-tuned on 1M reviews, REST endpoint
Achievements: Promoted in 18 months, Speaker at PyData Meetup
Education: B.Tech Computer Science, 2020`,
    jd: `Senior Machine Learning Engineer — AI Product Team
Required Skills: Python, TensorFlow or PyTorch, MLOps, Docker, SQL, REST APIs
Experience Required: 4+ years in Machine Learning
Responsibilities:
- Build and deploy production ML models
- Optimize model performance and inference speed
- Collaborate with data engineering teams
- A/B testing and model monitoring
Nice to Have: Kubernetes, Apache Spark, AWS SageMaker, React, LLMs
Preferred: MS or PhD in CS/ML, publications or open-source contributions`
  },
  web: {
    resume: `Alex Kumar | Full Stack Web Developer
Skills: JavaScript, TypeScript, React, Node.js, Express, MongoDB, PostgreSQL, CSS, HTML, Git, Docker
Experience: 2 years at TechStartup Inc.
- Built dashboards with React that reduced customer support tickets by 25%
- Created REST APIs with Node.js handling 50k+ reqests/day
- Improved page load speed by 40% through code splitting and caching
Projects:
- E-commerce Platform: React + Node + Stripe, 500+ active users
- Open-source UI component library (230 GitHub stars)
Education: B.Sc Information Technology, 2022`,
    jd: `Frontend Developer — Growth Team
Required Skills: React, JavaScript (ES6+), CSS, REST APIs, Git
Experience: 2+ years frontend development
Responsibilities:
- Build and maintain user-facing features
- Optimize application for speed and scalability
- Work with designers to implement UI/UX
Nice to Have: TypeScript, Next.js, GraphQL, Testing (Jest, Cypress), AWS
Preferred: Experience with analytics dashboards or B2B SaaS products`
  },
  data: {
    resume: `Priya Nair | Data Scientist
Skills: Python, R, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn, SQL, Tableau, Excel
Experience: 1.5 years at Analytics Firm
- Performed customer churn analysis for FMCG client, saving $2M/year
- Built regression model for demand forecasting (MAPE: 8.2%)
Projects:
- COVID-19 Data Dashboard: Interactive Tableau dashboard used by 3 hospitals
- House Price Prediction: Linear Regression with 92% R-squared on Kaggle dataset
Education: M.Sc Statistics, 2023`,
    jd: `Data Scientist — Analytics & Insights
Required Skills: Python, SQL, Machine Learning (Scikit-learn), Data Visualization, Statistics
Experience: 2+ years data science or analytics
Responsibilities:
- Analyze complex datasets and derive actionable insights
- Build predictive models for business metrics
- Present findings to stakeholders
Nice to Have: PySpark, BigQuery, dbt, A/B testing, NLP, Deep Learning frameworks (TF/PyTorch)
Preferred: Experience in finance or healthcare domain, knowledge of causal inference`
  },
  fresher: {
    resume: `Rahul Verma | B.Tech CSE Final Year Student
Skills: Python, Java, HTML, CSS, JavaScript, MySQL, Git
Projects:
- Library Management System: Django + MySQL (college project)
- Weather App: HTML/CSS/JS using OpenWeather API
- Simple Chatbot: Python rule-based using NLTK
Internship: 1-month internship at local IT firm — bug fixing and documentation
Achievements: 3rd place in college hackathon, CGPA 7.8/10
Education: B.Tech Computer Science, Expected 2024`,
    jd: `Junior Software Developer — Entry Level
Required Skills: Any programming language (Python/Java/JS), Basic SQL, Understanding of OOP
Experience: 0-1 year (freshers welcome)
Responsibilities:
- Assist in building web features
- Write and maintain unit tests
- Learn and follow coding standards
Nice to Have: React or Django, REST APIs, Cloud basics (AWS free tier), Docker
Training: 3-month structured training program provided`
  }
};

// ─── SKILL TAXONOMY ─────────────────────────────────────────────────────────────

const SKILL_TAXONOMY = {
  programmingLanguages: ["python","java","javascript","typescript","c++","c#","r","scala","go","ruby","kotlin","swift","rust","matlab","julia","php","bash","shell","perl","c"],
  mlAi: ["tensorflow","pytorch","keras","scikit-learn","sklearn","xgboost","lightgbm","catboost","bert","gpt","llm","huggingface","nlp","opencv","computer vision","reinforcement learning","deep learning","neural network","transformers","stable diffusion","langchain","rag","embedding"],
  dataScience: ["pandas","numpy","matplotlib","seaborn","plotly","scipy","statsmodels","jupyter","tableau","power bi","looker","excel","statistics","data visualization","eda","feature engineering","a/b testing","hypothesis testing"],
  mlops: ["mlflow","kubeflow","airflow","prefect","weights & biases","wandb","ray","triton","onnx","model serving","model monitoring","ci/cd","mlops","feature store"],
  databases: ["sql","mysql","postgresql","mongodb","redis","elasticsearch","cassandra","neo4j","firebase","dynamodb","bigquery","snowflake","redshift","sqlite","dbt","spark sql"],
  cloudDevops: ["docker","kubernetes","aws","gcp","azure","sagemaker","ec2","s3","lambda","terraform","ansible","jenkins","github actions","ci/cd","linux","nginx","helm"],
  webDev: ["react","angular","vue","next.js","node.js","express","django","flask","fastapi","spring boot","html","css","graphql","rest api","restful","websocket","tailwind","bootstrap","redux","typescript"],
  bigData: ["apache spark","kafka","hadoop","flink","hive","airflow","databricks","beam","storm","dask","pyspark"],
  tools: ["git","github","jira","confluence","postman","figma","vs code","linux","agile","scrum","docker","kubernetes","tensorflow serving"]
};

// Flatten skill list for extraction
const ALL_SKILLS = Object.values(SKILL_TAXONOMY).flat();

// Learning recommendations
const LEARNING_MAP = {
  "pytorch": { course: "PyTorch Official Tutorials", url: "https://pytorch.org/tutorials/", platform: "Official Docs", urgency: "high" },
  "tensorflow": { course: "TensorFlow Developer Certificate", url: "https://www.coursera.org/professional-certificates/tensorflow-in-practice", platform: "Coursera", urgency: "high" },
  "mlops": { course: "ML Engineering for Production", url: "https://www.coursera.org/specializations/machine-learning-engineering-for-production-mlops", platform: "Coursera", urgency: "high" },
  "kubernetes": { course: "Kubernetes for Developers", url: "https://www.udemy.com/course/learn-kubernetes/", platform: "Udemy", urgency: "medium" },
  "docker": { course: "Docker Mastery", url: "https://www.udemy.com/course/docker-mastery/", platform: "Udemy", urgency: "medium" },
  "aws": { course: "AWS Cloud Practitioner", url: "https://aws.amazon.com/training/", platform: "AWS Training", urgency: "medium" },
  "spark": { course: "Apache Spark with Python", url: "https://www.udemy.com/course/taming-big-data-with-apache-spark-hands-on/", platform: "Udemy", urgency: "medium" },
  "sql": { course: "SQL for Data Science", url: "https://www.coursera.org/learn/sql-for-data-science", platform: "Coursera", urgency: "high" },
  "react": { course: "React - The Complete Guide", url: "https://www.udemy.com/course/react-the-complete-guide-incl-redux/", platform: "Udemy", urgency: "medium" },
  "typescript": { course: "TypeScript: The Complete Developer's Guide", url: "https://www.udemy.com/course/typescript-the-complete-developers-guide/", platform: "Udemy", urgency: "low" },
  "llm": { course: "LLM Bootcamp (Full Stack Deep Learning)", url: "https://fullstackdeeplearning.com/llm-bootcamp/", platform: "FSDL", urgency: "high" },
  "langchain": { course: "LangChain for LLM Application Development", url: "https://www.deeplearning.ai/short-courses/langchain-for-llm-application-development/", platform: "DeepLearning.AI", urgency: "high" },
  "bigquery": { course: "Google Cloud BigQuery", url: "https://cloud.google.com/bigquery/docs/tutorials", platform: "Google Cloud", urgency: "low" },
  "airflow": { course: "The Complete Hands-On Introduction to Apache Airflow", url: "https://www.udemy.com/course/the-complete-hands-on-course-to-master-apache-airflow/", platform: "Udemy", urgency: "medium" },
  "statistics": { course: "Statistics with Python Specialization", url: "https://www.coursera.org/specializations/statistics-with-python", platform: "Coursera", urgency: "medium" },
  "default": { course: "Coursera / Udemy skill course", url: "https://www.coursera.org", platform: "Coursera", urgency: "medium" }
};

// ─── UTILITY FUNCTIONS ──────────────────────────────────────────────────────────

function extractSkills(text) {
  const lower = text.toLowerCase();
  const found = new Set();
  for (const skill of ALL_SKILLS) {
    // Word-boundary aware match
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(?<![a-z0-9])${escaped}(?![a-z0-9])`, "i");
    if (regex.test(lower)) found.add(skill);
  }
  return [...found];
}

function categorizeSkills(skills) {
  const categories = {};
  for (const [cat, catSkills] of Object.entries(SKILL_TAXONOMY)) {
    const matched = skills.filter(s => catSkills.includes(s.toLowerCase()));
    if (matched.length) categories[cat] = matched;
  }
  return categories;
}

function extractExperience(text) {
  // Extract years of experience mentioned
  const matches = text.match(/(\d+\.?\d*)\s*(years?|yrs?)/gi) || [];
  const nums = matches.map(m => parseFloat(m));
  return nums.length ? Math.max(...nums) : 0;
}

function extractProjects(text) {
  const projectKeywords = ["project", "built", "developed", "created", "designed", "implemented", "deployed"];
  const lines = text.split(/[\n.]/);
  const projectLines = lines.filter(l => projectKeywords.some(k => l.toLowerCase().includes(k)));
  return projectLines.length;
}

function extractAchievements(text) {
  const achieveKeywords = ["award", "winner", "promoted", "achieved", "reduced", "improved", "speaker", "published", "patent", "recognized", "%", "1st", "2nd", "3rd", "place", "rank"];
  const lines = text.split(/[\n.]/);
  return lines.filter(l => achieveKeywords.some(k => l.toLowerCase().includes(k))).length;
}

function extractRequiredSkills(jd) {
  return extractSkills(jd);
}

function getMatchScore(resumeSkills, jdSkills) {
  if (!jdSkills.length) return 0;
  const resumeSet = new Set(resumeSkills.map(s => s.toLowerCase()));
  const matched = jdSkills.filter(s => resumeSet.has(s.toLowerCase()));
  return Math.round((matched.length / jdSkills.length) * 100);
}

function getMissingSkills(resumeSkills, jdSkills) {
  const resumeSet = new Set(resumeSkills.map(s => s.toLowerCase()));
  return jdSkills.filter(s => !resumeSet.has(s.toLowerCase()));
}

function getExperienceScore(resumeText, jdText) {
  const resumeExp = extractExperience(resumeText);
  const jdRequired = extractExperience(jdText);
  if (!jdRequired) return 80; // No explicit requirement; give benefit of doubt
  if (resumeExp >= jdRequired) return Math.min(100, Math.round(90 + (resumeExp - jdRequired) * 3));
  const ratio = resumeExp / jdRequired;
  return Math.round(ratio * 85);
}

function assessComplexity(text) {
  const complexKeywords = ["distributed","production","scale","million","billion","real-time","microservices","architecture","led","senior","principal","patent","published","speaker","optimized","deployed","kubernetes","spark"];
  const count = complexKeywords.filter(k => text.toLowerCase().includes(k)).length;
  if (count >= 5) return "high";
  if (count >= 2) return "medium";
  return "low";
}

function assessLearning(text) {
  const learningKeywords = ["promoted","new","learning","course","certification","hackathon","competition","research","thesis","open-source","github","kaggle","leetcode","blogs","conference"];
  return learningKeywords.filter(k => text.toLowerCase().includes(k)).length;
}

function predictPotential(resumeText, matchScore, resumeSkills) {
  const complexity = assessComplexity(resumeText);
  const learningSignals = assessLearning(resumeText);
  const achievements = extractAchievements(resumeText);
  const projects = extractProjects(resumeText);
  const trendySkills = ["pytorch","llm","langchain","transformers","kubernetes","mlops","rust","go"].filter(s =>
    resumeSkills.map(x => x.toLowerCase()).includes(s)
  ).length;

  let score = 0;
  if (complexity === "high") score += 3;
  else if (complexity === "medium") score += 1.5;
  score += Math.min(learningSignals * 0.5, 2.5);
  score += Math.min(achievements * 0.4, 2);
  score += Math.min(projects * 0.3, 1.5);
  score += Math.min(trendySkills * 0.5, 2);
  score += matchScore > 70 ? 1 : 0;

  if (score >= 6) return "High";
  if (score >= 3) return "Medium";
  return "Low";
}

function authenticityCheck(text) {
  const issues = [];
  const flags = [];

  // Check 1: Suspiciously round numbers / exaggerated metrics
  const roundPct = (text.match(/\b(100|99\.9|99)\s*%/g) || []);
  if (roundPct.length > 2) {
    issues.push({ type: "warning", label: "Multiple Perfect Metrics", detail: `Found ${roundPct.length} claims of ~100% accuracy — statistically unlikely. Verify with evidence.` });
  }

  // Check 2: Generic buzzwords without specifics
  const buzzwords = ["team player","hardworking","passionate","motivated","detail-oriented","excellent communication"];
  const bFound = buzzwords.filter(b => text.toLowerCase().includes(b));
  if (bFound.length > 3) {
    issues.push({ type: "info", label: "Generic Buzzwords", detail: "Resume uses many generic phrases without quantifiable evidence. Prefer specifics." });
  }

  // Check 3: Years of experience vs claimed roles
  const resumeExp = extractExperience(text);
  const hassenior = /senior|lead|principal|staff/i.test(text);
  if (hassenior && resumeExp < 2) {
    issues.push({ type: "warning", label: "Title vs Experience Mismatch", detail: `Claims senior/lead role but only ${resumeExp} years mentioned. Verify.` });
  }

  // Check 4: Very short resume with too many claims
  if (text.length < 200 && extractAchievements(text) > 5) {
    issues.push({ type: "warning", label: "Thin Resume, High Claims", detail: "Very brief resume but many achievements listed. May be incomplete." });
  }

  // No red flags
  if (!issues.length) {
    issues.push({ type: "success", label: "No Red Flags Detected", detail: "Resume appears consistent and credible. Claims align with experience level." });
  }

  let status = "VERIFIED";
  let icon = "🛡️";
  if (issues.some(i => i.type === "warning" && i.label.includes("Mismatch"))) { status = "FLAGGED"; icon = "⚠️"; }
  else if (issues.some(i => i.type === "warning")) { status = "SUSPECT"; icon = "🔍"; }

  return { status, icon, issues };
}

function getFinalDecision(matchScore, expScore, potential, authStatus) {
  // Composite scoring
  const composite = matchScore * 0.45 + expScore * 0.35 + (potential === "High" ? 100 : potential === "Medium" ? 60 : 30) * 0.2;
  const flagged = authStatus === "FLAGGED";

  if (flagged) {
    return {
      decision: "Consider",
      cls: "consider",
      icon: "🔍",
      reason: "Candidate shows potential but authenticity flags require verification. Conduct reference checks before proceeding."
    };
  }
  if (composite >= 75 && potential !== "Low") {
    return {
      decision: "Strong Hire",
      cls: "strong-hire",
      icon: "✅",
      reason: "Excellent skill alignment, relevant experience, and strong growth potential. Highly recommended to proceed with offer."
    };
  }
  if (composite >= 50) {
    return {
      decision: "Consider",
      cls: "consider",
      icon: "🤔",
      reason: "Good foundational skills with some gaps. Candidate shows learning ability. Consider for a technical interview to assess depth."
    };
  }
  return {
    decision: "Reject",
    cls: "reject",
    icon: "❌",
    reason: `Skill match (${matchScore}%) and experience score (${expScore}%) are below threshold. Significant gaps exist. Consider for junior/different role.`
  };
}

function getLearningRecommendation(skill) {
  const lower = skill.toLowerCase();
  for (const [key, val] of Object.entries(LEARNING_MAP)) {
    if (lower.includes(key) || key.includes(lower)) return val;
  }
  return { ...LEARNING_MAP.default, course: `${skill.charAt(0).toUpperCase() + skill.slice(1)} — Online Course` };
}

// ─── SVG RING ANIMATION ─────────────────────────────────────────────────────────

function animateRing(ringId, score) {
  const circumference = 251.2;
  const offset = circumference - (score / 100) * circumference;
  const ring = document.getElementById(ringId);
  if (ring) {
    ring.style.strokeDashoffset = circumference; // reset
    setTimeout(() => { ring.style.strokeDashoffset = offset; }, 100);
  }
}

function injectSVGDefs() {
  // Inject gradient defs into first SVG or body
  const svgNS = "http://www.w3.org/2000/svg";
  const defsSVG = document.createElementNS(svgNS, "svg");
  defsSVG.setAttribute("width", "0"); defsSVG.setAttribute("height", "0");
  defsSVG.style.position = "absolute";
  const defs = document.createElementNS(svgNS, "defs");

  const matchGrad = document.createElementNS(svgNS, "linearGradient");
  matchGrad.id = "matchGrad";
  matchGrad.innerHTML = `<stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#22d3ee"/>`;

  const expGrad = document.createElementNS(svgNS, "linearGradient");
  expGrad.id = "expGrad";
  expGrad.innerHTML = `<stop offset="0%" stop-color="#a78bfa"/><stop offset="100%" stop-color="#10b981"/>`;

  defs.appendChild(matchGrad); defs.appendChild(expGrad);
  defsSVG.appendChild(defs);
  document.body.prepend(defsSVG);
}

// ─── RENDER FUNCTIONS ────────────────────────────────────────────────────────────

function renderSkills(categories, jdSkills) {
  const container = document.getElementById("skills-output");
  const jdSet = new Set(jdSkills.map(s => s.toLowerCase()));

  const labelMap = {
    programmingLanguages: "🖥️ Programming Languages",
    mlAi: "🤖 ML / AI",
    dataScience: "📊 Data Science",
    mlops: "⚙️ MLOps",
    databases: "🗄️ Databases",
    cloudDevops: "☁️ Cloud & DevOps",
    webDev: "🌐 Web Development",
    bigData: "💾 Big Data",
    tools: "🔧 Tools"
  };

  if (!Object.keys(categories).length) {
    container.innerHTML = `<p style="color:var(--clr-muted);font-size:0.82rem;">No recognizable skills found. Try adding explicit skill names.</p>`;
    return;
  }

  let html = "";
  for (const [cat, skills] of Object.entries(categories)) {
    html += `<div class="skill-group-label">${labelMap[cat] || cat}</div>`;
    html += `<div class="skill-tags">`;
    for (const skill of skills) {
      const cls = jdSet.has(skill.toLowerCase()) ? "matched" : "";
      html += `<span class="skill-tag ${cls}">${skill}</span>`;
    }
    html += `</div>`;
  }
  // Legend
  html += `<div style="margin-top:12px;display:flex;gap:12px;flex-wrap:wrap;">
    <span style="font-size:0.7rem;color:var(--clr-muted);display:flex;align-items:center;gap:5px;"><span class="skill-tag matched" style="padding:2px 8px;font-size:0.65rem;">■</span> Job Match</span>
    <span style="font-size:0.7rem;color:var(--clr-muted);display:flex;align-items:center;gap:5px;"><span class="skill-tag" style="padding:2px 8px;font-size:0.65rem;">■</span> Other Skills</span>
  </div>`;
  container.innerHTML = html;
}

function renderSkillGap(missing) {
  const container = document.getElementById("skill-gap-output");
  if (!missing.length) {
    container.innerHTML = `<div class="gap-item"><span class="gap-icon">✅</span><div class="gap-text"><strong>No Critical Gaps</strong><span>Candidate covers all required skills for this role.</span></div></div>`;
    return;
  }

  const icons = { high: "🔴", medium: "🟡", low: "🟢" };
  let html = "";
  for (const skill of missing.slice(0, 10)) {
    const rec = getLearningRecommendation(skill);
    const ico = icons[rec.urgency] || "🟡";
    html += `<div class="gap-item">
      <span class="gap-icon">${ico}</span>
      <div class="gap-text">
        <strong>${skill.charAt(0).toUpperCase() + skill.slice(1)}</strong>
        <span>Priority: ${rec.urgency.toUpperCase()} — ${rec.platform}</span>
      </div>
    </div>`;
  }
  if (missing.length > 10) html += `<p style="font-size:0.75rem;color:var(--clr-muted);margin-top:8px;">+${missing.length - 10} more skill gaps identified</p>`;
  container.innerHTML = html;
}

function renderLearning(missing) {
  const container = document.getElementById("learning-output");
  if (!missing.length) {
    container.innerHTML = `<div class="learn-item"><span class="gap-icon">🎓</span><div class="gap-text"><strong>Advanced Specialization Suggested</strong><span>Explore cutting-edge topics: LLMs, MLOps, System Design for ML</span></div></div>`;
    return;
  }

  // Get high-priority unique recommendations
  const seen = new Set();
  const recs = [];
  const urgencyOrder = ["high","medium","low"];
  const sorted = [...missing].sort((a,b) => {
    const urgA = getLearningRecommendation(a).urgency;
    const urgB = getLearningRecommendation(b).urgency;
    return urgencyOrder.indexOf(urgA) - urgencyOrder.indexOf(urgB);
  });

  for (const skill of sorted) {
    const rec = getLearningRecommendation(skill);
    if (!seen.has(rec.course)) {
      seen.add(rec.course);
      recs.push({ skill, rec });
    }
    if (recs.length >= 6) break;
  }

  let html = "";
  const urgColour = { high: "var(--clr-red)", medium: "var(--clr-yellow)", low: "var(--clr-green)" };
  for (const { skill, rec } of recs) {
    html += `<div class="learn-item">
      <span class="gap-icon">📖</span>
      <div class="gap-text">
        <strong>${rec.course}</strong>
        <span>For: <em>${skill}</em> · ${rec.platform}</span>
        <a class="learn-link" href="${rec.url}" target="_blank" rel="noopener">→ View Course</a>
      </div>
    </div>`;
  }
  container.innerHTML = html;
}

function renderAuth(authResult) {
  const container = document.getElementById("auth-output");
  const typeIcon = { success: "✅", warning: "⚠️", info: "ℹ️" };
  const typeColor = { success: "var(--clr-green)", warning: "var(--clr-yellow)", info: "var(--clr-accent)" };

  let html = "";
  for (const issue of authResult.issues) {
    html += `<div class="auth-item">
      <span class="gap-icon">${typeIcon[issue.type] || "ℹ️"}</span>
      <div class="gap-text">
        <strong style="color:${typeColor[issue.type]}">${issue.label}</strong>
        <span>${issue.detail}</span>
      </div>
    </div>`;
  }
  container.innerHTML = html;

  // Update auth score card
  const authStatus = document.getElementById("auth-status");
  const authIcon = document.getElementById("auth-icon");
  const authSub = document.getElementById("auth-sub");
  authStatus.textContent = authResult.status;
  authIcon.textContent = authResult.icon;
  authStatus.className = "auth-status";
  if (authResult.status === "VERIFIED") { authStatus.classList.add("auth-verified"); authSub.textContent = "All Clear"; }
  else if (authResult.status === "SUSPECT") { authStatus.classList.add("auth-suspect"); authSub.textContent = "Minor Issues"; }
  else { authStatus.classList.add("auth-flagged"); authSub.textContent = "Needs Review"; }
}

function renderReportTable(data) {
  const tbody = document.getElementById("report-tbody");

  const badge = (text, cls) => `<span class="td-badge ${cls}">${text}</span>`;
  const rows = [
    ["Skills Extracted", data.resumeSkills.slice(0,8).join(", ") + (data.resumeSkills.length > 8 ? ` +${data.resumeSkills.length - 8} more` : ""), badge(`${data.resumeSkills.length} found`, "td-blue")],
    ["Skill Match Score", `Matched ${data.matchedCount} of ${data.jdSkills.length} required skills`, badge(`${data.matchScore}%`, data.matchScore >= 70 ? "td-green" : data.matchScore >= 45 ? "td-yellow" : "td-red")],
    ["Experience Relevance", `Resume shows ~${data.resumeExp} years; JD requires ~${data.jdExp} years`, badge(`${data.expScore}%`, data.expScore >= 70 ? "td-green" : data.expScore >= 45 ? "td-yellow" : "td-red")],
    ["Missing Skills", data.missing.slice(0,5).join(", ") || "None", badge(data.missing.length ? `${data.missing.length} gaps` : "No gaps", data.missing.length > 5 ? "td-red" : data.missing.length > 0 ? "td-yellow" : "td-green")],
    ["Projects Detected", `${data.projects} project(s) or implementations found`, badge(data.projects >= 2 ? "Good" : "Minimal", data.projects >= 2 ? "td-green" : "td-yellow")],
    ["Achievements", `${data.achievements} quantifiable achievement(s) found`, badge(data.achievements >= 2 ? "Strong" : "Weak", data.achievements >= 2 ? "td-green" : "td-yellow")],
    ["Growth Potential", `Learning signals, project complexity, trending skills`, badge(data.potential, data.potential === "High" ? "td-green" : data.potential === "Medium" ? "td-yellow" : "td-red")],
    ["Authenticity", data.authResult.issues[0]?.label || "See details", badge(data.authResult.status, data.authResult.status === "VERIFIED" ? "td-green" : data.authResult.status === "SUSPECT" ? "td-yellow" : "td-red")],
    ["Final Decision", data.decision.reason.slice(0,100) + "...", badge(data.decision.decision.toUpperCase(), data.decision.cls === "strong-hire" ? "td-green" : data.decision.cls === "consider" ? "td-yellow" : "td-red")],
  ];

  tbody.innerHTML = rows.map(([cat, finding, badge]) =>
    `<tr><td>${cat}</td><td>${finding}</td><td>${badge}</td></tr>`
  ).join("");
}

function renderDecision(decision, reason) {
  const banner = document.getElementById("decision-banner");
  banner.className = `decision-banner ${decision.cls} fade-in`;
  document.getElementById("decision-icon").textContent = decision.icon;
  document.getElementById("decision-text").textContent = decision.decision;
  document.getElementById("decision-reason").textContent = decision.reason;
}

// ─── MAIN ANALYZE FUNCTION ───────────────────────────────────────────────────────

async function analyzeResume() {
  const resumeText = document.getElementById("resume-input").value.trim();
  const jdText = document.getElementById("jd-input").value.trim();

  if (!resumeText || resumeText.length < 30) {
    shakeElement("resume-card"); showToast("⚠️ Please paste a resume with at least some content."); return;
  }
  if (!jdText || jdText.length < 30) {
    shakeElement("jd-card"); showToast("⚠️ Please paste a job description to compare against."); return;
  }

  // Switch to loading state
  document.getElementById("input-panel").style.display = "none";
  document.getElementById("results-panel").style.display = "none";
  document.getElementById("loading-panel").style.display = "flex";
  setStepActive(2);

  // Simulate progressive loading steps with delays
  const steps = ["ls-1","ls-2","ls-3","ls-4","ls-5","ls-6"];
  const delays = [400, 700, 1000, 1300, 1600, 1900];
  const barProgress = [15, 30, 50, 65, 80, 95];

  for (let i = 0; i < steps.length; i++) {
    await sleep(delays[i]);
    if (i > 0) setLoadStepDone(steps[i-1]);
    setLoadStepActive(steps[i]);
    document.getElementById("loading-bar").style.width = barProgress[i] + "%";
  }

  // Perform actual analysis (synchronous but after UI updates)
  await sleep(200);

  // ── Step 1: Extract ──
  const resumeSkills = extractSkills(resumeText);
  const resumeCategories = categorizeSkills(resumeSkills);
  const jdSkills = extractRequiredSkills(jdText);
  const resumeExp = extractExperience(resumeText);
  const jdExp = extractExperience(jdText);
  const projects = extractProjects(resumeText);
  const achievements = extractAchievements(resumeText);

  // ── Step 2: Match ──
  const matchScore = getMatchScore(resumeSkills, jdSkills);
  const expScore = getExperienceScore(resumeText, jdText);
  const matchedCount = resumeSkills.filter(s => jdSkills.map(j => j.toLowerCase()).includes(s.toLowerCase())).length;

  // ── Step 3: Gap ──
  const missing = getMissingSkills(resumeSkills, jdSkills);

  // ── Step 4: Potential ──
  const potential = predictPotential(resumeText, matchScore, resumeSkills);

  // ── Step 5: Authenticity ──
  const authResult = authenticityCheck(resumeText);

  // ── Step 6: Decision ──
  const decision = getFinalDecision(matchScore, expScore, potential, authResult.status);

  // Complete loading
  setLoadStepDone(steps[steps.length - 1]);
  document.getElementById("loading-bar").style.width = "100%";
  await sleep(400);

  // Show results
  document.getElementById("loading-panel").style.display = "none";
  document.getElementById("results-panel").style.display = "block";
  setStepActive(3);
  setTimeout(() => setStepDone([1, 2, 3]), 100);
  setStepActive(4);
  document.getElementById("results-panel").classList.add("fade-in");

  // Render Decision Banner
  renderDecision(decision);

  // Animate score rings
  injectSVGDefs();
  await sleep(200);
  animateScoreNum("score-match-num", matchScore);
  animateScoreNum("score-exp-num", expScore);
  animateRing("ring-match", matchScore);
  animateRing("ring-exp", expScore);

  // Score sub labels
  document.getElementById("score-match-sub").textContent = matchScore >= 70 ? "Excellent" : matchScore >= 50 ? "Good" : "Needs Work";
  document.getElementById("score-exp-sub").textContent = expScore >= 70 ? "Relevant" : expScore >= 50 ? "Partial" : "Insufficient";

  // Potential card
  const pbadge = document.getElementById("potential-badge");
  pbadge.textContent = potential.toUpperCase();
  pbadge.className = "potential-badge " + (potential === "High" ? "badge-high" : potential === "Medium" ? "badge-medium" : "badge-low");
  document.getElementById("potential-icon").textContent = potential === "High" ? "🚀" : potential === "Medium" ? "📈" : "📊";
  document.getElementById("potential-desc").textContent = potential === "High" ? "Future Ready" : potential === "Medium" ? "Growing" : "Needs Growth";

  // Render all sections
  renderSkills(resumeCategories, jdSkills);
  renderSkillGap(missing);
  renderLearning(missing);
  renderAuth(authResult);
  renderReportTable({ resumeSkills, jdSkills, matchScore, expScore, matchedCount, resumeExp, jdExp, projects, achievements, missing, potential, authResult, decision });
}

// ─── HELPERS ─────────────────────────────────────────────────────────────────────

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function setLoadStepActive(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove("done"); el.classList.add("active"); }
}
function setLoadStepDone(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove("active"); el.classList.add("done"); }
}

function setStepActive(n) {
  document.querySelectorAll(".step-item").forEach((el, i) => {
    el.classList.remove("active");
    if (i + 1 === n) el.classList.add("active");
  });
}
function setStepDone(nums) {
  nums.forEach(n => {
    const el = document.getElementById(`step-indicator-${n}`);
    if (el) { el.classList.remove("active"); el.classList.add("done"); el.querySelector(".step-circle").textContent = "✓"; }
  });
}

function animateScoreNum(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  let current = 0;
  const step = target / 50;
  const interval = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.round(current);
    if (current >= target) clearInterval(interval);
  }, 20);
}

function shakeElement(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.animation = "shake 0.4s ease";
  el.addEventListener("animationend", () => el.style.animation = "", { once: true });
  // Inject shake keyframe if not present
  if (!document.getElementById("shake-style")) {
    const style = document.createElement("style");
    style.id = "shake-style";
    style.textContent = "@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}";
    document.head.appendChild(style);
  }
}

function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.style.cssText = "position:fixed;bottom:30px;left:50%;transform:translateX(-50%);background:rgba(239,68,68,0.15);border:1px solid rgba(239,68,68,0.4);color:#fca5a5;padding:12px 24px;border-radius:100px;font-size:0.85rem;font-weight:600;z-index:9999;backdrop-filter:blur(16px);transition:opacity 0.3s;";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = "1";
  setTimeout(() => { toast.style.opacity = "0"; }, 3000);
}

function resetAnalysis() {
  document.getElementById("results-panel").style.display = "none";
  document.getElementById("input-panel").style.display = "flex";
  document.getElementById("loading-panel").style.display = "none";
  setStepActive(1);
  document.querySelectorAll(".step-item").forEach(el => {
    el.classList.remove("done", "active");
    const circle = el.querySelector(".step-circle");
    if (circle) circle.textContent = circle.closest(".step-item").id.replace("step-indicator-","");
  });
  document.getElementById("step-indicator-1").classList.add("active");
}

function loadTemplate(type) {
  const t = TEMPLATES[type];
  if (!t) return;
  document.getElementById("resume-input").value = t.resume;
  document.getElementById("jd-input").value = t.jd;
  updateCharCount("resume-input", "resume-count");
  updateCharCount("jd-input", "jd-count");
}

function updateCharCount(inputId, countId) {
  const val = document.getElementById(inputId).value;
  const el = document.getElementById(countId);
  if (el) el.textContent = `${val.length.toLocaleString()} characters`;
}

function exportReport() {
  const decision = document.getElementById("decision-text").textContent;
  const matchScore = document.getElementById("score-match-num").textContent;
  const expScore = document.getElementById("score-exp-num").textContent;

  const content = `
HIREIQ — AI HIRING INTELLIGENCE REPORT
Generated: ${new Date().toLocaleString()}
=========================================

FINAL DECISION: ${decision}

SCORES
------
Skill Match Score : ${matchScore}%
Experience Score  : ${expScore}%

DETAILS
-------
${document.getElementById("decision-reason").textContent}

Skills: ${document.getElementById("skills-output").innerText.replace(/\n+/g," | ")}

Skill Gaps:
${document.getElementById("skill-gap-output").innerText}

Suggested Learning:
${document.getElementById("learning-output").innerText}

Authenticity Analysis:
${document.getElementById("auth-output").innerText}

=========================================
Generated by HireIQ — AI Hiring Intelligence System
Bias-Free | Skills-First | Fair Hiring
  `.trim();

  const blob = new Blob([content], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `HireIQ_Report_${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
}

// ─── EVENT LISTENERS ─────────────────────────────────────────────────────────────

document.getElementById("resume-input").addEventListener("input", () => updateCharCount("resume-input", "resume-count"));
document.getElementById("jd-input").addEventListener("input", () => updateCharCount("jd-input", "jd-count"));

// Initialize step 1 as active
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("step-indicator-1").classList.add("active");
});
