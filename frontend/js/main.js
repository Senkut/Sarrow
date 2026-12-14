import { loadGames, saveGames } from "./storage.js";
import { renderLibrary } from "./ui/library.js";

let games = loadGames();

function handleDelete(index) {
    games.splice(index, 1);
    refresh()
}

const nameInput = document.querySelector("#name");
const noteInput = document.querySelector("#note");
const addButton = document.querySelector("#add");

function handleAdd() {
  const name = nameInput.value.trim();
  const note = noteInput.value.trim();
  if (!name) return;

  games.push({ name, note });
  refresh();

  nameInput.value = "";
  noteInput.value = "";
  nameInput.focus();
}

addButton.addEventListener("click", handleAdd);

[nameInput, noteInput].forEach((input) => {
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") handleAdd();
  });
});

function refresh() {
    saveGames(games);
    renderLibrary(games, handleDelete);
}