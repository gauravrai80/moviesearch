// OMDB API Configuration
// Store your API key here for easy access and modification
export const API_CONFIG = {
    BASE_URL: 'https://www.omdbapi.com/',
    API_KEY: 'adfd186f',
};

// Helper function to build API URL with parameters
export const buildApiUrl = (params) => {
    const url = new URL(API_CONFIG.BASE_URL);
    url.searchParams.append('apikey', API_CONFIG.API_KEY);

    // Add all additional parameters
    Object.keys(params).forEach(key => {
        if (params[key]) {
            url.searchParams.append(key, params[key]);
        }
    });

    return url.toString();
};
