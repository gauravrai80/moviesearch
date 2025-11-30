/**
 * ErrorMessage Component
 * Displays error messages to the user
 * @param {string} message - Error message to display
 */
const ErrorMessage = ({ message }) => {
    return (
        <div className="max-w-2xl mx-auto mt-8 p-6 bg-red-100 border-l-4 border-red-500 rounded-lg shadow-md">
            <div className="flex items-center">
                <span className="text-3xl mr-3">⚠️</span>
                <div>
                    <h3 className="text-red-800 font-bold text-lg">Error</h3>
                    <p className="text-red-700 mt-1">{message}</p>
                </div>
            </div>
        </div>
    );
};

export default ErrorMessage;
