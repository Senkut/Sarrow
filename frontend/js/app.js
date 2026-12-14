// import {env} from ".env"; // cambiar al real

// 1. Load saved data (or start with an empty list)
let games = JSON.parse(localStorage.getItem("games")) || [];

// 2. Save in the navegator
function save() {
    localStorage.setItem("games", JSON.stringify(games));
}

// 3. Show the list in the screen
function render() {
    const list = document.querySelector("#list");
    list.innerHTML = "";
    games.forEach((game, index) => {
        const item = document.createElement("li");
        item.textContent = `${game.name} — ${game.note}`;
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "X";
        deleteButton.onclick = () => {
            games.splice(index, 1);
            save();
            render();
        };
        item.append(" ", deleteButton);
        list.append(item);
    });
}

// 4. Add a game
document.querySelector("#add").addEventListener("click", () => {
    const name = document.querySelector("#name").value;
    const note = document.querySelector("#note").value;
    if (!name) return;
    games.push({ name, note });
    save();
    render();
});

// 5. Roulette
document.querySelector("#roulette").addEventListener("click", () => {
    if (games.length === 0) return;
    const picked = games[Math.floor(Math.random() * games.length)];
    document.querySelector("#result").textContent =
        `Today you play: ${picked.name}`;
});

render();

// API rawg

const RAWG_KEY = "Key or something"; // i dont know but its works

async function searchGames(query) {
  const url = `https://api.rawg.io/api/games?key=${RAWG_KEY}&search=${encodeURIComponent(query)}&page_size=5`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`RAWG error: ${response.status}`);
  const data = await response.json();
  return data.results; // array of games
}

function renderSearchResults(results) {
  const container = document.querySelector("#searchResults");
  container.innerHTML = "";

  if (results.length === 0) {
    container.textContent = "No results found";
    return;
  }

  results.forEach((game) => {
    const card = document.createElement("div");
    card.className = "card";

    const image = document.createElement("img");
    image.src = game.background_image || "";
    image.alt = game.name;

    const info = document.createElement("div");
    const genres = game.genres.map((g) => g.name).join(", ");
    info.textContent = `${game.name} (${game.released ?? "N/A"}) | ${genres} | ~${game.playtime}h`;

    const addButton = document.createElement("button");
    addButton.textContent = "+ Add to library";
    addButton.onclick = () => {
      games.push({ name: game.name, note: "", cover: game.background_image });
      save();
      render();
    };

    card.append(image, info, addButton);
    container.append(card);
  });
}

document.querySelector("#searchButton").addEventListener("click", async () => {
  const query = document.querySelector("#search").value;
  if (!query) return;
  try {
    const results = await searchGames(query);
    console.log(results); // keep this while learning
    renderSearchResults(results);
  } catch (error) {
    console.error(error);
    document.querySelector("#searchResults").textContent = "Something went wrong";
  }
});