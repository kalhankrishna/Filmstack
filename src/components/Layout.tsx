import { Outlet, useNavigate } from "react-router-dom"
import { useState, useEffect, useRef } from "react"
import type { Movie, MovieResponse } from "../types/movie"

export default function Layout() {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();
    const [suggestions, setSuggestions] = useState<Movie[]>([]);
    const [showDropdown, setShowDropdown] = useState<boolean>(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if(!query.trim()){
            setSuggestions([]);
            setShowDropdown(false);
            return;
        }

        const timer = setTimeout(async () => {
            try {
                const res = await fetch(`https://tmdb-proxy.kkgogoi28.workers.dev/search/movie?query=${encodeURIComponent(query)}`);
                if (!res.ok) {
                    throw new Error("Failed to fetch search suggestions");
                }
                const data: MovieResponse = await res.json();
                setSuggestions(data.results.slice(0, 5));
                setShowDropdown(true);
            }
            catch(err) {
                console.error('Error fetching search suggestions:', err);
                setSuggestions([]);
                setShowDropdown(false);
            }
        }, 300);

        return () => clearTimeout(timer);
    },[query]);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if(dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowDropdown(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    },[]);

    useEffect(() => {
        function handleEscape(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setShowDropdown(false);
            }
        }

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, []);

    function handleSearch(e: React.FormEvent) {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/search?q=${encodeURIComponent(query.trim())}`);
            setShowDropdown(false);
            setQuery("");
        }
    }

    function handleSuggestionClick(movieId: number) {
        setShowDropdown(false);
        setQuery("");
        navigate(`/movies/${movieId}`);
    }

    function homeButtonClick() {
        navigate('/');
    }
    
    return(
        <div className="flex flex-col gap-2 bg-slate-50">
            <header className="sticky top-0 z-20 grid grid-cols-2 lg:grid-cols-3 items-center bg-slate-900 py-4 shadow-md">
                <div className="flex items-center gap-6 mx-4">
                    <h1 className="text-2xl text-white font-monoton">Filmstack</h1>
                    <nav>
                        <button onClick={homeButtonClick} className=" text-white hover:bg-white/10 rounded-md p-1 transition duration-200">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-6">
                                <path fillRule="evenodd" d="M9.293 2.293a1 1 0 0 1 1.414 0l7 7A1 1 0 0 1 17 11h-1v6a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6H3a1 1 0 0 1-.707-1.707l7-7Z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </nav>
                </div>

                <div className="justify-self-end mr-4 lg:mx-auto relative" ref={dropdownRef}>
                    <form className="flex items-center" onSubmit={handleSearch}>
                        <input
                            type="search"
                            id="search"
                            name="search"
                            placeholder="Search Movies..."
                            value={query}
                            onChange={(e)=> setQuery(e.target.value)}
                            autoComplete="off"
                            className="lg:w-96 p-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button className="ml-1 text-white hover:bg-white/10 rounded-full p-1 transition duration-200" type="submit">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                                <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </form>

                    {showDropdown && suggestions.length > 0 && (
                        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg max-h-80 overflow-y-auto z-10">
                            {suggestions.map((movie) => (
                                <button
                                    key={movie.id}
                                    onClick={() => handleSuggestionClick(movie.id)}
                                    className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-3 border-b last:border-b-0"
                                >
                                    {movie.poster_path ? (
                                        <img
                                            src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`}
                                            alt={movie.title}
                                            className="w-12 h-18 object-cover rounded"
                                        />
                                    ) : (
                                        <div className="w-12 h-18 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500">
                                            No Image
                                        </div>
                                    )}
                                    <div className="flex-1">
                                        <p className="font-semibold text-sm">{movie.title}</p>
                                        <p className="text-xs text-gray-600">{movie.release_date?.split('-')[0] || 'N/A'}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </header>
            <main className="min-h-screen">
                <Outlet />
            </main>
            <footer className="bg-slate-900 mt-4">
                <p className="m-4 text-white text-sm">&copy; {new Date().getFullYear()} Filmstack</p>
            </footer>
        </div>
    )
}
