/**
 * Favorites Management Service
 * Handles storing and retrieving favorite movies from localStorage
 */

const FAVORITES_KEY = 'movieSearchFavorites';

/**
 * Get all favorites from localStorage
 * @returns {Array} - Array of favorite movie objects
 */
export const getFavorites = () => {
    try {
        const favorites = localStorage.getItem(FAVORITES_KEY);
        return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
        console.error('Error reading favorites from localStorage:', error);
        return [];
    }
};

/**
 * Add a movie to favorites
 * @param {Object} movie - Movie object to add to favorites
 */
export const addToFavorites = (movie) => {
    try {
        const favorites = getFavorites();

        // Check if movie is already in favorites
        const exists = favorites.some(fav => fav.imdbID === movie.imdbID);

        if (!exists) {
            favorites.push(movie);
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        }
    } catch (error) {
        console.error('Error adding to favorites:', error);
    }
};

/**
 * Remove a movie from favorites
 * @param {string} imdbID - IMDb ID of the movie to remove
 */
export const removeFromFavorites = (imdbID) => {
    try {
        const favorites = getFavorites();
        const updatedFavorites = favorites.filter(fav => fav.imdbID !== imdbID);
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
    } catch (error) {
        console.error('Error removing from favorites:', error);
    }
};

/**
 * Check if a movie is in favorites
 * @param {string} imdbID - IMDb ID of the movie to check
 * @returns {boolean} - True if movie is in favorites
 */
export const isFavorite = (imdbID) => {
    const favorites = getFavorites();
    return favorites.some(fav => fav.imdbID === imdbID);
};
