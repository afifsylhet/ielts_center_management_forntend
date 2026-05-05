import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api/auth.api';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(null);

    const logout = () => {
        authAPI.logout();
        setToken(null);
        setUser(null);
    };

    useEffect(() => {
        const initAuth = async () => {
            const storedToken = localStorage.getItem('token');
            const storedUser = localStorage.getItem('user');

            if (storedToken && storedUser) {
                try {
                    setToken(storedToken);
                    setUser(JSON.parse(storedUser));
                } catch (error) {
                    console.error('Auth initialization error:', error);
                    logout();
                }
            }
            setLoading(false);
        };

        initAuth();
    }, []);

    const login = async (credentials) => {
        try {
            const response = await authAPI.login(credentials);
            console.log('API Response:', response);

            // Handle different response structures
            if (response.success) {
                const userData = response.data || response;
                const userToken = userData.token;
                const userInfo = userData.user;

                console.log('Token:', userToken);
                console.log('User:', userInfo);

                if (userToken && userInfo) {
                    localStorage.setItem('token', userToken);
                    localStorage.setItem('user', JSON.stringify(userInfo));
                    setToken(userToken);
                    setUser(userInfo);
                    console.log('Login successful - State updated');
                    return { success: true, data: response };
                } else {
                    console.error('Missing token or user in response');
                    return { success: false, message: 'Invalid response structure from server' };
                }
            } else {
                console.error('Response not successful:', response);
                return { success: false, message: response.message || 'Login failed' };
            }
        } catch (error) {
            console.error('Login error:', error);
            const message = error.response?.data?.message || error.message || 'Login failed. Please check your connection.';
            return { success: false, message };
        }
    };

    const register = async (userData) => {
        try {
            const data = await authAPI.register(userData);
            return { success: true, data };
        } catch (error) {
            const message = error.response?.data?.message || 'Registration failed';
            return { success: false, message };
        }
    };

    const isAuthenticated = () => {
        return !!token && !!user;
    };

    const isSuperAdmin = () => {
        return user?.role === 'super_admin';
    };

    const isCenterAdmin = () => {
        return user?.role === 'center_admin';
    };

    const value = {
        user,
        token,
        loading,
        login,
        register,
        logout,
        isAuthenticated,
        isSuperAdmin,
        isCenterAdmin,
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-lg text-gray-600">Loading...</div>
            </div>
        );
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
