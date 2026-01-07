import type { Movie, MovieResponse, Genre, GenreResponse } from "../types/movie";
import { useEffect, useState } from "react";
import MovieGrid from "../components/MovieGrid";
import MovieCard from "../components/MovieCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { useSearchParams } from "react-router-dom";

export default function HomePage() {
    const [searchParams, setSearchParams] = useSearchParams();
    
    const year = Number(searchParams.get('year')) || 0;
    const sortBy = searchParams.get('sortBy') || 'popularity.desc';
    const genre = searchParams.get('genre') || '';
    const page = Number(searchParams.get('page')) || 1;

    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [genres, setGenres] = useState<Genre[]>([]);
    const [genreError, setGenreError] = useState<boolean>(false);

    const updateParams = (newYear: number, newSortBy: string, newGenre: string, newPage: number) => {
        const params = new URLSearchParams();
        if (newYear) params.set('year', newYear.toString());
        params.set('sortBy', newSortBy);
        if (newGenre) params.set('genre', newGenre);
        params.set('page', newPage.toString());
        setSearchParams(params);
    };

    useEffect(() => {
        async function fetchGenres() {
            try {
                const res = await fetch('https://tmdb-proxy.kkgogoi28.workers.dev/genre/movie/list');
                if (!res.ok) throw new Error('Failed to fetch genres');
                const data: GenreResponse = await res.json();
                setGenres(data.genres);
            } catch (err) {
                setGenreError(true);
                console.error('Failed to load genres:', err);
            }
        }
        fetchGenres();
    }, []);

    useEffect(() => {
        async function fetchMovies() {
            try {
                setLoading(true);

                const params = new URLSearchParams(
                    {
                        sort_by: sortBy,
                        page: page.toString(),
                    }
                );

                if(year){
                    params.append('primary_release_year', year.toString());
                }

                if (genre) {
                    params.append('with_genres', genre);
                }

                const res = await fetch(`https://tmdb-proxy.kkgogoi28.workers.dev/discover/movie?${params.toString()}`);
                if (!res.ok) {
                    throw new Error("Failed to fetch movies");
                }
                const data: MovieResponse = await res.json();
                setMovies(data.results);
                setTotalPages(data.total_pages);
            }
            catch(error) {
                setError(error instanceof Error ? error.message : 'Something went wrong');
            }
            finally {
                setLoading(false);
            }
        }

        fetchMovies();
    }, [year, sortBy, genre, page]);
    
    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage message={error} />;

    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-3xl text-slate-900 font-bold mx-auto md:mx-4">Browse Films</h1>

            <div className="flex flex-col md:flex-row md:justify-between items-center">
                {/*Filters*/}
                <div className="flex gap-4 mb-4 md:mb-0 mx-4">
                    <select className="border border-gray-300 px-3 py-1.5 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-gray-400 transition cursor-pointer" value={year} onChange={(e) => updateParams(Number(e.target.value), sortBy, genre, 1)}>
                        <option value="">All Years</option>
                        {Array.from({length: 10}, (_, i) => new Date().getFullYear() - i).map(y => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>

                    <select className="border border-gray-300 px-3 py-1.5 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-gray-400 transition cursor-pointer" value={sortBy} onChange={(e) => updateParams(year, e.target.value, genre, 1)}>
                        <option value="popularity.desc">Most Popular</option>
                        <option value="vote_average.desc">Top Rated</option>
                    </select>

                    <select 
                        value={genre} 
                        onChange={(e) => updateParams(year, sortBy, e.target.value, 1)}
                        disabled={genreError}
                        className={`border border-gray-300 px-3 py-1.5 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-gray-400 transition cursor-pointer ${genreError ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        <option value="">
                            {genreError ? 'Genre filter unavailable' : 'All Genres'}
                        </option>
                        {genres.map(g => (
                            <option key={g.id} value={g.id}>{g.name}</option>
                        ))}
                    </select>
                </div>

                <div className="flex items-center justify-center gap-6 mx-4">
                    <button className="px-3 py-1.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition focus:outline-blue-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-900" onClick={() => updateParams(year, sortBy, genre, page - 1)} disabled={page === 1}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                            <path fillRule="evenodd" d="M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z" clipRule="evenodd" />
                        </svg>
                    </button>
                    <button className="px-3 py-1.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition focus:outline-blue-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-900" onClick={() => updateParams(year, sortBy, genre, page + 1)} disabled={page >= totalPages}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                            <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>

            {/*The Movie Grid*/}
            <div className="p-4">
                <MovieGrid>
                    {movies.map(movie => (
                        <MovieCard movie={movie} key={movie.id}/>
                    ))}
                </MovieGrid>
            </div>

            {/*Pagination Controls*/}
            <div className="flex items-center justify-center gap-6">
                <button className="px-3 py-1.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition focus:outline-blue-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-900" onClick={() => updateParams(year, sortBy, genre, page - 1)} disabled={page === 1}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                        <path fillRule="evenodd" d="M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z" clipRule="evenodd" />
                    </svg>
                </button>
                <button className="px-3 py-1.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition focus:outline-blue-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-900" onClick={() => updateParams(year, sortBy, genre, page + 1)} disabled={page >= totalPages}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                        <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
                    </svg>
                </button>
            </div>
        </div>
    );
}