// CCT360 Project 2: main.js
// data.js must define the matches array first.

// Cards from data

const savedIds = [];
const matchList = document.querySelector("#matchList");
const countText = document.querySelector("#count");

// Builds the Save button, already marked if the match is saved
function saveButtonHTML(id) {
  const isSaved = savedIds.includes(id);
  return `<button type="button" class="btn-solid theme-primary save-btn ${isSaved ? "is-saved" : ""}" data-id="${id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>`;
}

// Builds the HTML for one match card
function cardHTML(m) {
  return `
    <div class="col-12 md:col-6 lg:col-3">
      <article class="card h-100">
        <img src="${m.image}" class="card-img-top card-flag" alt="${m.opponent} flag">
        <div class="card-body d-flex flex-column">
          <p class="mb-1">${m.stage}</p>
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
  matchList.innerHTML = list.map(cardHTML).join("");
  countText.textContent = `Showing ${list.length} of ${matches.length} matches`;
}

renderCards(matches);

// Saved items counter

const savedCount = document.querySelector("#savedCount");

// Toggles a card's Save button and updates the navbar count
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
  savedCount.textContent = savedIds.length;
});

// Dark mode toggle

const themeBtn = document.querySelector("#themeBtn");

// Switches data-bs-theme on <html> between light and dark
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});
