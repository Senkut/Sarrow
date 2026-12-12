// 1. Cargar datos guardados (o empezar con una lista vacía)
let games = JSON.parse(localStorage.getItem("games")) || [];

// 2. Save in the navegator
function save() {
    localStorage.setItem("games", JSON.stringify(games));
}

// 3. Dibujar la lista en pantalla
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

// 5. Ruleta
document.querySelector("#roulette").addEventListener("click", () => {
    if (games.length === 0) return;
    const picked = games[Math.floor(Math.random() * games.length)];
    document.querySelector("#result").textContent =
        `Today you play: ${picked.name}`;
});

render();
