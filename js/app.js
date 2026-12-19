const STORAGE_KEY = "solvdox_completed";
const REWARD_EMAIL = "Dmgamer03052008@gmail.com";
const YOUTUBE_URL = "https://youtube.com/@solvdox?si=qPT23Blwm-SbMiYi";

const TASKS = [
  { id: 1, title: "PollPe Partner App", desc: "Open PollPe, install it on your device, and complete the starter step.", url: "https://pollpe.app", waitSec: 5 },
  { id: 2, title: "CashPanda Partner App", desc: "Explore CashPanda and keep the screenshot ready for review.", url: "https://play.google.com/store", waitSec: 5 },
  { id: 3, title: "ProRewards Partner App", desc: "Open ProRewards and check available daily tasks.", url: "https://play.google.com/store", waitSec: 5 },
  { id: 4, title: "mRewards Partner App", desc: "Visit mRewards and complete your profile check.", url: "https://play.google.com/store", waitSec: 5 },
  { id: 5, title: "STAN Partner App", desc: "Open STAN and explore the rewards section.", url: "https://play.google.com/store", waitSec: 5 },
  { id: 6, title: "CashRocket Partner App", desc: "Visit CashRocket and verify app availability.", url: "https://play.google.com/store", waitSec: 5 },
  { id: 7, title: "GReward Partner App", desc: "Open GReward and review the reward options.", url: "https://play.google.com/store", waitSec: 5 },
  { id: 8, title: "Subscribe to SolvDox on YouTube", desc: "Subscribe to the official @solvdox YouTube channel and take a screenshot.", url: YOUTUBE_URL, waitSec: 5 },
  { id: 9, title: "Confirm Fair-Play Policy", desc: "Confirm that you have completed genuine tasks without duplicates.", url: null, waitSec: 3 },
  { id: 10, title: "Unlock Reward Vault", desc: "Final check to unlock your pre-filled Gmail claim modal.", url: null, waitSec: 3 }
];

let completed = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
}

function updateProgressUI() {
  const count = completed.size;
  const pct = (count / TASKS.length) * 100;

  document.getElementById("nav-progress").textContent = `${count}/${TASKS.length}`;
  document.getElementById("home-progress-text").textContent = `${count} / ${TASKS.length} Completed`;
  document.getElementById("home-progress-fill").style.width = `${pct}%`;
  document.getElementById("tasks-progress-badge").textContent = `${count} / ${TASKS.length} Completed`;
  document.getElementById("tasks-progress-fill").style.width = `${pct}%`;

  const claimBtn = document.getElementById("open-claim-btn");
  const title = document.getElementById("claim-banner-title");
  const desc = document.getElementById("claim-banner-desc");

  if (count === TASKS.length) {
    claimBtn.disabled = false;
    title.textContent = "Vault Unlocked! (10/10)";
    desc.textContent = "All tasks completed. Open Gmail to submit your screenshot and claim your reward.";
  } else {
    claimBtn.disabled = true;
    title.textContent = `Vault Locked (${count}/${TASKS.length})`;
    desc.textContent = "Complete all 10 tasks above to unlock the Gmail claim modal.";
  }
}

function renderTasks() {
  const container = document.getElementById("tasks-list");
  container.innerHTML = "";

  TASKS.forEach((task) => {
    const isDone = completed.has(task.id);
    const card = document.createElement("div");
    card.className = `task-card${isDone ? " done" : ""}`;
    card.innerHTML = `
      <div class="task-top">
        <span>TASK #${String(task.id).padStart(2, "0")}</span>
        <span class="task-status">${isDone ? "Completed" : "Pending"}</span>
      </div>
      <h3>${task.title}</h3>
      <p>${task.desc}</p>
      <button class="btn ${isDone ? "btn-secondary" : "btn-primary"} full-width" data-task-id="${task.id}" ${isDone ? "disabled" : ""}>
        ${isDone ? "Verified ✓" : (task.url ? "Open & Verify Task" : "Confirm Step")}
      </button>
    `;

    const btn = card.querySelector("button");
    btn.addEventListener("click", () => startTask(task, btn));
    container.appendChild(card);
  });
}

function startTask(task, btn) {
  if (task.url) {
    window.open(task.url, "_blank", "noopener");
  }
  btn.disabled = true;
  let remaining = task.waitSec;
  btn.textContent = `Verifying (${remaining}s)...`;

  const timer = setInterval(() => {
    remaining -= 1;
    if (remaining > 0) {
      btn.textContent = `Verifying (${remaining}s)...`;
    } else {
      clearInterval(timer);
      completed.add(task.id);
      saveProgress();
      renderTasks();
      updateProgressUI();
    }
  }, 1000);
}

function updateGmailLink() {
  const platform = document.getElementById("platform-select").value;
  const subject = encodeURIComponent(`SolvDox Reward Claim - ${platform}`);
  const body = encodeURIComponent(
    `Hello SolvDox Team,

I have completed all 10 tasks on SolvDox.
Preferred Reward: ${platform}

Please find my completion screenshot attached.

Thank you!`
  );
  document.getElementById("gmail-compose-link").href =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(REWARD_EMAIL)}&su=${subject}&body=${body}`;
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.getElementById("start-challenge-btn").addEventListener("click", () => switchTab("tasks"));
document.getElementById("continue-tasks-btn").addEventListener("click", () => switchTab("tasks"));
document.getElementById("open-claim-preview-btn").addEventListener("click", () => {
  updateGmailLink();
  document.getElementById("claim-modal").classList.add("open");
});

document.getElementById("open-claim-btn").addEventListener("click", () => {
  updateGmailLink();
  document.getElementById("claim-modal").classList.add("open");
});

document.getElementById("close-modal-btn").addEventListener("click", () => {
  document.getElementById("claim-modal").classList.remove("open");
});

document.getElementById("platform-select").addEventListener("change", updateGmailLink);

document.getElementById("copy-email-btn").addEventListener("click", async () => {
  await navigator.clipboard.writeText(REWARD_EMAIL);
  const btn = document.getElementById("copy-email-btn");
  btn.textContent = "Copied!";
  setTimeout(() => (btn.textContent = "Copy Email"), 1500);
});

document.getElementById("reset-progress-btn").addEventListener("click", () => {
  completed.clear();
  saveProgress();
  renderTasks();
  updateProgressUI();
});

renderTasks();
updateProgressUI();
updateGmailLink();
