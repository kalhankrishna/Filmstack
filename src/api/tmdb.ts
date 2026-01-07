import type { Movie, MovieResponse } from '../types/movie';

const BASE_URL = 'https://tmdb-proxy.kkgogoi28.workers.dev';

export const getMovieById = async (id: number): Promise<Movie> => {
  const response = await fetch(`${BASE_URL}/movie/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch movie: ${response.statusText}`);
  }
  return response.json();
};

export const searchMovies = async (query: string, page: number = 1): Promise<MovieResponse> => {
  const response = await fetch(`${BASE_URL}/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
  if (!response.ok) {
    throw new Error(`Failed to search movies: ${response.statusText}`);
  }
  return response.json();
};

export const getTopRatedMovies = async (page: number = 1): Promise<MovieResponse> => {
  const response = await fetch(`${BASE_URL}/movie/top_rated?page=${page}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch top rated movies: ${response.statusText}`);
  }
  return response.json();
};

export const getPopularMovies = async (page: number = 1): Promise<MovieResponse> => {
  const response = await fetch(`${BASE_URL}/movie/popular?page=${page}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch popular movies: ${response.statusText}`);
  }
  return response.json();
};