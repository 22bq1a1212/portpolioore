// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Header scroll effect
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  if (window.scrollY > 80) header.classList.add("scrolled");
  else header.classList.remove("scrolled");
});

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close menu after click (mobile)
document.querySelectorAll('.nav-links a[href^="#"]').forEach(a => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Projects data (from your resume)
const projects = [
  {
    title: "Time And Trend Analysis System",
    desc: "Trend + time analysis using statistical models, ML algorithms, and TimeGPT to generate dynamic charts and actionable reports.",
    tech: ["ML", "Statistics", "TimeGPT", "Analytics"],
    links: []
  },
  {
    title: "Multi-Functional Agent",
    desc: "Multi-functional AI agent using OpenAI tools for scalable parallel task execution (ADK-like capabilities).",
    tech: ["OpenAI Tools", "Agents", "Automation", "Scalable"],
    links: []
  },
  {
    title: "Intelligent Price Prediction from Descriptions (RAG + LLaMA)",
    desc: "Deployed a price prediction model on Modal using RAG with OpenAI embeddings + Amazon review data. Fine-tuned LLaMA with QLoRA/LoRA.",
    tech: ["RAG", "LLaMA", "QLoRA", "LoRA", "Embeddings", "Modal"],
    links: []
  },
  {
    title: "NLP Agent",
    desc: "NLP agent that auto-trains models on user-selected datasets with real-time predictions and contextual insights.",
    tech: ["NLP", "Auto-training", "OpenAI", "Platform"],
    links: []
  },
  {
    title: "FMEA Recommendation and Validation System",
    desc: "Recommendation system with feedback and validation APIs for transparent, accurate AI suggestions.",
    tech: ["Recommenders", "APIs", "Validation", "Feedback"],
    links: []
  },
  {
    title: "Voice Chatbot (Whisper + GPT + TTS)",
    desc: "Real-time voice chatbot using Whisper (ASR), GPT-4 (NLU), Bark (TTS) with FastAPI + Gradio streaming.",
    tech: ["Whisper", "GPT-4", "Bark", "FastAPI", "Gradio"],
    links: []
  },
  {
    title: "PDF Parsing Systems",
    desc: "PDF parsing solution using OpenAI API with OCR and prompt engineering for accurate text extraction and processing.",
    tech: ["OpenAI", "OCR", "Python", "Prompt Engineering"],
    links: []
  }
];

// Render projects
const grid = document.getElementById("projectsGrid");

function projectCard(p) {
  const techBadges = p.tech.map(t => `<span class="badge2">${t}</span>`).join("");
  const linkButtons = (p.links || []).map(l => {
    const cls = l.primary ? "pbtn primary" : "pbtn";
    return `<a class="${cls}" href="${l.href}" target="_blank" rel="noreferrer">${l.label}</a>`;
  }).join("");

  return `
    <div class="project">
      <div class="project-top">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="badges">${techBadges}</div>
      </div>
      <div class="project-bottom">
        ${linkButtons || `<span class="muted small">Links: add GitHub/Live demo when available</span>`}
      </div>
    </div>
  `;
}

grid.innerHTML = projects.map(projectCard).join("");

// Contact form (demo)
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusEl.textContent = "✅ Thanks! Your message is received. I’ll reply soon.";
  form.reset();
  setTimeout(() => (statusEl.textContent = ""), 4000);
});
