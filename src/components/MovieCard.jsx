import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { isFavorite, addToFavorites, removeFromFavorites } from '../services/favoritesService.js';

/**
 * MovieCard Component
 * Displays a movie card with poster, title, year, type, and favorite toggle
 * @param {Object} movie - Movie object from OMDB API
 */
const MovieCard = ({ movie }) => {
    const [isFav, setIsFav] = useState(false);

    // Check if movie is in favorites on component mount
    useEffect(() => {
        setIsFav(isFavorite(movie.imdbID));
    }, [movie.imdbID]);

    // Toggle favorite status
    const handleFavoriteToggle = (e) => {
        e.preventDefault(); // Prevent navigation when clicking favorite button

        if (isFav) {
            removeFromFavorites(movie.imdbID);
            setIsFav(false);
        } else {
            addToFavorites(movie);
            setIsFav(true);
        }
    };

    // Use placeholder image if poster is not available
    const posterUrl = movie.Poster !== 'N/A'
        ? movie.Poster
        : 'https://via.placeholder.com/300x450?text=No+Poster';

    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden card-hover relative">
            <Link to={`/movie/${movie.imdbID}`}>
                {/* Movie Poster */}
                <div className="relative h-80 overflow-hidden bg-gray-200">
                    <img
                        src={posterUrl}
                        alt={`${movie.Title} poster`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                    {/* Type Badge */}
                    <div className="absolute top-2 left-2 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase">
                        {movie.Type}
                    </div>
                </div>

                {/* Movie Info */}
                <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-2 hover:text-purple-600">
                        {movie.Title}
                    </h3>
                    <p className="text-gray-600 text-sm">{movie.Year}</p>
                </div>
            </Link>

            {/* Favorite Button */}
            <button
                onClick={handleFavoriteToggle}
                className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:shadow-lg transform hover:scale-110 transition-all z-10"
                aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
            >
                <span className="text-2xl">
                    {isFav ? '❤️' : '🤍'}
                </span>
            </button>
        </div>
    );
};

export default MovieCard;
