const API_KEY = 'api_key=2174d146bb9c0eab47529b2e77d6b526';
const BASE_URL = 'https://api.themoviedb.org/3';
const API_URL = BASE_URL + '/discover/movie?sort_by=popularity.desc&'+API_KEY;
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

const movieContainer = document.getElementById('movie-container');

getMovies(API_URL);

function getMovies(url) {
    fetch(url).then(res => res.json()).then(data => {
        showMovies(data.results);
    })
}

function showMovies(data) {
    movieContainer.innerHTML = '';

    data.forEach(movie => {
        const {title, poster_path, vote_average, overview} = movie;
        const movieEl = document.createElement('div');
        movieEl.classList.add('movie-card');
        movieEl.innerHTML = `
            <img src="${IMG_URL+poster_path}" alt="${title}">
            <h3>${title}</h3>
            <p>${vote_average}</p>
        `
        movieContainer.appendChild(movieEl);
    })
}

const form = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const searchURL = BASE_URL + '/search/movie?'+API_KEY;

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const searchTerm = searchInput.value;

    if (searchTerm) {
        getMovies(searchURL+'&query='+searchTerm)
    } else {
        getMovies(API_URL);
    }
})
