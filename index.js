const templateGames = document.querySelector("#games-items")
const gamesContainer = document.querySelector("#games-container")

const listGames = [
  {
   name: "Snake",
   link: "preview/python/index.html"",
   image: "snake-image.png"
  },
  {
   name: "Tic Tac Toe",
   link: "preview/tictac/index.html",
   image: "tictactoe-image.png"
  },
  {
   name: "Count Masters",
   link: "",
   image: "https://imgs.crazygames.com/count-masters-stickman-games_1x1/20250220041115/count-masters-stickman-games_1x1-cover?metadata=none&quality=75&width=127&dpr=2"
  },
  // tambahin data game seperti penulisan diatas
]

function toggleSearch() {
  const searchBar = document.querySelector('.search-bar');
  searchBar.classList.toggle('hidden');
}

function filterGames() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  document.querySelectorAll('.game').forEach(game => {
    const name = game.getAttribute('data-name');
    game.style.display = name.includes(query) ? 'block' : 'none';
  });
}

function handleListGames() {
  listGames.forEach((items, index) => {
    const cloneGames = templateGames.content.cloneNode(true)
    const img = cloneGames.querySelector(".game-img")
    const name = cloneGames.querySelector(".game-name")
    const gameItems = cloneGames.querySelector(".items-games")
     
     img.src = items.image
     img.alt = items.name
     name.textContent = items.name
     gameItems.setAttribute("data-aos-delay", index * 200)
     
     gamesContainer.appendChild(cloneGames)
  })
}

const handleToDown = () => {
   const view = document.querySelectorAll(".items-games")
  view[6].scrollIntoView({
    behavior: "smooth",
    block: "center"
  })
}

handleListGames()
handleListGames()
handleListGames()
handleListGames()
handleListGames()
handleListGames()