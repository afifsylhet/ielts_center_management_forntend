import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const { user, logout, isSuperAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link to={isSuperAdmin() ? '/admin/dashboard' : '/dashboard'} className="flex items-center">
                            <h1 className="text-xl font-bold text-primary-600">IELTS Center</h1>
                            <span className="ml-2 text-sm text-gray-600">Financial Management</span>
                        </Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="text-right">
                            <p className="text-sm font-medium text-gray-900">{user?.centerName || user?.email}</p>
                            <p className="text-xs text-gray-500">
                                {isSuperAdmin() ? 'Super Admin' : 'Center Admin'}
                            </p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="btn-secondary text-sm"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
