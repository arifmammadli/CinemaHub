const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const searchBtn = document.querySelector("#searchBtn");
const searchOverlay = document.querySelector("#searchOverlay");
const searchInput = document.querySelector("#searchInput");
const cards = document.getElementById("filmBox");

const profileBtn = document.getElementById("profileBtn");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");



const movieModal = document.getElementById("movieModal");
const closeMovieModal = document.getElementById("closeMovieModal");
const movieModalContent = document.getElementById("movieModalContent");
const API_KEY = "3fd2be6f0c70a2a598f084ddfb75487c";





searchBtn.addEventListener("click", () => {
  searchOverlay.classList.remove("hidden");
  setTimeout(() => searchInput.focus(), 100);
});

searchOverlay.addEventListener("click", (e) => {
  if (e.target === searchOverlay) {
    searchOverlay.classList.add("hidden");
  }
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    if (searchInput.value.trim() === "") return;
    getMovies();
    searchOverlay.classList.add("hidden");
  }
});




menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});





function getDefaultMovies() {
  cards.innerHTML = "";

  fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`)
    .then(x => x.json())
    .then(data => {
      data.results.forEach(item => {
        cards.innerHTML += `
          <div data-id="${item.id}" class="bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer">
            <img 
              src="https://image.tmdb.org/t/p/w500${item.poster_path}" 
              alt="${item.title}" 
              class="w-full h-[350px] object-cover"
            >
            <div class="p-[15px]">
              <h3 class="text-white text-[16px] font-bold mb-[8px] truncate">${item.title}</h3>
              <div class="flex items-center justify-between text-[14px]">
                <span class="text-gray-400">${item.release_date ? item.release_date.split('-')[0] : ""}</span>
                <span class="text-yellow-500 flex items-center gap-[5px]">
                  ⭐ ${item.vote_average.toFixed(1)}
                </span>
              </div>
            </div>
          </div>
        `;
      });
    });
}





function getMovies() {
  cards.innerHTML = "";

  fetch(`https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(searchInput.value)}&api_key=${API_KEY}`)
    .then(x => x.json())
    .then(data => {
      data.results.forEach(item => {
        cards.innerHTML += `
          <div data-id="${item.id}" class="bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer">
            <img 
              src="https://image.tmdb.org/t/p/w500${item.poster_path}" 
              alt="${item.title}" 
              class="w-full h-[350px] object-cover"
            >
            <div class="p-[15px]">
              <h3 class="text-white text-[16px] font-bold mb-[8px] truncate">${item.title}</h3>
              <div class="flex items-center justify-between text-[14px]">
                <span class="text-gray-400">${item.release_date ? item.release_date.split('-')[0] : ""}</span>
                <span class="text-yellow-500 flex items-center gap-[5px]">
                  ⭐ ${item.vote_average.toFixed(1)}
                </span>
              </div>
            </div>
          </div>
        `;
      });
    });
}






function openMovieModal(movieId) {
  fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}&language=az-AZ`)
    .then(res => res.json())
    .then(movie => {
      movieModalContent.innerHTML = `
        <div class="flex flex-col md:flex-row gap-6">
          <img 
            src="https://image.tmdb.org/t/p/w500${movie.poster_path}" 
            class="w-full md:w-[260px] rounded-lg object-cover"
          />
          <div class="flex-1 text-white space-y-3">
            <h2 class="text-2xl font-bold">${movie.title}</h2>
            <p class="text-gray-300 text-sm leading-relaxed">
              ${movie.overview}
            </p>
            <div class="text-sm text-gray-400">
              <p>📅 İl: ${movie.release_date?.split("-")[0] || "-"}</p>
              <p>⭐ Reyting: ${movie.vote_average?.toFixed(1)}</p>
              <p>🎭 Janrlar: ${movie.genres.map(g => g.name).join(", ")}</p>
            </div>
            <button class="mt-4 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold transition cursor-pointer">
              ▶ İzlə
            </button>
          </div>
        </div>
      `;
      movieModal.classList.remove("hidden");
    });
}



cards.addEventListener("click", (e) => {
  const card = e.target.closest("div[data-id]");
  if (!card) return;
  openMovieModal(card.dataset.id);
});

closeMovieModal.addEventListener("click", () => {
  movieModal.classList.add("hidden");
});

movieModal.addEventListener("click", (e) => {
  if (e.target === movieModal) movieModal.classList.add("hidden");
});



document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") movieModal.classList.add("hidden");
});

profileBtn.addEventListener("click", () => {
  loginModal.classList.remove("hidden");
});

closeLogin.addEventListener("click", () => {
  loginModal.classList.add("hidden");
});

loginModal.addEventListener("click", (e) => {
  if (e.target === loginModal) loginModal.classList.add("hidden");
});

getDefaultMovies();
