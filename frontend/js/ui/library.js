

export function renderLibrary(games, onDelete) {
    const list = document.querySelector("#list");
    list.innerHTML = "";

    games.forEach((game, index) => {
        const item = document.createElement("li");
        item.textContent = `${game.name} — ${game.note}`;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "X";

        deleteButton.onclick = () => onDelete(index)
        
        item.append(" ", deleteButton);
        list.append(item);
    });
}