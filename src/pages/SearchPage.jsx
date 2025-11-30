import { useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import MovieCard from '../components/MovieCard.jsx';
import Pagination from '../components/Pagination.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { searchMovies } from '../services/omdbService.js';

/**
 * SearchPage Component
 * Main search page with search bar, type filter, results grid, and pagination
 */
const SearchPage = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState(''); // For type filter

    /**
     * Fetch movies from OMDB API
     * IMPORTANT: Type filtering is done via API parameter, NOT array.filter()
     */
    const fetchMovies = async (query, page = 1, type = '') => {
        setLoading(true);
        setError('');

        try {
            // Call API service with type parameter for filtering
            const data = await searchMovies(query, page, type);

            setMovies(data.Search || []);
            setTotalResults(parseInt(data.totalResults) || 0);
            setCurrentPage(page);
        } catch (err) {
            setError(err.message || 'Failed to fetch movies. Please try again.');
            setMovies([]);
            setTotalResults(0);
        } finally {
            setLoading(false);
        }
    };

    // Handle search submission
    const handleSearch = (query) => {
        setSearchQuery(query);
        setCurrentPage(1);
        fetchMovies(query, 1, selectedType);
    };

    // Handle page change
    const handlePageChange = (page) => {
        fetchMovies(searchQuery, page, selectedType);
        // Scroll to top when page changes
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Handle type filter change
    // IMPORTANT: This triggers a new API request with the type parameter
    const handleTypeChange = (e) => {
        const newType = e.target.value;
        setSelectedType(newType);

        // If there's an active search, re-fetch with new type filter
        if (searchQuery) {
            setCurrentPage(1);
            fetchMovies(searchQuery, 1, newType);
        }
    };

    return (
        <div className="min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Page Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Discover Movies
                    </h1>
                    <p className="text-purple-100 text-lg">
                        Search thousands of movies, series, and episodes
                    </p>
                </div>

                {/* Search Bar */}
                <div className="mb-6">
                    <SearchBar onSearch={handleSearch} />
                </div>

                {/* Type Filter Dropdown */}
                {/* IMPORTANT: This uses OMDB API's type parameter, NOT array.filter() */}
                <div className="flex justify-center mb-8">
                    <div className="bg-white rounded-lg shadow-md px-4 py-2">
                        <label htmlFor="type-filter" className="text-gray-700 font-semibold mr-3">
                            Filter by Type:
                        </label>
                        <select
                            id="type-filter"
                            value={selectedType}
                            onChange={handleTypeChange}
                            className="px-4 py-2 border-2 border-purple-300 rounded-lg focus:border-purple-500 focus:outline-none text-gray-800 cursor-pointer"
                            aria-label="Filter movies by type"
                        >
                            <option value="">All Types</option>
                            <option value="movie">Movies</option>
                            <option value="series">Series</option>
                            <option value="episode">Episodes</option>
                        </select>
                    </div>
                </div>

                {/* Loading State */}
                {loading && <Loader />}

                {/* Error State */}
                {error && <ErrorMessage message={error} />}

                {/* No Results State */}
                {!loading && !error && searchQuery && movies.length === 0 && (
                    <div className="text-center py-12">
                        <span className="text-6xl mb-4 block">🔍</span>
                        <h2 className="text-2xl font-bold text-white mb-2">No Results Found</h2>
                        <p className="text-purple-100">
                            Try searching with a different keyword or filter
                        </p>
                    </div>
                )}

                {/* Initial State (no search yet) */}
                {!loading && !error && !searchQuery && (
                    <div className="text-center py-12">
                        <span className="text-6xl mb-4 block">🎬</span>
                        <h2 className="text-2xl font-bold text-white mb-2">Start Your Search</h2>
                        <p className="text-purple-100">
                            Enter a movie title above to begin exploring
                        </p>
                    </div>
                )}

                {/* Results Grid */}
                {!loading && !error && movies.length > 0 && (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                            {movies.map((movie) => (
                                <MovieCard key={movie.imdbID} movie={movie} />
                            ))}
                        </div>

                        {/* Pagination */}
                        <Pagination
                            currentPage={currentPage}
                            totalResults={totalResults}
                            onPageChange={handlePageChange}
                        />
                    </>
                )}
            </div>
        </div>
    );
};

export default SearchPage;
