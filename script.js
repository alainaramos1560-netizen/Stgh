// script.js for mathgames.com

// Function to filter games based on category
function filterGames(category) {
    const games = document.querySelectorAll('.game-item');
    games.forEach(game => {
        if (game.classList.contains(category) || category === 'all') {
            game.style.display = 'block';
        } else {
            game.style.display = 'none';
        }
    });
}

// Function to search games by name
function searchGames(query) {
    const games = document.querySelectorAll('.game-item');
    games.forEach(game => {
        const title = game.querySelector('.game-title').innerText.toLowerCase();
        if (title.includes(query.toLowerCase())) {
            game.style.display = 'block';
        } else {
            game.style.display = 'none';
        }
    });
}

// Function to launch a game
function launchGame(gameId) {
    // Redirect to the game page, replace 'gamePage.html' with the actual page
    window.location.href = `gamePage.html?gameId=${gameId}`;
}

// Event listeners for UI interactions
document.addEventListener('DOMContentLoaded', () => {
    const categoryButtons = document.querySelectorAll('.category-button');
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterGames(button.dataset.category);
        });
    });

    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', () => {
        searchGames(searchInput.value);
    });

    const gameItems = document.querySelectorAll('.game-item');
    gameItems.forEach(item => {
        item.addEventListener('click', () => {
            launchGame(item.dataset.gameId);
        });
    });
});