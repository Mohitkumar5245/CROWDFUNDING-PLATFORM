// Elements
const projectForm = document.getElementById("projectForm");
const projectContainer = document.getElementById("projectContainer");

// Initialize LocalStorage Data
let projects = JSON.parse(localStorage.getItem("projects")) || [];

// Create Project
projectForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const goal = parseFloat(document.getElementById("goal").value);

  if (title && description && goal > 0) {
    const newProject = {
      id: Date.now(),
      title,
      description,
      goal,
      raised: 0,
      updates: [],
    };

    projects.push(newProject);
    saveData();
    renderProjects();
    projectForm.reset();
  }
});

// Render All Projects
function renderProjects() {
  projectContainer.innerHTML = "";

  if (projects.length === 0) {
    projectContainer.innerHTML = "<p>No active projects yet.</p>";
    return;
  }

  projects.forEach((p) => {
    const card = document.createElement("div");
    card.className = "project-card";

    const percent = Math.min((p.raised / p.goal) * 100, 100).toFixed(2);

    card.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <p><strong>Goal:</strong> $${p.goal}</p>
      <p><strong>Raised:</strong> $${p.raised}</p>

      <div class="progress-bar">
        <div class="progress" style="width: ${percent}%;"></div>
      </div>

      <input type="number" placeholder="Enter amount ($)" min="1" class="amount-input">
      <button class="contribute-btn">Contribute</button>

      <div class="update-section">
        <input type="text" placeholder="Post an update..." class="update-input">
        <button class="update-btn">Post Update</button>
        <ul class="update-list">
          ${p.updates.map(u => `<li>${u}</li>`).join("")}
        </ul>
      </div>
    `;

    // Handle Contributions
    const contributeBtn = card.querySelector(".contribute-btn");
    contributeBtn.addEventListener("click", () => {
      const amountInput = card.querySelector(".amount-input");
      const amount = parseFloat(amountInput.value);
      if (amount > 0) {
        p.raised += amount;
        saveData();
        renderProjects();
        alert(`Thank you for contributing $${amount} to "${p.title}"!`);
      }
    });

    // Handle Updates
    const updateBtn = card.querySelector(".update-btn");
    updateBtn.addEventListener("click", () => {
      const input = card.querySelector(".update-input");
      const text = input.value.trim();
      if (text) {
        p.updates.unshift(`${text} — ${new Date().toLocaleString()}`);
        saveData();
        renderProjects();
      }
    });

    projectContainer.appendChild(card);
  });
}

// Save Data
function saveData() {
  localStorage.setItem("projects", JSON.stringify(projects));
}

// Initialize App
renderProjects();
