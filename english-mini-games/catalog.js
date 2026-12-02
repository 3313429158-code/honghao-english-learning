"use strict";

const toolbar = document.querySelector(".toolbar");
const cards = Array.from(document.querySelectorAll(".games > li"));
const filters = Array.from(document.querySelectorAll("[data-filter]"));
const input = document.getElementById("game-search");
const count = document.getElementById("game-count");
const empty = document.getElementById("no-games");
let subject = "all";

const searchIndex = cards.map((card) => {
  const name = card.querySelector(".name").textContent;
  const number = card.querySelector(".number").textContent;
  return { card, number: Number(number), text: (name + " " + card.dataset.keywords).toLowerCase() };
});

function filterGames() {
  const query = input.value.normalize("NFKC").trim().toLowerCase();
  const number = query.match(/^#?0*(\d+)\s*(?:号)?$/);
  const terms = query.split(/\s+/);
  let visible = 0;
  for (const entry of searchIndex) {
    const inSubject = subject === "all" || entry.card.dataset.subject === subject;
    const matches = number ? entry.number === Number(number[1]) : terms.every((term) => entry.text.includes(term));
    entry.card.hidden = !(inSubject && matches);
    if (!entry.card.hidden) visible++;
  }
  count.textContent = `${visible} 款游戏`;
  empty.hidden = visible !== 0;
}

for (const button of filters) {
  button.addEventListener("click", () => {
    subject = button.dataset.filter;
    for (const choice of filters) {
      choice.setAttribute("aria-pressed", String(choice === button));
    }
    filterGames();
  });
}

input.addEventListener("input", filterGames);
filterGames();
toolbar.hidden = false;
