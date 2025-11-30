import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieDetailsById } from '../services/omdbService.js';
import { isFavorite, addToFavorites, removeFromFavorites } from '../services/favoritesService.js';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

/**
 * MovieDetailsPage Component
 * Displays detailed information about a specific movie
 */
const MovieDetailsPage = () => {
    const { id } = useParams(); // Get movie ID from URL
    const navigate = useNavigate();

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isFav, setIsFav] = useState(false);

    // Fetch movie details when component mounts or ID changes
    useEffect(() => {
        const fetchMovieDetails = async () => {
            setLoading(true);
            setError('');

            try {
                const data = await getMovieDetailsById(id);
                setMovie(data);
                setIsFav(isFavorite(data.imdbID));
            } catch (err) {
                setError(err.message || 'Failed to fetch movie details. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchMovieDetails();
    }, [id]);

    // Toggle favorite status
    const handleFavoriteToggle = () => {
        if (!movie) return;

        if (isFav) {
            removeFromFavorites(movie.imdbID);
            setIsFav(false);
        } else {
            // Store essential movie info for favorites
            const favoriteMovie = {
                imdbID: movie.imdbID,
                Title: movie.Title,
                Year: movie.Year,
                Poster: movie.Poster,
                Type: movie.Type,
            };
            addToFavorites(favoriteMovie);
            setIsFav(true);
        }
    };

    // Loading state
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader />
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="min-h-screen py-8">
                <div className="max-w-7xl mx-auto px-4">
                    <ErrorMessage message={error} />
                    <div className="text-center mt-6">
                        <button
                            onClick={() => navigate('/')}
                            className="px-6 py-3 bg-white text-purple-700 font-semibold rounded-lg shadow-md hover:bg-purple-100 transition-all"
                        >
                            ← Back to Search
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // No movie data
    if (!movie) {
        return null;
    }

    const posterUrl = movie.Poster !== 'N/A'
        ? movie.Poster
        : 'https://via.placeholder.com/400x600?text=No+Poster';

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="mb-6 px-4 py-2 bg-white text-purple-700 font-semibold rounded-lg shadow-md hover:bg-purple-100 transition-all"
                >
                    ← Back
                </button>

                {/* Movie Details Card */}
                <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
                    <div className="md:flex">
                        {/* Poster Section */}
                        <div className="md:w-1/3 bg-gray-200">
                            <img
                                src={posterUrl}
                                alt={`${movie.Title} poster`}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Details Section */}
                        <div className="md:w-2/3 p-8">
                            {/* Title and Favorite Button */}
                            <div className="flex justify-between items-start mb-4">
                                <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                                    {movie.Title}
                                </h1>
                                <button
                                    onClick={handleFavoriteToggle}
                                    className="ml-4 bg-purple-100 rounded-full p-3 shadow-md hover:shadow-lg transform hover:scale-110 transition-all"
                                    aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                                >
                                    <span className="text-3xl">
                                        {isFav ? '❤️' : '🤍'}
                                    </span>
                                </button>
                            </div>

                            {/* Meta Information */}
                            <div className="flex flex-wrap gap-4 mb-6">
                                <span className="px-3 py-1 bg-purple-600 text-white rounded-full text-sm font-semibold">
                                    {movie.Type?.toUpperCase()}
                                </span>
                                <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-semibold">
                                    {movie.Year}
                                </span>
                                {movie.Rated && movie.Rated !== 'N/A' && (
                                    <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-semibold">
                                        {movie.Rated}
                                    </span>
                                )}
                                {movie.Runtime && movie.Runtime !== 'N/A' && (
                                    <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-semibold">
                                        ⏱️ {movie.Runtime}
                                    </span>
                                )}
                            </div>

                            {/* Genre */}
                            {movie.Genre && movie.Genre !== 'N/A' && (
                                <div className="mb-4">
                                    <h3 className="text-sm font-semibold text-gray-600 mb-1">GENRE</h3>
                                    <p className="text-gray-800">{movie.Genre}</p>
                                </div>
                            )}

                            {/* Plot */}
                            {movie.Plot && movie.Plot !== 'N/A' && (
                                <div className="mb-4">
                                    <h3 className="text-sm font-semibold text-gray-600 mb-1">PLOT</h3>
                                    <p className="text-gray-800 leading-relaxed">{movie.Plot}</p>
                                </div>
                            )}

                            {/* Director */}
                            {movie.Director && movie.Director !== 'N/A' && (
                                <div className="mb-4">
                                    <h3 className="text-sm font-semibold text-gray-600 mb-1">DIRECTOR</h3>
                                    <p className="text-gray-800">{movie.Director}</p>
                                </div>
                            )}

                            {/* Cast */}
                            {movie.Actors && movie.Actors !== 'N/A' && (
                                <div className="mb-4">
                                    <h3 className="text-sm font-semibold text-gray-600 mb-1">CAST</h3>
                                    <p className="text-gray-800">{movie.Actors}</p>
                                </div>
                            )}

                            {/* Ratings */}
                            {movie.Ratings && movie.Ratings.length > 0 && (
                                <div className="mb-4">
                                    <h3 className="text-sm font-semibold text-gray-600 mb-2">RATINGS</h3>
                                    <div className="flex flex-wrap gap-4">
                                        {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                                            <div className="bg-yellow-100 px-4 py-2 rounded-lg">
                                                <p className="text-xs text-gray-600">IMDb</p>
                                                <p className="text-lg font-bold text-gray-800">⭐ {movie.imdbRating}</p>
                                            </div>
                                        )}
                                        {movie.Ratings.map((rating, index) => (
                                            <div key={index} className="bg-gray-100 px-4 py-2 rounded-lg">
                                                <p className="text-xs text-gray-600">{rating.Source}</p>
                                                <p className="text-lg font-bold text-gray-800">{rating.Value}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Additional Info */}
                            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-200">
                                {movie.Released && movie.Released !== 'N/A' && (
                                    <div>
                                        <h3 className="text-xs font-semibold text-gray-600 mb-1">RELEASED</h3>
                                        <p className="text-gray-800">{movie.Released}</p>
                                    </div>
                                )}
                                {movie.Language && movie.Language !== 'N/A' && (
                                    <div>
                                        <h3 className="text-xs font-semibold text-gray-600 mb-1">LANGUAGE</h3>
                                        <p className="text-gray-800">{movie.Language}</p>
                                    </div>
                                )}
                                {movie.Country && movie.Country !== 'N/A' && (
                                    <div>
                                        <h3 className="text-xs font-semibold text-gray-600 mb-1">COUNTRY</h3>
                                        <p className="text-gray-800">{movie.Country}</p>
                                    </div>
                                )}
                                {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                                    <div>
                                        <h3 className="text-xs font-semibold text-gray-600 mb-1">BOX OFFICE</h3>
                                        <p className="text-gray-800">{movie.BoxOffice}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetailsPage;
