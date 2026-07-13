const commands = {
  whoami: [
    "$ whoami",
    "Christian Camilo Urcuqui Lopez",
    "CyberAI researcher, AI security practitioner, speaker, author.",
    "ORCID: 0000-0002-4627-1477"
  ],
  stack: [
    "$ cat focus.stack",
    "ai_security=enabled",
    "adversarial_ml=enabled",
    "llm_threat_modelling=enabled",
    "agentic_ai_security=enabled",
    "multi_agent_mcp=enabled",
    "responsible_ai=enabled",
    "threat_detection=enabled"
  ],
  impact: [
    "$ ./impact --summary",
    "Senior Data Scientist / Content Engineer at TryHackMe",
    "AI security work across Alethea, Cisco, Globant, Lumu, Quantil, and Icesi",
    "DEF CON, Ekoparty, DragonJARCON, BSides, PyCon, InfoSec Jupyterthon speaker",
    "Best Talk - AI Resilience Hub, Ekoparty 2025",
    "Books: 3 cybersecurity titles with Editorial ICESI",
    "Projects: GhostfaceFuzzer, SpamShieldAI, MCP agents, ORION, Ciberseguridad notebooks"
  ]
};

const terminalOutput = document.querySelector("#terminal-output");
const commandButtons = document.querySelectorAll(".command-button");
const filterButtons = document.querySelectorAll(".filter-button");
const publications = document.querySelectorAll(".publication-card");
const timelineItems = document.querySelectorAll(".timeline-item");
let typingTimer = 0;

function typeCommand(command) {
  const lines = commands[command] || commands.whoami;
  window.clearTimeout(typingTimer);
  terminalOutput.textContent = "";
  let lineIndex = 0;
  let charIndex = 0;

  function tick() {
    if (lineIndex >= lines.length) return;

    terminalOutput.textContent += lines[lineIndex][charIndex] || "";
    charIndex += 1;

    if (charIndex > lines[lineIndex].length) {
      terminalOutput.textContent += "\n";
      lineIndex += 1;
      charIndex = 0;
    }

    typingTimer = window.setTimeout(tick, 18);
  }

  tick();
}

commandButtons.forEach((button) => {
  button.addEventListener("click", () => {
    commandButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    typeCommand(button.dataset.command);
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    publications.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.topic !== filter;
    });
  });
});

timelineItems.forEach((item) => {
  item.addEventListener("click", () => {
    timelineItems.forEach((entry) => entry.classList.remove("is-open"));
    item.classList.add("is-open");
  });
});

function startMatrix() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.querySelector("#matrix");
  const context = canvas.getContext("2d");
  const glyphs = "01{}[]<>/\\#$%&@ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let columns = [];

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    columns = Array.from({ length: Math.ceil(window.innerWidth / 18) }, () => 0);
  }

  function draw() {
    context.fillStyle = "rgba(5, 8, 7, 0.12)";
    context.fillRect(0, 0, window.innerWidth, window.innerHeight);
    context.fillStyle = "#3dff91";
    context.font = "14px monospace";

    columns.forEach((y, index) => {
      const text = glyphs[Math.floor(Math.random() * glyphs.length)];
      const x = index * 18;
      context.fillText(text, x, y);
      columns[index] = y > window.innerHeight + Math.random() * 10000 ? 0 : y + 18;
    });

    window.requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

typeCommand("whoami");
startMatrix();
