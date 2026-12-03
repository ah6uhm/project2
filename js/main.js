// CCT360 Project 2: main.js
// data.js must define the matches array first.

// Cards from data

const savedIds = [];
const matchList = document.querySelector("#matchList");
const countText = document.querySelector("#count");

// Builds the Save button, already marked if the match is saved
function saveButtonHTML(id) {
  const isSaved = savedIds.includes(id);
  return `<button type="button" class="btn-solid theme-secondary save-btn ${isSaved ? "is-saved" : ""}" data-id="${id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>`;
}

// Builds the HTML for one match card
function cardHTML(m) {
  return `
    <div class="col-12 md:col-6 lg:col-4 xl:col-3">
      <article class="card h-100">
        <img src="${m.image}" class="card-img-top card-flag" alt="${m.opponent} flag">
        <div class="card-body d-flex flex-column">
          <p class="mb-1 stage">${m.stage}</p>
          <h3 class="card-title">${m.title}</h3>
          <p class="fs-lg fw-bold">${m.score}</p>
          <p class="card-text">${m.description}</p>
          <div class="d-flex gap-2 mt-auto">
            <a href="detail.html" class="btn-subtle theme-primary">Details</a>
            ${saveButtonHTML(m.id)}
          </div>
        </div>
      </article>
    </div>`;
}

// Draws a list of matches and updates the "Showing X of Y" line
function renderCards(list) {
  if (list.length === 0) {
    matchList.innerHTML = `<p class="col-12">No matches found. Try another opponent or category.</p>`;
  } else {
    matchList.innerHTML = list.map(cardHTML).join("");
  }
  countText.textContent = `Showing ${list.length} of ${matches.length} matches`;
}

// Only the home page has the cards area
if (matchList) {
  renderCards(matches);
}

// Saved items counter

// Every "Saved: 0" on the page (navbar badge + the one by the filters)
const savedCounts = document.querySelectorAll(".saved-count");

// Toggles a card's Save button and updates the navbar count
if (matchList) {
  matchList.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);

    if (isSaved) {
      savedIds.push(id);
    } else {
      savedIds.splice(savedIds.indexOf(id), 1);
    }
    for (const el of savedCounts) {
      el.textContent = savedIds.length;
    }
  });
}

// Dark mode toggle

const themeBtn = document.querySelector("#themeBtn");
const themeLabel = document.querySelector("#themeLabel");

// Switches data-bs-theme on <html> between light and dark
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  // Show the sun in dark mode (click for light), the moon in light mode
  themeBtn.querySelector(".icon-moon").classList.toggle("d-none", goDark);
  themeBtn.querySelector(".icon-sun").classList.toggle("d-none", !goDark);
  themeLabel.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

// Category filter and live search

const searchBox = document.querySelector("#searchBox");
const filterBtns = document.querySelectorAll(".filter-btn");
let activeCategory = "All";

// Shows only the matches that fit the chosen category and the search text
function applyFilters() {
  const query = searchBox.value.trim().toLowerCase();
  const list = matches.filter(m => {
    const inCategory = activeCategory === "All" || m.category === activeCategory;
    const inSearch = m.opponent.toLowerCase().includes(query);
    return inCategory && inSearch;
  });
  renderCards(list);
}

// Marks the clicked filter button as active and filters the cards
// (filterBtns is empty on pages without filters, so this loop does nothing there)
for (const btn of filterBtns) {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    for (const b of filterBtns) {
      const isActive = b === btn;
      b.classList.toggle("btn-solid", isActive);
      b.classList.toggle("btn-subtle", !isActive);
      b.setAttribute("aria-pressed", isActive);
    }
    applyFilters();
  });
}

// Filters again every time the user types
if (searchBox) {
  searchBox.addEventListener("input", applyFilters);
}

// Read more / Show less (detail page)

const readMoreBtn = document.querySelector("#readMoreBtn");
const finalMore = document.querySelector("#finalMore");

// Shows or hides the rest of "The Final" story
if (readMoreBtn) {
  readMoreBtn.addEventListener("click", () => {
    const isHidden = finalMore.toggleAttribute("hidden");
    readMoreBtn.textContent = isHidden ? "Read more" : "Show less";
    readMoreBtn.setAttribute("aria-expanded", !isHidden);
  });
}

// Contact form: live character counter

const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

// Updates "X / 500 characters" as the user types
function updateCharCount() {
  charCount.textContent = `${message.value.length} / ${message.maxLength} characters`;
}

if (message) {
  message.addEventListener("input", updateCharCount);
}

// Contact form: validation and confirmation (same pattern as Week 11)

const form = document.querySelector("#contactForm");

// Marks a field as invalid and shows its message
function showError(input, text) {
  input.classList.add("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = text;
}

// Removes the error from a field
function clearError(input) {
  input.classList.remove("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = "";
}

// Checks one field and returns true if it is valid
function checkField(input) {
  clearError(input);
  if (input.validity.valueMissing) {
    if (input.type === "checkbox") {
      showError(input, "Please tick this box.");
    } else if (input.tagName === "SELECT") {
      showError(input, "Please choose a topic.");
    } else {
      showError(input, "This field is required.");
    }
    return false;
  }
  if (input.validity.typeMismatch) {
    showError(input, "Enter a valid email address.");
    return false;
  }
  if (input.validity.tooShort) {
    showError(input, `Please write at least ${input.minLength} characters.`);
    return false;
  }
  return true;
}

if (form) {
  const confirmBox = document.querySelector("#confirmBox");

  // Checks every required field when Send is pressed
  form.addEventListener("submit", event => {
    event.preventDefault();
    let allGood = true;
    for (const field of form.querySelectorAll("[required]")) {
      if (!checkField(field)) allGood = false;
    }
    if (!allGood) {
      form.querySelector(".is-invalid").focus();
      return;
    }
    const firstName = document.querySelector("#firstName");
    confirmBox.textContent = `Thanks, ${firstName.value}! We will reply soon.`;
    confirmBox.classList.remove("d-none");
    form.reset();
    updateCharCount();
  });

  // Re-checks a field as soon as the user fixes it
  form.addEventListener("input", event => {
    if (event.target.classList.contains("is-invalid")) {
      checkField(event.target);
    }
  });

  // Selects and checkboxes fire "change", not always "input"
  form.addEventListener("change", event => {
    if (event.target.classList.contains("is-invalid")) {
      checkField(event.target);
    }
  });
}
