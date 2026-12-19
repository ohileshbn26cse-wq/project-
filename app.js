const skills = [
  "Writing", "Design", "Teaching", "Social media", "Video editing", "Photography",
  "Coding", "Languages", "Research", "Organization", "Math & science", "Cooking"
];

const ideas = [
  {
    id: "peer-tutoring",
    title: "Peer tutoring",
    icon: "✳",
    description: "Help a younger student get unstuck in a subject you already know.",
    skills: ["Teaching", "Math & science", "Languages", "Writing"],
    minHours: 2,
    maxHours: 8,
    cost: 0,
    rate: "$12–25 / hour",
    format: "Online or campus",
    firstWeek: ["Pick one subject you can explain confidently.", "Write a short intro and share it with a class group.", "Offer a 20-minute first session to find a good fit."]
  },
  {
    id: "proofreading",
    title: "Proofreading & polish",
    icon: "⌁",
    description: "Give essays, resumes, and presentations a careful second look.",
    skills: ["Writing", "Languages", "Research", "Organization"],
    minHours: 2,
    maxHours: 6,
    cost: 0,
    rate: "$10–22 / hour",
    format: "Online",
    firstWeek: ["Choose a type of document you know well.", "Make a before-and-after sample using your own writing.", "Ask a club or classmate if they need a proofread."]
  },
  {
    id: "social-content",
    title: "Social content for clubs",
    icon: "◉",
    description: "Make a few simple posts each week for a campus club or local group.",
    skills: ["Social media", "Design", "Writing", "Photography"],
    minHours: 3,
    maxHours: 7,
    cost: 0,
    rate: "$15–40 / small project",
    format: "Online or campus",
    firstWeek: ["Choose one club whose work you like.", "Draft three post ideas for an upcoming event.", "Offer a small, clearly scoped trial project."]
  },
  {
    id: "canva-design",
    title: "Quick-turnaround design",
    icon: "▧",
    description: "Create clean flyers, menus, or event graphics from free templates.",
    skills: ["Design", "Social media", "Organization", "Photography"],
    minHours: 2,
    maxHours: 6,
    cost: 0,
    rate: "$15–45 / small project",
    format: "Online",
    firstWeek: ["Build two sample designs with free tools.", "Pick a niche like event flyers or student society posts.", "Share your samples with one potential client."]
  },
  {
    id: "study-guides",
    title: "Study guides & note packs",
    icon: "▤",
    description: "Turn your own well-organized notes into useful revision resources.",
    skills: ["Writing", "Research", "Organization", "Teaching", "Math & science"],
    minHours: 2,
    maxHours: 5,
    cost: 0,
    rate: "$5–15 / resource",
    format: "Online or campus",
    firstWeek: ["Choose a class where you already have complete notes.", "Make one concise, original sample guide.", "Ask your instructor about sharing or selling materials first."]
  },
  {
    id: "video-editing",
    title: "Short-form video edits",
    icon: "▷",
    description: "Edit quick clips for student creators, clubs, or neighborhood shops.",
    skills: ["Video editing", "Social media", "Design", "Photography"],
    minHours: 3,
    maxHours: 8,
    cost: 0,
    rate: "$15–50 / short video",
    format: "Online",
    firstWeek: ["Edit a 15-second clip using footage you own.", "Put together a tiny portfolio of two styles.", "Offer one fixed-price edit with a clear revision limit."]
  },
  {
    id: "tech-help",
    title: "Friendly tech setup",
    icon: "⌘",
    description: "Help people set up everyday tools, devices, or simple websites.",
    skills: ["Coding", "Organization", "Teaching", "Design"],
    minHours: 2,
    maxHours: 6,
    cost: 0,
    rate: "$12–25 / hour",
    format: "Online or campus",
    firstWeek: ["List three tasks you can solve without paid software.", "Write a clear one-sentence service offer.", "Try a short setup session for someone you know."]
  },
  {
    id: "photo-gigs",
    title: "Campus event photos",
    icon: "◎",
    description: "Take candid event photos with a phone or camera you already own.",
    skills: ["Photography", "Social media", "Design"],
    minHours: 3,
    maxHours: 7,
    cost: 0,
    rate: "$20–60 / event",
    format: "Campus",
    firstWeek: ["Photograph a public event you're already attending.", "Select and edit a small set of your strongest images.", "Ask an organizer if they need coverage for one upcoming event."]
  },
  {
    id: "language-practice",
    title: "Conversation practice",
    icon: "“",
    description: "Host relaxed practice sessions for learners of a language you speak.",
    skills: ["Languages", "Teaching", "Writing"],
    minHours: 2,
    maxHours: 6,
    cost: 0,
    rate: "$10–20 / hour",
    format: "Online or campus",
    firstWeek: ["Choose a level and topic you feel comfortable supporting.", "Plan a friendly 30-minute conversation.", "Invite learners through a campus language group."]
  },
  {
    id: "spreadsheet-help",
    title: "Spreadsheet cleanup",
    icon: "▦",
    description: "Tidy up lists, trackers, and basic spreadsheets for busy groups.",
    skills: ["Organization", "Research", "Coding", "Math & science"],
    minHours: 2,
    maxHours: 5,
    cost: 0,
    rate: "$15–35 / small project",
    format: "Online",
    firstWeek: ["Make a sample tracker using fictional data.", "Choose one simple task, like formatting or sorting.", "Offer a fixed-scope cleanup to a student group."]
  }
];

const form = document.querySelector("#matcher-form");
const skillList = document.querySelector("#skill-list");
const hoursInput = document.querySelector("#hours");
const hoursValue = document.querySelector("#hours-value");
const budgetInput = document.querySelector("#budget");
const ideaGrid = document.querySelector("#idea-grid");
const resultCount = document.querySelector("#result-count");
const activeFilters = document.querySelector("#active-filters");

const selectedSkills = new Set(["Writing", "Design", "Social media"]);

function renderSkills() {
  skillList.innerHTML = skills.map((skill) => `
    <button class="skill-chip" type="button" aria-pressed="${selectedSkills.has(skill)}" data-skill="${skill}">
      ${skill}
    </button>
  `).join("");
}

function updateHours() {
  const hours = Number(hoursInput.value);
  hoursValue.innerHTML = `${hours} <span>${hours === 1 ? "hr" : "hrs"}</span>`;
  const percent = ((hours - Number(hoursInput.min)) / (Number(hoursInput.max) - Number(hoursInput.min))) * 100;
  hoursInput.style.background = `linear-gradient(to right, #9fc96b 0%, #9fc96b ${percent}%, #e8ece3 ${percent}%, #e8ece3 100%)`;
}

function createIdeaCard(idea, matchedSkills, score) {
  const card = document.createElement("article");
  card.className = "idea-card";
  card.innerHTML = `
    <div class="card-top">
      <span class="idea-icon" aria-hidden="true">${idea.icon}</span>
      <span class="fit-score">${score}% fit</span>
    </div>
    <h3>${idea.title}</h3>
    <p class="card-description">${idea.description}</p>
    <div class="matched-skills" aria-label="${matchedSkills.length ? "Matched skills" : "Suggested skill"}">
      ${(matchedSkills.length ? matchedSkills : [idea.skills[0]]).map((skill) =>
        `<span class="match-tag${matchedSkills.length ? "" : " neutral"}">${skill}</span>`
      ).join("")}
    </div>
    <div class="card-meta">
      <span><span class="meta-icon" aria-hidden="true">◷</span>${idea.minHours}–${idea.maxHours} hrs / week</span>
      <span><span class="meta-icon" aria-hidden="true">↗</span>${idea.format}</span>
      <span><span class="meta-icon" aria-hidden="true">◇</span>Starts at $${idea.cost}</span>
    </div>
    <div class="card-bottom">
      <div><div class="rate-label">Indicative beginner rate</div><div class="rate-value">${idea.rate}</div></div>
      <button class="plan-toggle" type="button" aria-expanded="false">Your first week +</button>
    </div>
    <div class="starter-plan" hidden>
      <h4>A low-pressure first week</h4>
      <ol>${idea.firstWeek.map((step) => `<li>${step}</li>`).join("")}</ol>
    </div>
  `;
  return card;
}

function renderMatches() {
  const hours = Number(hoursInput.value);
  const budget = Number(budgetInput.value);
  const chosenSkills = [...selectedSkills];
  const matched = ideas
    .filter((idea) => idea.minHours <= hours && idea.cost <= budget)
    .map((idea) => {
      const matchedSkills = idea.skills.filter((skill) => selectedSkills.has(skill));
      const skillScore = chosenSkills.length ? (matchedSkills.length / chosenSkills.length) * 70 : 25;
      const scheduleScore = hours >= idea.minHours && hours <= idea.maxHours ? 20 : 13;
      const lowCostScore = idea.cost === 0 ? 10 : Math.max(0, 10 - (idea.cost / Math.max(budget, 1)) * 5);
      return { idea, matchedSkills, score: Math.round(skillScore + scheduleScore + lowCostScore) };
    })
    .sort((a, b) => b.score - a.score || a.idea.title.localeCompare(b.idea.title))
    .slice(0, 6);

  resultCount.innerHTML = `${matched.length.toString().padStart(2, "0")} <span>${matched.length === 1 ? "idea" : "ideas"}</span>`;
  activeFilters.innerHTML = `
    <span class="filter-pill"><strong>${hours}</strong> ${hours === 1 ? "hour" : "hours"} / week</span>
    <span class="filter-pill">Budget <strong>$${budget}</strong></span>
    ${chosenSkills.length
      ? `<span class="filter-pill">${chosenSkills.length} ${chosenSkills.length === 1 ? "skill" : "skills"} selected</span>`
      : `<span class="filter-pill">Open to trying something new</span>`}
  `;

  if (!matched.length) {
    ideaGrid.innerHTML = `
      <div class="empty-state">
        <span aria-hidden="true">✳</span>
        <h3>A tiny tweak might open things up.</h3>
        <p>Try adding a free hour or two, or increasing your starter budget. Every idea here is designed to begin small.</p>
      </div>
    `;
    return;
  }

  ideaGrid.replaceChildren(...matched.map(({ idea, matchedSkills, score }) => createIdeaCard(idea, matchedSkills, score)));
}

skillList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-skill]");
  if (!button) return;
  const skill = button.dataset.skill;
  if (selectedSkills.has(skill)) selectedSkills.delete(skill);
  else selectedSkills.add(skill);
  button.setAttribute("aria-pressed", String(selectedSkills.has(skill)));
});

hoursInput.addEventListener("input", updateHours);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderMatches();
});

ideaGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".plan-toggle");
  if (!button) return;
  const plan = button.closest(".idea-card").querySelector(".starter-plan");
  const isExpanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isExpanded));
  button.textContent = isExpanded ? "Your first week +" : "Hide first week −";
  plan.hidden = isExpanded;
});

renderSkills();
updateHours();
renderMatches();
