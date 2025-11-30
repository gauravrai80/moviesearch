/**
 * Pagination Component
 * Handles pagination controls for search results
 * @param {number} currentPage - Current page number
 * @param {number} totalResults - Total number of results from API
 * @param {Function} onPageChange - Callback when page changes
 */
const Pagination = ({ currentPage, totalResults, onPageChange }) => {
    // OMDB API returns max 10 results per page
    const resultsPerPage = 10;
    const totalPages = Math.ceil(totalResults / resultsPerPage);

    // Don't show pagination if there's only one page
    if (totalPages <= 1) {
        return null;
    }

    // Generate page numbers to display
    const getPageNumbers = () => {
        const pages = [];
        const maxPagesToShow = 5;

        let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
        let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

        // Adjust start if we're near the end
        if (endPage - startPage < maxPagesToShow - 1) {
            startPage = Math.max(1, endPage - maxPagesToShow + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }

        return pages;
    };

    const pageNumbers = getPageNumbers();

    return (
        <div className="flex justify-center items-center space-x-2 mt-8 mb-4">
            {/* Previous Button */}
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-white text-purple-700 font-semibold rounded-lg shadow-md hover:bg-purple-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                aria-label="Previous page"
            >
                ← Previous
            </button>

            {/* Page Numbers */}
            <div className="flex space-x-2">
                {/* First page if not in range */}
                {pageNumbers[0] > 1 && (
                    <>
                        <button
                            onClick={() => onPageChange(1)}
                            className="px-4 py-2 bg-white text-purple-700 font-semibold rounded-lg shadow-md hover:bg-purple-100 transition-all"
                        >
                            1
                        </button>
                        {pageNumbers[0] > 2 && <span className="px-2 py-2 text-white">...</span>}
                    </>
                )}

                {/* Page number buttons */}
                {pageNumbers.map((page) => (
                    <button
                        key={page}
                        onClick={() => onPageChange(page)}
                        className={`px-4 py-2 font-semibold rounded-lg shadow-md transition-all ${currentPage === page
                                ? 'bg-purple-600 text-white'
                                : 'bg-white text-purple-700 hover:bg-purple-100'
                            }`}
                        aria-label={`Page ${page}`}
                        aria-current={currentPage === page ? 'page' : undefined}
                    >
                        {page}
                    </button>
                ))}

                {/* Last page if not in range */}
                {pageNumbers[pageNumbers.length - 1] < totalPages && (
                    <>
                        {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
                            <span className="px-2 py-2 text-white">...</span>
                        )}
                        <button
                            onClick={() => onPageChange(totalPages)}
                            className="px-4 py-2 bg-white text-purple-700 font-semibold rounded-lg shadow-md hover:bg-purple-100 transition-all"
                        >
                            {totalPages}
                        </button>
                    </>
                )}
            </div>

            {/* Next Button */}
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-white text-purple-700 font-semibold rounded-lg shadow-md hover:bg-purple-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                aria-label="Next page"
            >
                Next →
            </button>
        </div>
    );
};

export default Pagination;
