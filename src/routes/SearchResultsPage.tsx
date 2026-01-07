import type { Movie, MovieResponse } from "../types/movie";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import MovieGrid from "../components/MovieGrid";
import MovieCard from "../components/MovieCard";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

export default function SearchResultsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [totalPages, setTotalPages] = useState<number>(1);
    const navigate = useNavigate();

    const query = searchParams.get('q');
    const page = Number(searchParams.get('page')) || 1;

    const updateParams = (newPage: number) => {
        const params = new URLSearchParams();
        params.set('q', query || '');
        params.set('page', newPage.toString());
        setSearchParams(params);
    };

    useEffect(() => {
        async function fetchSearchResults() {
            try {
                setLoading(true);

                const params = new URLSearchParams(
                    {
                        query: query || '',
                        page: page.toString(),
                    }
                );

                const res = await fetch(`https://tmdb-proxy.kkgogoi28.workers.dev/search/movie?${params.toString()}`);
                if (!res.ok) {
                    throw new Error("Failed to fetch search results");
                }
                const data: MovieResponse = await res.json();
                setMovies(data.results);
                setTotalPages(data.total_pages);
            }
            catch(err) {
                setError(err instanceof Error ? err.message : 'Something went wrong');
            }
            finally {
                setLoading(false);
            }
        }

        fetchSearchResults();
    }, [query, page]);
    
    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage message={error} />;
    if(movies.length === 0) return <EmptyState message={`No movies found for "${query}"`} title="No Results Found" />;

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center mx-4 gap-4">
                <button 
                    onClick={() => navigate(-1)} 
                    className="px-1.5 py-1.5 rounded-md bg-slate-900 text-white hover:bg-slate-800 transition focus:outline-blue-500"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                        <path fillRule="evenodd" d="M9.53 2.47a.75.75 0 0 1 0 1.06L4.81 8.25H15a6.75 6.75 0 0 1 0 13.5h-3a.75.75 0 0 1 0-1.5h3a5.25 5.25 0 1 0 0-10.5H4.81l4.72 4.72a.75.75 0 1 1-1.06 1.06l-6-6a.75.75 0 0 1 0-1.06l6-6a.75.75 0 0 1 1.06 0Z" clipRule="evenodd" />
                    </svg>
                </button>
                <h1 className="text-slate-900 font-semibold">Search Results for "{query}"</h1>
            </div>

            <div className="p-4">
                {movies.length === 0 ? (
                    <p>No movies found</p>
                ) : (
                    <MovieGrid>
                        {movies.map(movie => (
                            <MovieCard movie={movie} key={movie.id}/>
                        ))}
                    </MovieGrid>
                )}
            </div>

            {/*Pagination Controls*/}
            <div className="flex items-center justify-center gap-6 mt-4">
                <button className="flex items-center justify-between px-3 py-1.5 rounded-full bg-slate-900 text-white w-28 hover:bg-slate-800 transition focus:outline-blue-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-900" onClick={() => updateParams(page - 1)} disabled={page === 1}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                        <path fillRule="evenodd" d="M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z" clipRule="evenodd" />
                    </svg>
                    Previous
                </button>
                <span className="text-slate-900 font-semibold">Page {page} of {totalPages}</span>
                <button className="flex items-center justify-between px-3 py-1.5 rounded-full bg-slate-900 text-white w-28 hover:bg-slate-800 transition focus:outline-blue-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-900" onClick={() => updateParams(page + 1)} disabled={page >= totalPages}>
                    Next
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                        <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
                    </svg>
                </button>
            </div>
        </div>
    );
}