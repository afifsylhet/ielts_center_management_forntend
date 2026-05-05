import { Link } from 'react-router-dom';

const WaitingApproval = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100">
            <div className="max-w-md w-full mx-4">
                <div className="card text-center">
                    <div className="mb-6">
                        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
                            <svg
                                className="w-10 h-10 text-yellow-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Registration Successful!</h2>

                    <p className="text-gray-600 mb-6">
                        Your center registration has been submitted successfully. Please wait for the Super Admin to approve your account.
                    </p>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                        <p className="text-sm text-yellow-800">
                            <strong>Important:</strong> You will be able to login only after your account is approved by the Super Admin.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <p className="text-sm text-gray-600">
                            You will receive an email notification once your account is approved.
                        </p>

                        <Link
                            to="/login"
                            className="inline-block text-primary-600 hover:text-primary-700 font-medium"
                        >
                            Back to Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WaitingApproval;
