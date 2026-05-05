const ErrorMessage = ({ message, onRetry }) => {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
                <div className="text-red-600 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h2>
                <p className="text-gray-600 mb-4">{message || 'An error occurred'}</p>
                {onRetry && (
                    <button onClick={onRetry} className="btn-primary">
                        Try Again
                    </button>
                )}
            </div>
        </div>
    );
};

export default ErrorMessage;
