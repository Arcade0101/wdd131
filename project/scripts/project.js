const STORAGE_KEY = "osakaStreetFitnessLogs";

const trainingSpots = [
  {
    id: "tennoji",
    name: "Tennoji Park (Tenshiba Lawn & Bars)",
    ward: "Tennoji-ku",
    station: "Tennoji Station (JR / Midosuji Line)",
    category: "calisthenics",
    equipment: "Pull-up bars, parallel bars, open turf",
    image: "images/tennoji-park.webp",
    description: "Wide-open training space steps from Tennoji Station with high bars suitable for strict pull-ups and core work."
  },
  {
    id: "nakanoshima",
    name: "Nakanoshima Park Waterfront Path",
    ward: "Kita-ku",
    station: "Kitahama / Yodoyabashi Station",
    category: "running",
    equipment: "Flat 3.2 km river loop, benches, night lighting",
    image: "images/nakanoshima-park.webp",
    description: "Scenic island loop between the Dojima and Tosabori rivers, ideal for tempo runs and step-up conditioning."
  },
  {
    id: "osakacastle",
    name: "Osaka Castle Park Outer Moat Loop",
    ward: "Chuo-ku",
    station: "Osakajokoen / Morinomiya Station",
    category: "both",
    equipment: "Pull-up stations, dip bars, 3.5 km & 5 km marked paths",
    image: "images/osaka-castle.webp",
    description: "Osaka's flagship outdoor fitness hub featuring dedicated bodyweight bars near Morinomiya and marked running loops."
  },
  {
    id: "nagai",
    name: "Nagai Park Running Track & Bar Zone",
    ward: "Higashisumiyoshi-ku",
    station: "Nagai Station (Midosuji Line)",
    category: "both",
    equipment: "Multi-height bars, 2.8 km cushioned perimeter path",
    image: "images/nagai-park.webp",
    description: "Shaded tree-lined running loop paired with sturdy bodyweight stations for high-volume push and pull sessions."
  }
];

const defaultWorkouts = [
  {
    id: 1700000001,
    spot: "Osaka Castle Park",
    focus: "Upper Body Calisthenics",
    duration: "35",
    notes: "5 sets of 10 pull-ups, 15 dips, and 25 push-ups."
  }
];

function initNavigation() {
  const menuBtn = document.querySelector("#menu-btn");
  const navLinks = document.querySelector("#nav-links");
  const yearSpan = document.querySelector("#current-year");

  if (yearSpan) {
    yearSpan.textContent = `${new Date().getFullYear()}`;
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", `${isOpen}`);
    });
  }
}

function renderParks(filterCategory = "all") {
  const container = document.querySelector("#parks-container");
  const countLabel = document.querySelector("#spot-count");
  if (!container) {
    return;
  }

  const filteredSpots = filterCategory === "all"
    ? trainingSpots
    : trainingSpots.filter((spot) => spot.category === filterCategory);

  if (countLabel) {
    countLabel.textContent = `Showing ${filteredSpots.length} Osaka training location(s).`;
  }

  if (filteredSpots.length === 0) {
    container.innerHTML = `<p>No training spots match that filter.</p>`;
    return;
  }

  container.innerHTML = filteredSpots
    .map((spot) => `
      <article class="card">
        <img src="${spot.image}" alt="${spot.name} in ${spot.ward}" width="640" height="400" loading="lazy">
        <div class="card-body">
          <span class="badge">${spot.ward}</span>
          <h3>${spot.name}</h3>
          <p><strong>Nearest Station:</strong> ${spot.station}</p>
          <p><strong>Equipment:</strong> ${spot.equipment}</p>
          <p>${spot.description}</p>
        </div>
      </article>
    `)
    .join("");
}

function setupParkFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  if (filterButtons.length === 0) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      const selected = button.dataset.filter || "all";
      renderParks(selected);
    });
  });
}

function loadWorkouts() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return [...defaultWorkouts];
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [...defaultWorkouts];
  } catch {
    return [...defaultWorkouts];
  }
}

function saveWorkouts(workouts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
}

function deleteWorkout(workoutId) {
  const updated = loadWorkouts().filter((item) => item.id !== workoutId);
  saveWorkouts(updated);
  renderWorkouts();
}

function renderWorkouts() {
  const listEl = document.querySelector("#workout-list");
  const summaryEl = document.querySelector("#log-summary");
  if (!listEl) {
    return;
  }

  const workouts = loadWorkouts();

  if (summaryEl) {
    summaryEl.textContent = `Saved Sessions: ${workouts.length}`;
  }

  if (workouts.length === 0) {
    listEl.innerHTML = `<li class="log-item">No sessions saved yet. Use the form to log your next Osaka street workout.</li>`;
    return;
  }

  listEl.innerHTML = workouts
    .map((item) => `
      <li class="log-item">
        <div class="log-item-header">
          <strong>${item.spot} — ${item.focus} (${item.duration} min)</strong>
          <button type="button" class="delete-btn" data-id="${item.id}" aria-label="Remove ${item.spot} session">Remove</button>
        </div>
        <p>${item.notes}</p>
      </li>
    `)
    .join("");

  const deleteButtons = listEl.querySelectorAll(".delete-btn");
  deleteButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = Number(btn.dataset.id);
      deleteWorkout(targetId);
    });
  });
}

function handleWorkoutSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const statusEl = document.querySelector("#form-status");

  const spotInput = document.querySelector("#spot-name");
  const focusInput = document.querySelector("#workout-focus");
  const durationInput = document.querySelector("#duration");
  const notesInput = document.querySelector("#workout-notes");

  const spotValue = spotInput.value.trim();
  const focusValue = focusInput.value;
  const durationValue = durationInput.value.trim();
  const notesValue = notesInput.value.trim();

  if (!spotValue || !durationValue || !notesValue) {
    if (statusEl) {
      statusEl.textContent = `Please fill in all required fields before saving.`;
    }
    return;
  }

  const newEntry = {
    id: Date.now(),
    spot: spotValue,
    focus: focusValue,
    duration: durationValue,
    notes: notesValue
  };

  const workouts = loadWorkouts();
  workouts.push(newEntry);
  saveWorkouts(workouts);
  renderWorkouts();
  form.reset();

  if (statusEl) {
    statusEl.textContent = `Saved "${newEntry.focus}" at ${newEntry.spot} (${newEntry.duration} min).`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  renderParks("all");
  setupParkFilters();
  renderWorkouts();

  const workoutForm = document.querySelector("#workout-form");
  if (workoutForm) {
    workoutForm.addEventListener("submit", handleWorkoutSubmit);
  }
});
