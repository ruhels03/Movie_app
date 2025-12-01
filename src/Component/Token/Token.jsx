export const BEARER_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMjQ0YmQ2NzczODVkOWI5ZGM2YjRmMTA0Y2M2MTNmYSIsIm5iZiI6MTc2MTkxOTE1MS44MTc5OTk4LCJzdWIiOiI2OTA0YzBhZjBjMWJkMGE1MjVmOTIyZGMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.YdD04kvFmveGdinjA4mZ1sZ8HBNR9g_hQwJ195_tD7M';
export const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';


const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMjQ0YmQ2NzczODVkOWI5ZGM2YjRmMTA0Y2M2MTNmYSIsIm5iZiI6MTc2MTkxOTE1MS44MTc5OTk4LCJzdWIiOiI2OTA0YzBhZjBjMWJkMGE1MjVmOTIyZGMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.YdD04kvFmveGdinjA4mZ1sZ8HBNR9g_hQwJ195_tD7M'
    }
  };
  
  fetch('https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc', options)
    .then(res => res.json())
    .then(res => console.log(res))
    .catch(err => console.error(err));

let genreMap = {};

export async function fetchGenres() {
  const res = await fetch(`${BASE_URL}/genre/movie/list?language=en-US`, options);
  const data = await res.json();
  data.genres.forEach(g => genreMap[g.id] = g.name);
}

export function getGenreString(ids) {
  return ids?.map(id => genreMap[id]).join(", ") || "N/A";
}

export function formatRuntime(min) {
  return min ? `${Math.floor(min/60)}h ${min % 60}m` : "N/A";
}

export async function setupFeaturedMovie() {
  const res = await fetch(`${BASE_URL}/movie/popular?language=en-US&page=1`, options);
  const list = await res.json();
  const movie = list.results[0];
  const full = await fetch(`${BASE_URL}/movie/${movie.id}?language=en-US`, options);
  return full.json();
}

export async function setupNowShowing() {
  const res = await fetch(`${BASE_URL}/movie/now_playing?language=en-US&page=1`, options);
  const list = await res.json();
  return Promise.all(
    list.results.slice(0, 8).map(x =>
      fetch(`${BASE_URL}/movie/${x.id}?language=en-US`, options).then(r => r.json())
    )
  );
}
