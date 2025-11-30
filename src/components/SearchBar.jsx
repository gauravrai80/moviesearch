import { useState } from 'react';

/**
 * SearchBar Component
 * Handles movie search input with validation
 * @param {Function} onSearch - Callback function when search is triggered
 */
const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');
    const [error, setError] = useState('');

    // Handle search submission
    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate input - don't allow empty searches
        if (!query.trim()) {
            setError('Please enter a movie title');
            return;
        }

        // Clear error and trigger search
        setError('');
        onSearch(query.trim());
    };

    // Handle input change
    const handleChange = (e) => {
        setQuery(e.target.value);
        // Clear error when user starts typing
        if (error) {
            setError('');
        }
    };

    return (
        <div className="w-full max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                    <input
                        type="text"
                        value={query}
                        onChange={handleChange}
                        placeholder="Search for movies..."
                        className="w-full px-4 py-3 rounded-lg border-2 border-purple-300 focus:border-purple-500 focus:outline-none text-gray-800 placeholder-gray-500 shadow-md"
                        aria-label="Movie search input"
                    />
                    {error && (
                        <p className="text-red-300 text-sm mt-2 ml-1">{error}</p>
                    )}
                </div>
                <button
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                    aria-label="Search button"
                >
                    Search
                </button>
            </form>
        </div>
    );
};

export default SearchBar;
