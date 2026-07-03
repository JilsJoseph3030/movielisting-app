import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

export const searchMovies = async (query: string) => {
  const response = await axios.get(BASE_URL, {
    params: {
      s: query,
      apikey: API_KEY,
    },
  });
  return response.data;
};

export const getMovieDetails = async (imdbID: string) => {
  const response = await axios.get(BASE_URL, {
    params: {
      i: imdbID,
      plot: 'full',
      apikey: API_KEY,
    },
  });
  return response.data;
};
