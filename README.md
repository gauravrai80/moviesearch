# Movie Search Web Application

A modern, responsive movie search application built with React.js and the OMDB API. Search for movies, series, and episodes, view detailed information, and save your favorites.

## 🎬 Features

- **Search Functionality**: Search thousands of movies, series, and episodes using the OMDB API
- **Type Filtering**: Filter results by type (movie, series, episode) using OMDB API parameters
- **Pagination**: Navigate through search results with smart pagination controls
- **Movie Details**: View comprehensive information including plot, cast, ratings, and more
- **Favorites Management**: Save favorite movies to localStorage for persistent access
- **Responsive Design**: Beautiful, mobile-friendly interface built with Tailwind CSS
- **Error Handling**: User-friendly error messages and loading states
- **SEO Optimized**: Proper meta tags and semantic HTML

## 🛠️ Tech Stack

- **React.js** (v18.2.0) - UI library
- **React Router DOM** (v6.20.0) - Client-side routing
- **Vite** (v5.0.8) - Build tool and dev server
- **Tailwind CSS** (v3.3.6) - Utility-first CSS framework
- **OMDB API** - Movie data source

## 📁 Project Structure

```
moviesearch/
├── public/
│   └── _redirects              # Netlify routing configuration
├── src/
│   ├── components/             # Reusable components
│   │   ├── ErrorMessage.jsx    # Error display component
│   │   ├── Loader.jsx          # Loading spinner
│   │   ├── MovieCard.jsx       # Movie card with favorites
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── Pagination.jsx      # Pagination controls
│   │   └── SearchBar.jsx       # Search input component
│   ├── config/
│   │   └── api.js              # API configuration and key
│   ├── pages/                  # Page components
│   │   ├── FavoritesPage.jsx   # Favorites list page
│   │   ├── MovieDetailsPage.jsx # Movie details page
│   │   └── SearchPage.jsx      # Main search page
│   ├── services/               # API and data services
│   │   ├── favoritesService.js # localStorage management
│   │   └── omdbService.js      # OMDB API calls
│   ├── App.jsx                 # Main app component with routing
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles and Tailwind
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
└── postcss.config.js           # PostCSS configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or navigate to the project directory:
```bash
cd moviesearch
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## 📝 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production (outputs to `dist/` folder)
- `npm run preview` - Preview production build locally

## 🔑 API Configuration

The OMDB API key is stored in `src/config/api.js`:

```javascript
export const API_CONFIG = {
  BASE_URL: 'http://www.omdbapi.com/',
  API_KEY: 'adfd186f',
};
```

To use your own API key:
1. Get a free API key from [OMDB API](http://www.omdbapi.com/apikey.aspx)
2. Update the `API_KEY` value in `src/config/api.js`

## 🌐 Deployment to Netlify

### Option 1: Drag and Drop

1. Build the project:
```bash
npm run build
```

2. Drag the `dist/` folder to [Netlify Drop](https://app.netlify.com/drop)

### Option 2: Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --prod --dir=dist
```

### Option 3: Git Integration

1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Deploy!

**Note**: The `public/_redirects` file ensures React Router works correctly on Netlify by redirecting all routes to `index.html`.

## 🎨 Features Breakdown

### Search Page
- Real-time movie search with OMDB API
- Type filter dropdown (movie/series/episode) using API parameters
- Responsive grid layout for results
- Pagination with smart page number display
- Empty state and error handling

### Movie Details Page
- Comprehensive movie information
- Full plot, cast, director, ratings
- Add/remove from favorites
- Responsive layout with poster and details

### Favorites Page
- View all saved favorites
- Persisted in localStorage
- Real-time updates when favorites change
- Empty state with call-to-action

## 🔧 Key Implementation Details

### Type Filtering
The type filter uses the OMDB API's `type` parameter, **NOT** JavaScript's `array.filter()`. When a user selects a type, a new API request is made:

```javascript
// Example: Filter by movies only
http://www.omdbapi.com/?apikey=adfd186f&s=batman&type=movie
```

### Favorites Management
Favorites are stored in localStorage using a dedicated service (`favoritesService.js`):
- `getFavorites()` - Retrieve all favorites
- `addToFavorites(movie)` - Add a movie
- `removeFromFavorites(imdbID)` - Remove a movie
- `isFavorite(imdbID)` - Check if favorited

### Pagination
OMDB API returns 10 results per page. The pagination component:
- Calculates total pages from `totalResults`
- Shows smart page number range
- Includes Previous/Next buttons
- Scrolls to top on page change

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Mobile: 1 column grid
- Tablet (sm): 2 columns
- Desktop (md): 3 columns
- Large (lg): 4 columns
- Extra Large (xl): 5 columns

## 🎯 Code Quality

- **Clean Code**: Functional components with React Hooks
- **Comments**: Comprehensive JSDoc-style comments
- **Error Handling**: Try-catch blocks with user-friendly messages
- **Validation**: Input validation for search queries
- **Accessibility**: ARIA labels and semantic HTML
- **SEO**: Meta tags and proper heading structure

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- [OMDB API](http://www.omdbapi.com/) for movie data
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Vite](https://vitejs.dev/) for blazing fast development

---

**Built with ❤️ using React.js and OMDB API**
