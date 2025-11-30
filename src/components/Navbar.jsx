import { Link } from 'react-router-dom';

/**
 * Navbar Component
 * Navigation bar with links to Home, and Favorites pages
 */
const Navbar = () => {
    return (
        <nav className="bg-gradient-to-r from-purple-700 to-indigo-800 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo/Brand */}
                    <Link to="/" className="flex items-center space-x-2">
                        <span className="text-2xl">🎬</span>
                        <span className="text-white text-xl font-bold hover:text-purple-200 transition-colors">
                            Movie Search
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="flex space-x-4">
                        <Link
                            to="/"
                            className="text-white hover:bg-purple-600 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-all"
                        >
                            Home
                        </Link>
                        <Link
                            to="/favorites"
                            className="text-white hover:bg-purple-600 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center space-x-1"
                        >
                            <span>❤️</span>
                            <span>Favorites</span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
