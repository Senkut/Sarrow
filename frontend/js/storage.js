

// 1. Load saved data (or start with an empty list)
export function loadGames(){
    return JSON.parse(localStorage.getItem("games")) || [];
}


// 2. Save in the browser
export function saveGames(games) {
    localStorage.setItem("games", JSON.stringify(games));
}