import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        centerName: '',
        centerEmail: '',
        centerPhone: '',
        centerAddress: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            const { confirmPassword, ...registerData } = formData;
            const result = await register(registerData);

            if (result.success) {
                navigate('/waiting-approval');
            } else {
                setError(result.message);
            }
        } catch (err) {
            setError('An unexpected error occurred. Please try again.');
            console.error('Registration error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 py-12">
            <div className="max-w-md w-full mx-4">
                <div className="card">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">IELTS Center</h1>
                        <p className="text-gray-600 mt-2">Financial Management System</p>
                    </div>

                    <h2 className="text-2xl font-semibold text-gray-900 mb-6">Register Your Center</h2>

                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                Admin Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="John Doe"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Admin Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="john@example.com"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="centerName" className="block text-sm font-medium text-gray-700 mb-1">
                                Center Name
                            </label>
                            <input
                                type="text"
                                id="centerName"
                                name="centerName"
                                value={formData.centerName}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="ABC IELTS Center"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="centerEmail" className="block text-sm font-medium text-gray-700 mb-1">
                                Center Email Address
                            </label>
                            <input
                                type="email"
                                id="centerEmail"
                                name="centerEmail"
                                value={formData.centerEmail}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="info@abcielts.com"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="centerPhone" className="block text-sm font-medium text-gray-700 mb-1">
                                Center Phone Number
                            </label>
                            <input
                                type="tel"
                                id="centerPhone"
                                name="centerPhone"
                                value={formData.centerPhone}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="+880 1XXX-XXXXXX"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="centerAddress" className="block text-sm font-medium text-gray-700 mb-1">
                                Center Address
                            </label>
                            <textarea
                                id="centerAddress"
                                name="centerAddress"
                                value={formData.centerAddress}
                                onChange={handleChange}
                                rows="3"
                                className="input-field"
                                placeholder="123 Main Street, City, Country"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="input-field"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="input-field"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary"
                        >
                            {loading ? 'Registering...' : 'Register'}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Already have an account?{' '}
                            <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium">
                                Login here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
