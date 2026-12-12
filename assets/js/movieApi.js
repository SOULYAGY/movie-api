
const API_KEY = "32f5c0e6";
const BASE_URL = "https://www.omdbapi.com/";

// Select HTML elements
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const movieContainer = document.getElementById("movieContainer");
const message = document.getElementById("message");
const sectionTitle = document.getElementById("sectionTitle");

// Function to search for movies
async function searchMovies(movieTitle) {

    try {
        const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(movieTitle)}&type=movie`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Network error. Please try again.");
        }

        const data = await response.json();

        if (data.Response === "False") {
            throw new Error(data.Error);
        }

        return data.Search;

    } catch (error) {
        console.error("Error:", error.message);
        throw error;
    }
}

// Function to display movies
function displayMovies(movies) {

    // Clear previous movies
    movieContainer.innerHTML = "";

    movies.forEach(movie => {

        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");

        movieCard.innerHTML = `
            <img 
                src="${movie.Poster !== "N/A" ? movie.Poster : "https://placehold.co/300x450?text=No+Poster"}"
                alt="${movie.Title}"
            >

            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
        `;

        movieContainer.appendChild(movieCard);
    });
}

// Handle search form submission
searchForm.addEventListener("submit", async (event) => {

    // Prevent page refresh
    event.preventDefault();

    // Get movie title
    const movieTitle = searchInput.value.trim();

    if (!movieTitle) {
        message.textContent = "Please enter a movie title.";
        return;
    }

    // Display loading message
    message.textContent = "Searching for movies...";
    movieContainer.innerHTML = "";

    sectionTitle.textContent = `Search Results for "${movieTitle}"`;

    try {

        // Fetch movies from API
        const movies = await searchMovies(movieTitle);

        // Display movies
        displayMovies(movies);

        message.textContent = "";

    } catch (error) {

        message.textContent = error.message === "Movie not found!"
            ? "No movies found. Try another title."
            : error.message;

    }

});