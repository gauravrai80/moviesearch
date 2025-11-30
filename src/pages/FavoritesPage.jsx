import { useState, useEffect } from 'react';
import { getFavorites } from '../services/favoritesService.js';
import MovieCard from '../components/MovieCard.jsx';

/**
 * FavoritesPage Component
 * Displays all movies saved to favorites (stored in localStorage)
 */
const FavoritesPage = () => {
    const [favorites, setFavorites] = useState([]);

    // Load favorites from localStorage when component mounts
    useEffect(() => {
        loadFavorites();
    }, []);

    // Function to load favorites
    const loadFavorites = () => {
        const favs = getFavorites();
        setFavorites(favs);
    };

    // Listen for storage changes to update favorites in real-time
    // This ensures the list updates when favorites are added/removed
    useEffect(() => {
        const handleStorageChange = () => {
            loadFavorites();
        };

        // Reload favorites every time the window gains focus
        // This handles updates from the MovieCard component
        window.addEventListener('focus', handleStorageChange);

        // Also check periodically for changes
        const interval = setInterval(loadFavorites, 1000);

        return () => {
            window.removeEventListener('focus', handleStorageChange);
            clearInterval(interval);
        };
    }, []);

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Page Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        ❤️ My Favorites
                    </h1>
                    <p className="text-purple-100 text-lg">
                        Your collection of favorite movies and series
                    </p>
                </div>

                {/* Empty State */}
                {favorites.length === 0 && (
                    <div className="text-center py-12">
                        <span className="text-6xl mb-4 block">💔</span>
                        <h2 className="text-2xl font-bold text-white mb-2">No Favorites Yet</h2>
                        <p className="text-purple-100 mb-6">
                            Start adding movies to your favorites by clicking the heart icon
                        </p>
                        <a
                            href="/"
                            className="inline-block px-6 py-3 bg-white text-purple-700 font-semibold rounded-lg shadow-md hover:bg-purple-100 transition-all"
                        >
                            Browse Movies
                        </a>
                    </div>
                )}

                {/* Favorites Grid */}
                {favorites.length > 0 && (
                    <>
                        <div className="mb-4 text-white text-center">
                            <p className="text-lg">
                                You have <span className="font-bold">{favorites.length}</span> favorite{favorites.length !== 1 ? 's' : ''}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                            {favorites.map((movie) => (
                                <MovieCard key={movie.imdbID} movie={movie} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default FavoritesPage;
