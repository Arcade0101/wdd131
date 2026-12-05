const trainingSpots = [
  {
    id: "tennoji",
    name: "Tennoji Park (Sakura & Gathering Plaza)",
    ward: "Tennoji-ku",
    station: "Tennoji Station (JR / Midosuji Line)",
    category: "calisthenics",
    equipment: "Blooming sakura trees, open gathering plaza, wide park grounds",
    image: "images/tennoji-park.webp",
    description: "Lively open park grounds framed by blooming sakura trees where people gather outdoors to relax, walk, and enjoy the fresh air."
  },
  {
    id: "nakanoshima",
    name: "Nakanoshima Park Open Walkway",
    ward: "Kita-ku",
    station: "Kitahama / Yodoyabashi Station",
    category: "running",
    equipment: "Wide paved walkway, open assembly space, riverside setting",
    image: "images/nakanoshima-park.webp",
    description: "Broad, clear pass-through walkway paired with an open plaza space ideal for group warm-ups, steady movement, and outdoor meetups."
  },
  {
    id: "osakacastle",
    name: "Osaka Castle Park Panorama",
    ward: "Chuo-ku",
    station: "Osakajokoen / Morinomiya Station",
    category: "both",
    equipment: "Sweeping green parklands, expansive grounds, iconic castle views",
    image: "images/osaka-castle.webp",
    description: "Expansive green park surrounding the grand Osaka Castle, offering wide open scenery and long paths across the historic grounds."
  },
  {
    id: "nagai",
    name: "Nagai Park Stream & Quiet Trail",
    ward: "Higashisumiyoshi-ku",
    station: "Nagai Station (Midosuji Line)",
    category: "both",
    equipment: "Peaceful stream, natural rock scenery, quiet shaded paths",
    image: "images/nagai-park.webp",
    description: "Quiet, peaceful park sanctuary where a gentle stream flows past natural rocks, creating a calm setting for easy runs and recovery walks."
  }
];

const STORAGE_KEY = "osakaStreetFitnessLogs";

function setCurrentYear() {
  const yearSpan = document.getElementById("currentyear");
  if (yearSpan) {
    yearSpan.textContent = `${new Date().getFullYear()}`;
  }
}

function setupMobileNav() {
  const menuBtn = document.getElementById("menu-toggle");
  const navList = document.getElementById("primary-nav");
  if (!menuBtn || !navList) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", `${isOpen}`);
  });
}

function renderParks(filterType = "all") {
  const grid = document.getElementById("parks-grid");
  const countLabel = document.getElementById("spot-count");
  if (!grid) return;

  const filteredSpots = filterType === "all"
    ? trainingSpots
    : trainingSpots.filter((spot) => spot.category === filterType);

  if (countLabel) {
    countLabel.textContent = `Showing ${filteredSpots.length} Osaka park location(s).`;
  }

  grid.innerHTML = filteredSpots.map((spot) => `
    <article class="card">
      <img src="${spot.image}" alt="${spot.name} in ${spot.ward}" width="640" height="400" loading="lazy">
      <div class="card-body">
        <span class="badge">${spot.ward}</span>
        <h3>${spot.name}</h3>
        <p><strong>Nearest Station:</strong> ${spot.station}</p>
        <p><strong>Highlights:</strong> ${spot.equipment}</p>
        <p>${spot.description}</p>
      </div>
    </article>
  `).join("");
}

function setupParkFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  if (!filterButtons.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderParks(btn.dataset.filter);
    });
  });
}

function getSavedLogs() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveLogs(logs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

function renderWorkoutLogs() {
  const logList = document.getElementById("log-list");
  const summaryEl = document.getElementById("log-summary");
  if (!logList) return;

  const logs = getSavedLogs();
  const totalMinutes = logs.reduce((sum, item) => sum + Number(item.duration), 0);

  if (summaryEl) {
    summaryEl.textContent = logs.length === 0
      ? "No sessions logged yet. Add your first Osaka outdoor session above."
      : `Total Sessions: ${logs.length} | Total Active Time: ${totalMinutes} mins`;
  }

  if (logs.length === 0) {
    logList.innerHTML = `<li class="empty-log">Your saved workout history will appear here.</li>`;
    return;
  }

  logList.innerHTML = logs.map((entry, index) => `
    <li class="log-item">
      <div>
        <strong>${entry.date} — ${entry.park}</strong>
        <p>${entry.focus} • ${entry.duration} mins (${entry.intensity})</p>
        ${entry.notes ? `<p class="log-note">${entry.notes}</p>` : ""}
      </div>
      <button type="button" class="delete-btn" data-index="${index}" aria-label="Delete session">Remove</button>
    </li>
  `).join("");

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const updated = getSavedLogs().filter((_, i) => i !== Number(btn.dataset.index));
      saveLogs(updated);
      renderWorkoutLogs();
    });
  });
}

function setupWorkoutForm() {
  const form = document

python3 - << 'EOF'
from pathlib import Path

index_path = Path("index.html")
if index_path.exists():
    text = index_path.read_text()
    replacements = [
        ("Osaka Castle Park training loop", "Aerial view of Osaka Castle surrounded by green parklands"),
        ("Tennoji Park open training area", "Tennoji Park sakura blossoms and outdoor gathering plaza"),
        ("Nakanoshima waterfront running path", "Nakanoshima Park wide walkway and open assembly plaza"),
    ]
    for old, new in replacements:
        text = text.replace(old, new)
    index_path.write_text(text)

parks_path = Path("parks.html")
if parks_path.exists():
    ptext = parks_path.read_text()
    btn_replacements = [
        (">All Locations<", ">All Parks<"),
        (">Calisthenics Bars<", ">Sakura &amp; Plazas<"),
        (">Running Loops<", ">Open Walkways<"),
        (">Bars + Running<", ">Scenic Grounds<"),
    ]
    for old, new in btn_replacements:
        ptext = ptext.replace(old, new)
    parks_path.write_text(ptext)
print("Updated index.html and parks.html labels.")
