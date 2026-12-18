/* =========================================================
   SolvDox Interactive Task, Link Update & Gmail Claim Logic
   ========================================================= */

// Your Gmail address where users send their completed-task screenshot
const REWARD_GMAIL = "Dmgamer03052008@gmail.com";

// Default URLs for App Tasks #1-#7 and Task #8 (Subscribe Channel SolvDox)
const DEFAULT_TASK_URLS = {
  1: "https://pollpe.app/r/SANJAY317",
  2: "https://play.google.com/store/apps/details?id=com.rayole.cashpanda2&referrer=h09RhY",
  3: "https://play.google.com/store/apps/details?id=io.prorewards.twa&pcampaignid=web_share",
  4: "https://mrewards.app/?uid=Wb1XzWb2My",
  5: "https://getstan.page.link/RvGTvEr7j3ZzmTmz6",
  6: "https://play.google.com/store/apps/details?id=com.rayole.cashrocket2&referrer=Gfpis8",
  7: "https://greward.net/invite/GR8D2AF5",
  8: "https://www.youtube.com/@SolvDox"
};

let savedTaskUrls = JSON.parse(localStorage.getItem("solvdox_custom_urls") || "{}");

function getTaskUrl(taskId) {
  return savedTaskUrls[taskId] || DEFAULT_TASK_URLS[taskId];
}

// List of 10 Tasks
const TASKS = [
  {
    id: 1,
    title: "Explore PollPe App (App Task #1)",
    desc: "Click the link to visit PollPe and complete your 1st app task.",
    type: "link",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 2,
    title: "Explore CashPanda App (App Task #2)",
    desc: "Click the link to open CashPanda on Google Play and complete your 2nd app task.",
    type: "link",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 3,
    title: "Explore ProRewards App (App Task #3)",
    desc: "Click the link to open ProRewards on Google Play and complete your 3rd app task.",
    type: "link",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 4,
    title: "Explore mRewards App (App Task #4)",
    desc: "Click the link to open mRewards and complete your 4th app task.",
    type: "link",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 5,
    title: "Explore STAN App (App Task #5)",
    desc: "Click the link to open STAN and complete your 5th app task.",
    type: "link",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 6,
    title: "Explore CashRocket App (App Task #6)",
    desc: "Click the link to open CashRocket on Google Play and complete your 6th app task.",
    type: "link",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 7,
    title: "Explore GReward App (App Task #7)",
    desc: "Click the link to open GReward and complete your 7th app task.",
    type: "link",
    buttonText: "Open App Link ↗",
    featured: true
  },
  {
    id: 8,
    title: "Subscribe Channel SolvDox (Task #8)",
    desc: "Open the official SolvDox channel, subscribe, and wait 5 seconds to verify.",
    type: "subscribe",
    buttonText: "Subscribe SolvDox ↗",
    featured: true
  },
  {
    id: 9,
    title: "Confirm Fair-Play Policy",
    desc: "Agree to one free redeem code per completed 10-task run.",
    type: "instant"
  },
  {
    id: 10,
    title: "Final Vault Unlock Check",
    desc: "Verify all previous steps and prepare your Gmail reward claim.",
    type: "instant"
  }
];

let completedIds = JSON.parse(localStorage.getItem("solvdox_completed") || "[]");

const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");
const tabLinks = document.querySelectorAll("[data-tab-link]");
const taskListContainer = document.getElementById("taskListContainer");
const linkUpdateFormList = document.getElementById("linkUpdateFormList");
const saveLinksBtn = document.getElementById("saveLinksBtn");
const resetDefaultLinksBtn = document.getElementById("resetDefaultLinksBtn");
const linkUpdateStatus = document.getElementById("linkUpdateStatus");
const claimRewardBtn = document.getElementById("claimRewardBtn");
const resetTasksBtn = document.getElementById("resetTasksBtn");
const rewardModal = document.getElementById("rewardModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const supportGmailText = document.getElementById("supportGmailText");
const inlineGmailRef = document.getElementById("inlineGmailRef");
const copyGmailBtn = document.getElementById("copyGmailBtn");
const platformSelect = document.getElementById("platformSelect");
const composeGmailLink = document.getElementById("composeGmailLink");
const copyFeedback = document.getElementById("copyFeedback");

supportGmailText.textContent = REWARD_GMAIL;
inlineGmailRef.textContent = REWARD_GMAIL;

function updateGmailComposeUrl() {
  const platform = platformSelect.value;
  const subject = encodeURIComponent(`SolvDox 10 Tasks Completed Screenshot — ${platform}`);
  const body = encodeURIComponent(
    `Hello SolvDox Team,\n\nI have completed all 10 tasks (including subscribing to Channel SolvDox) and attached my screenshot.\nPreferred Reward Platform: ${platform}\n\nPlease send my redeem code to this Gmail within 3–5 hours.\n\nThank you!`
  );
  composeGmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(REWARD_GMAIL)}&su=${subject}&body=${body}`;
}

updateGmailComposeUrl();

function switchTab(tabName) {
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

tabLinks.forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    switchTab(el.dataset.tabLink);
  });
});

function completeTask(id) {
  if (!completedIds.includes(id)) {
    completedIds.push(id);
    localStorage.setItem("solvdox_completed", JSON.stringify(completedIds));
  }
  updateProgressUI();
  renderTasks();

  if (completedIds.length === TASKS.length) {
    openRewardModal();
  }
}

function updateProgressUI() {
  const count = completedIds.length;
  const total = TASKS.length;
  const pct = Math.round((count / total) * 100);

  document.getElementById("navProgressBadge").textContent = `${count}/${total}`;
  document.getElementById("homeProgressText").textContent = `${count} / ${total} Completed`;
  document.getElementById("homeProgressBar").style.width = `${pct}%`;
  document.getElementById("taskProgressLabel").textContent = `${pct}% (${count} of ${total} Tasks Done)`;
  document.getElementById("taskProgressBar").style.width = `${pct}%`;

  if (count === total) {
    claimRewardBtn.disabled = false;
    claimRewardBtn.textContent = "🎉 Claim Redeem Code via Gmail";
  } else {
    claimRewardBtn.disabled = true;
    claimRewardBtn.innerHTML = `🔒 Claim Redeem Code (<span id="btnCount">${count}</span>/${total})`;
  }
}

function renderTasks() {
  taskListContainer.innerHTML = "";

  TASKS.forEach((task) => {
    const isDone = completedIds.includes(task.id);
    const card = document.createElement("div");
    card.className = `task-card ${task.featured ? "featured" : ""} ${isDone ? "done" : ""}`;

    const info = document.createElement("div");
    info.className = "task-info";
    info.innerHTML = `
      <div class="task-num">${isDone ? "✓" : task.id}</div>
      <div>
        <div class="task-title">${task.title}</div>
        <div class="task-desc">${task.desc}</div>
      </div>
    `;

    const action = document.createElement("div");
    action.className = "task-action";

    if (isDone) {
      action.innerHTML = `<span class="status-done">✓ Completed</span>`;
    } else if (task.type === "link" || task.type === "subscribe") {
      const linkBtn = document.createElement("a");
      linkBtn.href = getTaskUrl(task.id);
      linkBtn.target = "_blank";
      linkBtn.rel = "noopener noreferrer";
      linkBtn.className = task.type === "subscribe" ? "btn btn-youtube btn-sm" : "btn btn-primary btn-sm";
      linkBtn.textContent = task.buttonText || "Open App Link ↗";
      linkBtn.addEventListener("click", () => {
        linkBtn.style.pointerEvents = "none";
        linkBtn.style.opacity = "0.75";
        let sec = 5;
        linkBtn.textContent = `Verifying (${sec}s)...`;
        const timer = setInterval(() => {
          sec--;
          if (sec > 0) {
            linkBtn.textContent = `Verifying (${sec}s)...`;
          } else {
            clearInterval(timer);
            completeTask(task.id);
          }
        }, 1000);
      });
      action.appendChild(linkBtn);
    } else {
      const btn = document.createElement("button");
      btn.className = "btn btn-primary btn-sm";
      btn.textContent = "Complete Task";
      btn.onclick = () => completeTask(task.id);
      action.appendChild(btn);
    }

    card.append(info, action);
    taskListContainer.appendChild(card);
  });
}

function renderLinkUpdateSection() {
  linkUpdateFormList.innerHTML = "";
  const linkTasks = TASKS.filter((t) => t.type === "link" || t.type === "subscribe");

  linkTasks.forEach((task) => {
    const row = document.createElement("div");
    row.className = "link-update-row";

    const label = document.createElement("div");
    label.className = "link-update-label";
    label.innerHTML = `Task #${task.id}<span>${task.title}</span>`;

    const input = document.createElement("input");
    input.type = "url";
    input.className = "link-update-input";
    input.dataset.taskId = task.id;
    input.value = getTaskUrl(task.id);
    input.placeholder = "https://...";

    const updateOneBtn = document.createElement("button");
    updateOneBtn.type = "button";
    updateOneBtn.className = "btn btn-outline btn-sm";
    updateOneBtn.textContent = "Update";
    updateOneBtn.addEventListener("click", () => {
      const val = input.value.trim();
      if (!val) return;
      savedTaskUrls[task.id] = val;
      localStorage.setItem("solvdox_custom_urls", JSON.stringify(savedTaskUrls));
      renderTasks();
      linkUpdateStatus.textContent = `✓ Updated Task #${task.id} link!`;
    });

    row.append(label, input, updateOneBtn);
    linkUpdateFormList.appendChild(row);
  });
}

saveLinksBtn.addEventListener("click", () => {
  const inputs = linkUpdateFormList.querySelectorAll(".link-update-input");
  inputs.forEach((inp) => {
    const id = inp.dataset.taskId;
    const val = inp.value.trim();
    if (val) {
      savedTaskUrls[id] = val;
    }
  });
  localStorage.setItem("solvdox_custom_urls", JSON.stringify(savedTaskUrls));
  renderTasks();
  linkUpdateStatus.textContent = "✓ All links saved and updated across the website!";
});

resetDefaultLinksBtn.addEventListener("click", () => {
  savedTaskUrls = {};
  localStorage.removeItem("solvdox_custom_urls");
  renderLinkUpdateSection();
  renderTasks();
  linkUpdateStatus.textContent = "✓ Restored all default SolvDox and partner app links.";
});

function openRewardModal() {
  updateGmailComposeUrl();
  copyFeedback.textContent = "";
  rewardModal.classList.remove("hidden");
}

claimRewardBtn.addEventListener("click", openRewardModal);
closeModalBtn.addEventListener("click", () => rewardModal.classList.add("hidden"));
platformSelect.addEventListener("change", () => {
  updateGmailComposeUrl();
  copyFeedback.textContent = "";
});

copyGmailBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(REWARD_GMAIL);
    copyFeedback.textContent = `✓ Copied ${REWARD_GMAIL} to clipboard!`;
  } catch {
    copyFeedback.textContent = `Send your screenshot to ${REWARD_GMAIL}`;
  }
});

resetTasksBtn.addEventListener("click", () => {
  completedIds = [];
  localStorage.removeItem("solvdox_completed");
  updateProgressUI();
  renderTasks();
});

updateProgressUI();
renderTasks();
renderLinkUpdateSection();
