import { buildApiUrl } from '../config/api.js';

/**
 * Search for movies by title with optional filters
 * @param {string} query - The search query (movie title)
 * @param {number} page - Page number for pagination (default: 1)
 * @param {string} type - Filter by type: 'movie', 'series', or 'episode' (optional)
 * @returns {Promise<Object>} - API response with search results
 */
export const searchMovies = async (query, page = 1, type = '') => {
    try {
        // Build API URL with search parameters
        // IMPORTANT: Using OMDB API's 'type' parameter for filtering, NOT array.filter()
        const params = {
            s: query,      // Search query
            page: page,    // Pagination
        };

        // Only add type parameter if it's provided
        if (type) {
            params.type = type;
        }

        const url = buildApiUrl(params);
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

        // Check if API returned an error
        if (data.Response === 'False') {
            throw new Error(data.Error || 'Failed to fetch movies');
        }

        return data;
    } catch (error) {
        console.error('Error searching movies:', error);
        throw error;
    }
};

/**
 * Get detailed information about a movie by IMDb ID
 * @param {string} id - IMDb ID of the movie
 * @returns {Promise<Object>} - API response with movie details
 */
export const getMovieDetailsById = async (id) => {
    try {
        // Build API URL with movie ID and full plot
        const params = {
            i: id,           // IMDb ID
            plot: 'full',    // Get full plot instead of short
        };

        const url = buildApiUrl(params);
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

        // Check if API returned an error
        if (data.Response === 'False') {
            throw new Error(data.Error || 'Failed to fetch movie details');
        }

        return data;
    } catch (error) {
        console.error('Error fetching movie details:', error);
        throw error;
    }
};
