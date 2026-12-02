// CCT360 Project 2: main.js
// data.js must define the matches array first.

// Cards from data

const matchList = document.querySelector("#matchList");
const countText = document.querySelector("#count");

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
            <button type="button" class="btn-solid theme-primary save-btn" data-id="${m.id}" aria-pressed="false">Save</button>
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
