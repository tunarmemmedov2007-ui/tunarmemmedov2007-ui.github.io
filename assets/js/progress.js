/*--------------------------------------------------------------
# LW12: Interactive user competency progress module
--------------------------------------------------------------*/

// Task 1a-1c: the same 7 skills as in LW10 (total 360 XP)
const defaultSkills = [
  { id: 1, name: "Deep Learning (PyTorch)", status: "Planned", xp: 70 },
  { id: 2, name: "Big Data Processing", status: "Planned", xp: 60 },
  { id: 3, name: "Machine Learning (scikit-learn)", status: "In Progress", xp: 50 },
  { id: 4, name: "SQL Databases", status: "In Progress", xp: 40 },
  { id: 5, name: "Python Programming", status: "Completed", xp: 45 },
  { id: 6, name: "Data Analysis (pandas)", status: "Completed", xp: 55 },
  { id: 7, name: "Data Visualization", status: "Completed", xp: 40 }
];

const statuses = ["Planned", "In Progress", "Completed"];

// Complementary: Local Storage key
const storageKey = "tunarSkillStatuses";

// Complementary 1b, 1c: loads saved statuses, or uses the default ones
function loadSkills() {
  // A copy of the default skills, so the original array stays unchanged
  const list = defaultSkills.map(function (skill) {
    return { id: skill.id, name: skill.name, status: skill.status, xp: skill.xp };
  });

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));

    if (Array.isArray(saved)) {
      saved.forEach(function (item) {
        const skill = list.find(function (s) {
          return s.id === item.id;
        });
        if (skill && statuses.includes(item.status)) {
          skill.status = item.status;
        }
      });
    }
  } catch (error) {
    // Nothing saved or the data is broken: the default statuses stay
  }

  return list;
}

// Complementary 1a: saves the current statuses
function saveSkills() {
  const data = skills.map(function (skill) {
    return { id: skill.id, status: skill.status };
  });

  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch (error) {
    // Local Storage is not available, the module still works without it
  }
}

const skills = loadSkills();

// Each status has its own column (the ids in progress.html)
const columnIds = {
  "Planned": "planned",
  "In Progress": "in-progress",
  "Completed": "completed"
};

// Task 3b: level and rank table from LW10
const levels = [
  { level: 1, min: 0, next: 50, rank: "Beginner" },
  { level: 2, min: 50, next: 150, rank: "Trainee" },
  { level: 3, min: 150, next: 300, rank: "Specialist" },
  { level: 4, min: 300, next: null, rank: "Professional" }
];

// Function 1: creates one skill card (Task 1d, 1e, 2a)
function createSkillCard(skill) {
  const card = document.createElement("div");
  card.className = "pm-card";

  const title = document.createElement("h5");
  title.textContent = skill.name;

  const footer = document.createElement("div");
  footer.className = "pm-card-footer";

  // Drop-down list for changing the status
  const select = document.createElement("select");
  select.className = "pm-status-select";
  select.setAttribute("aria-label", "Status of " + skill.name);

  statuses.forEach(function (status) {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    if (status === skill.status) {
      option.selected = true;
    }
    select.appendChild(option);
  });

  select.addEventListener("change", function () {
    changeSkillStatus(skill.id, select.value);
  });

  const xp = document.createElement("span");
  xp.className = "pm-xp-value";
  xp.textContent = skill.xp + " XP";

  footer.appendChild(select);
  footer.appendChild(xp);
  card.appendChild(title);
  card.appendChild(footer);

  return card;
}

// Function 2: puts every card into the column of its status (Task 1d)
function renderBoard() {
  statuses.forEach(function (status) {
    const id = columnIds[status];
    const list = document.getElementById(id + "-list");
    const count = document.getElementById(id + "-count");
    const skillsInColumn = skills.filter(function (skill) {
      return skill.status === status;
    });

    list.innerHTML = "";
    skillsInColumn.forEach(function (skill) {
      list.appendChild(createSkillCard(skill));
    });

    count.textContent = skillsInColumn.length + (skillsInColumn.length === 1 ? " skill" : " skills");
  });
}

// Function 3: total XP only from completed skills (Task 2c, 2d, 3a)
function calculateTotalXP() {
  return skills
    .filter(function (skill) {
      return skill.status === "Completed";
    })
    .reduce(function (sum, skill) {
      return sum + skill.xp;
    }, 0);
}

// Function 4: finds the level that matches the XP (Task 3b)
function getLevelInfo(totalXP) {
  let current = levels[0];
  levels.forEach(function (item) {
    if (totalXP >= item.min) {
      current = item;
    }
  });
  return current;
}

// Function 5: total XP, level, rank and progress bar (Task 3c, 3d, 4)
function updateProgress() {
  const totalXP = calculateTotalXP();
  const info = getLevelInfo(totalXP);

  document.getElementById("total-xp").textContent = totalXP + " XP";
  document.getElementById("level").textContent = "Level " + info.level;
  document.getElementById("rank").textContent = info.rank;

  const label = document.getElementById("xp-progress-label");
  const text = document.getElementById("xp-progress-text");
  const fill = document.getElementById("xp-fill");

  let percent;
  if (info.next === null) {
    // Task 4c: Level 4 shows maximum progress
    percent = 100;
    label.textContent = "Maximum level reached";
    text.textContent = "100% (" + totalXP + " XP)";
  } else {
    // Task 4a: from the start of the current level to the next level
    percent = Math.round(((totalXP - info.min) / (info.next - info.min)) * 100);
    label.textContent = "Progress to Level " + (info.level + 1);
    text.textContent = percent + "% (" + totalXP + " / " + info.next + " XP)";
  }

  fill.style.width = percent + "%";
}

// Function 6: statistics (Task 5)
function updateStatistics() {
  const total = skills.length;
  const completed = skills.filter(function (skill) {
    return skill.status === "Completed";
  }).length;
  const rate = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("total-skills").textContent = total;
  document.getElementById("completed-skills").textContent = completed;
  document.getElementById("completion-rate").textContent = rate + "%";
}

// Function 7: updates the whole module (Task 7)
function updateModule() {
  renderBoard();
  updateProgress();
  updateStatistics();
}

// Function 8: changes the status of one skill (Task 2b)
function changeSkillStatus(id, newStatus) {
  const skill = skills.find(function (item) {
    return item.id === id;
  });

  if (skill) {
    skill.status = newStatus;
    saveSkills();
    updateModule();
  }
}

// Start when the page is loaded
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("planned-list")) {
    updateModule();
  }
});