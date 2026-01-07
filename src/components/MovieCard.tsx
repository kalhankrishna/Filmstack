import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';

export default function MovieCard({ movie }: { movie: Movie }) {
  const [imageError, setImageError] = useState(false);
  
  const posterUrl = movie.poster_path ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`: null;
  
  return (
    <Link to={`/movies/${movie.id}`}>
      <div className="hover:scale-105 transition-transform relative">

        {posterUrl && !imageError && (
          <img
            src={posterUrl}
            alt={movie.title}
            className="w-full aspect-[2/3] object-cover rounded"
            onError={() => setImageError(true)}
            loading="lazy"
          />
        )}
        
        {/* Fallback for no poster or error */}
        {(!posterUrl || imageError) && (
          <div className="w-full aspect-[2/3] bg-gray-200 rounded flex items-center justify-center p-4">
            <div className="text-center">
              <svg className="w-12 h-12 mx-auto text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-gray-500 text-xs line-clamp-2">{movie.title}</p>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}