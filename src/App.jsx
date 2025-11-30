import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import SearchPage from './pages/SearchPage.jsx';
import MovieDetailsPage from './pages/MovieDetailsPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';

/**
 * Main App Component
 * Sets up routing and layout structure
 */
function App() {
    return (
        <Router>
            <div className="min-h-screen">
                {/* Navigation Bar - appears on all pages */}
                <Navbar />

                {/* Main Content Area */}
                <main>
                    <Routes>
                        {/* Home/Search Page */}
                        <Route path="/" element={<SearchPage />} />

                        {/* Movie Details Page */}
                        <Route path="/movie/:id" element={<MovieDetailsPage />} />

                        {/* Favorites Page */}
                        <Route path="/favorites" element={<FavoritesPage />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
