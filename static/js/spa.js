// ---------- tiny spa router ----------
const main = document.getElementById('spa-root');

// Projects reference with detailed descriptions
const projectsMap = {
  "Change Risk Assessment (CRA)": {
    description: "Correlated CI and assignment-group data with historical change/incident evidence using BM25/TF-IDF and relevance filters to produce evidence-based risk and readiness analysis for SME review.",
    skills: ["LangGraph", "RAG", "BM25", "TF-IDF", "Rank Fusion", "ServiceNow", "GLPI", "Python"]
  },
  "Auto Incident Remediation": {
    description: "Multi-customer flow where Azure Monitor alerts trigger a Logic App, open an ITSM incident and call a Function App for diagnosis, with HITL approval, agent-applied remediation and automated documentation.",
    skills: ["Azure Monitor", "Logic Apps", "Function Apps", "ServiceNow", "LangGraph", "HITL", "Python"]
  },
  "Incident Investigation and RCA Orchestrator": {
    description: "Correlated incident history, change links and resolution evidence with ServiceNow/GLPI, Bridge MCP and LangGraph, using HITL gates, read-only Ansible diagnostics and checkpoint pause/resume.",
    skills: ["LangGraph", "Bridge MCP", "ServiceNow", "GLPI", "Ansible", "RCA", "SQLite"]
  },
  "GCP Incident-Triage Agent": {
    description: "Integrated Compute Engine with LangGraph and Microsoft Teams HITL for VM triage, resolving zone/region routing, API gateway and deployment-image failures.",
    skills: ["GCP", "Compute Engine", "LangGraph", "Teams Adaptive Cards", "REST APIs", "Kubernetes"]
  },
  "Endpoint Intelligence": {
    description: "Combined endpoint signals with CVE and end-of-life evidence to generate LLM impact narratives and regression-tested recommendation cards for actionable insights.",
    skills: ["Python", "LLM", "CVE", "EOL", "Elasticsearch", "RAG", "Regression Testing"]
  },
  "Data Platform and Dashboards": {
    description: "Created Elasticsearch-backed ETL and reporting for inventory, resiliency, service quality and operations, tracing GitHub YAML loader metadata into PostgreSQL and Trino-compatible references.",
    skills: ["Python", "pandas", "SQL", "Trino", "Elasticsearch", "PostgreSQL", "YAML", "FastAPI"]
  }
};

const skillDetails = {
  "LangGraph": "Building stateful multi-agent systems with conditional routing, checkpoints and human approval gates.",
  "Agentic AI": "Designing and deploying integrated agents grounded in enterprise evidence and scoped tool contracts.",
  "LLMs": "Applying language models to evidence-grounded recommendations, impact narratives and operational workflows.",
  "LangChain": "Building context-aware applications by chaining LLM calls and integrating external tools.",
  "RAG": "Implementing Retrieval-Augmented Generation to ground LLM responses in enterprise data such as incident history, changes and runbooks.",
  "BM25": "Using lexical retrieval and relevance scoring over historical change and incident evidence.",
  "TF-IDF": "Applying term-frequency/inverse-document-frequency weighting for correlation and retrieval.",
  "Rank Fusion": "Combining retrieval signals to improve evidence quality for agent recommendations.",
  "MCP": "Connecting LLM applications to external tools and enterprise systems through Model Context Protocol integrations.",
  "Bridge MCP": "Bridging ServiceNow/GLPI evidence and diagnostics into LangGraph agent workflows.",
  "HITL": "Keeping humans in the loop for sensitive recommendations and remediation steps.",
  "ReAct": "Designing reasoning-and-acting agent loops with tool calls and observable intermediate steps.",
  "Agent Memory": "Using scoped long-term and short-term memory as advisory context for agent workflows.",
  "LLM Output Validation": "Validating model output against evidence, schemas and release gates before use.",
  "Python": "Extensive experience in Python for agent workflows, data analysis, backend development and automation.",
  "SQL": "Proficient in writing complex SQL queries for data extraction, manipulation and analytics.",
  "Elasticsearch": "Designing schemas and using Elasticsearch for distributed search, indexing and analytics of large datasets.",
  "Trino": "Working with Trino-compatible references for distributed query and catalog workflows.",
  "PostgreSQL": "Modeling and querying relational data for operational reporting and metadata catalogs.",
  "pgvector": "Using vector storage patterns for retrieval-oriented agent data.",
  "FastAPI": "Building REST APIs that expose data and agent capabilities to integrated workflows.",
  "pandas": "Using pandas for ETL, validation and analysis of operational datasets.",
  "ETL Pipelines": "Designing and maintaining Extract, Transform, Load (ETL) pipelines to reduce manual processing.",
  "Data Modeling": "Structuring schemas for operational databases to ensure robust efficiency.",
  "Docker": "Containerizing applications using Docker and docker-compose for production-ready deployments.",
  "Kubernetes": "Orchestrating containerized services and validating deployment readiness.",
  "CI/CD": "Building regression-gated delivery pipelines with repeatable validation and release checks.",
  "Checkpointing": "Persisting agent state so workflows can pause, resume and recover safely.",
  "Retry/Backoff": "Applying retry with jitter and deterministic fallbacks for production reliability.",
  "Tenant-Scoped Access": "Enforcing data boundaries and scoped access across multi-customer workflows.",
  "RCA": "Investigating incident evidence and producing structured root cause analysis.",
  "ServiceNow": "Managing ITSM workflows, incident tracking, and resolution tracking within ServiceNow.",
  "GLPI": "Working with GLPI as a source of service-management evidence for agents and reporting.",
  "Teams Adaptive Cards": "Building interactive approval and notification cards for Microsoft Teams workflows.",
  "Azure Monitor": "Using Azure Monitor alerts as triggers for automated incident diagnosis workflows.",
  "Logic Apps": "Orchestrating alert-to-ticket-to-diagnosis flows with Azure Logic Apps.",
  "Function Apps": "Running diagnosis and automation steps as serverless functions.",
  "GCP": "Working with Google Cloud Compute Engine for incident triage and VM diagnostics.",
  "Git/GitHub": "Using Git version control systems to collaborate efficiently in team environments and manage source code.",
  "Agile/Scrum": "Participating in agile delivery ceremonies to ship customer-facing capabilities incrementally."
};

// Helper function to get projects using a specific skill
function getProjectsForSkill(skillName) {
  const projects = [];
  for (const [projectName, projectData] of Object.entries(projectsMap)) {
    if (projectData.skills.includes(skillName)) {
      projects.push({ name: projectName, description: projectData.description });
    }
  }
  return projects;
}

document.addEventListener('click', e => {
  // 1. Skill Modal Open
  if (e.target.closest('.skill-interactive')) {
    const skillName = e.target.closest('.skill-interactive').getAttribute('data-skill');
    const modal = document.getElementById('skillModal');

    if (skillDetails[skillName]) {
      document.getElementById('modalTitle').textContent = skillName;

      let modalHTML = '<p style="margin-bottom: 1rem;">' + skillDetails[skillName] + '</p>';

      const projects = getProjectsForSkill(skillName);
      if (projects.length > 0) {
        modalHTML += '<h4 style="margin-top: 1.5rem; margin-bottom: 0.5rem; color: var(--gold);">Projects using this skill:</h4>';
        projects.forEach(project => {
          modalHTML += '<div style="background: var(--card-bg); padding: 0.8rem; border-radius: 0.5rem; margin-bottom: 0.8rem; border-left: 3px solid var(--gold);">';
          modalHTML += '<h5 style="margin: 0 0 0.5rem 0;">' + project.name + '</h5>';
          modalHTML += '<p style="margin: 0; font-size: 0.9rem; color: var(--fg-dim);">' + project.description + '</p>';
          modalHTML += '</div>';
        });
      } else {
        modalHTML += '<p style="margin-top: 1rem; font-size: 0.9rem; color: var(--fg-dim);">This skill is foundational and supports multiple projects.</p>';
      }

      document.getElementById('modalDesc').innerHTML = modalHTML;
      modal.classList.add('active');
    }
  }

  // 2. Skill Modal Close
  if (e.target.closest('#closeModal') || e.target.classList.contains('modal-overlay')) {
    document.getElementById('skillModal').classList.remove('active');
  }

  // Toggle Interactive Cards
  if (e.target.closest('.interactive-card')) {
    const card = e.target.closest('.interactive-card');
    // If clicking inside the content (e.g. a link), don't toggle if we strictly want that.
    // But here we want the whole card to toggle.

    // Close others (optional - straightforward is to just toggle current)
    // Remove 'active' from siblings? Let's keep it simple: toggle current.

    card.classList.toggle('active');

    const btn = card.querySelector('.toggle-btn');
    if (btn) {
      if (card.classList.contains('active')) {
        btn.innerHTML = '<i class="fa-solid fa-chevron-down"></i> Hide Details';
      } else {
        btn.innerHTML = '<i class="fa-solid fa-chevron-down"></i> Show Details';
      }
    }
  }

  // SPA Navigation
  const link = e.target.closest('a[data-link]');
  if (!link) return;
  e.preventDefault();
  navigate(link.href);
});

async function navigate(url) {
  main.classList.add('spa-out');
  await delay(300);
  const html = await (await fetch(url)).text();
  const newMain = new DOMParser().parseFromString(html, 'text/html').querySelector('#spa-root').innerHTML;
  main.innerHTML = newMain;
  main.classList.remove('spa-out');
  main.classList.add('spa-in');
  window.history.pushState(null, null, url);
  document.title = new DOMParser().parseFromString(html, 'text/html').title;
}
window.addEventListener('popstate', () => navigate(location.pathname));

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

// ---------- dark-mode toggle ----------
const html = document.documentElement;
const toggle = document.createElement('i');
toggle.className = 'fa-solid fa-circle-half-stroke theme-toggle';
toggle.style.marginLeft = '1rem'; toggle.style.cursor = 'pointer';
document.querySelector('.navbar').appendChild(toggle);

toggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});
(function () {
  const saved = localStorage.getItem('theme');
  if (saved) html.setAttribute('data-theme', saved);
})();

// ---------- mobile nav ----------
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));

/*  NEW  */
document.querySelectorAll('.nav-links a[data-link]').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('active'))
);

// ----- footer year -----
document.getElementById('year').textContent = new Date().getFullYear();

// ----- Modal handling -----
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('active');
}
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}

const contactBtn = document.getElementById('contact-float');
if (contactBtn) {
  contactBtn.addEventListener('click', () => openModal('contact-modal'));
}
const contactClose = document.getElementById('contact-close');
if (contactClose) {
  contactClose.addEventListener('click', () => closeModal('contact-modal'));
}

const resumeBtn = document.getElementById('resume-btn');
if (resumeBtn) {
  resumeBtn.addEventListener('click', () => openModal('resume-modal'));
}
const resumeClose = document.getElementById('resume-close');
if (resumeClose) {
  resumeClose.addEventListener('click', () => closeModal('resume-modal'));
}

const resumeViewBtn = document.getElementById('resume-view-btn');
const resumeDownloadBtn = document.getElementById('resume-download-btn');
const resumeViewPanel = document.getElementById('resume-view-panel');
const resumeDownloadPanel = document.getElementById('resume-download-panel');

function setResumeMode(mode) {
  if (!resumeViewBtn || !resumeDownloadBtn || !resumeViewPanel || !resumeDownloadPanel) return;
  const isView = mode === 'view';
  resumeViewBtn.classList.toggle('active', isView);
  resumeDownloadBtn.classList.toggle('active', !isView);
  resumeViewPanel.classList.toggle('active', isView);
  resumeDownloadPanel.classList.toggle('active', !isView);
}

if (resumeViewBtn) resumeViewBtn.addEventListener('click', () => setResumeMode('view'));
if (resumeDownloadBtn) resumeDownloadBtn.addEventListener('click', () => setResumeMode('download'));

function triggerResumeDownload() {
  const link = document.createElement('a');
  link.href = window.resumeUrl || '/static/docs/SubramanyaResume.pdf';
  link.download = window.resumeFilename || 'SubramanyaResume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

const resumeDownloadDirect = document.getElementById('resume-download-direct');
if (resumeDownloadDirect) {
  resumeDownloadDirect.addEventListener('click', triggerResumeDownload);
}
const resumeDownload = document.getElementById('resume-download');
if (resumeDownload) {
  resumeDownload.addEventListener('click', triggerResumeDownload);
}

// Close modals when clicking overlay
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
    }
  });
});


