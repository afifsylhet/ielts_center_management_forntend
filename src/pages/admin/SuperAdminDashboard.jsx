import { useState, useEffect } from 'react';
import { adminAPI } from '../../api/admin.api';

const SuperAdminDashboard = () => {
    const [centers, setCenters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState('all'); // all, pending, approved, rejected

    useEffect(() => {
        fetchCenters();
    }, []);

    const fetchCenters = async () => {
        try {
            setLoading(true);
            const response = await adminAPI.getAllCenters();
            if (response.success) {
                // Backend returns { centers: [...], pagination: {...} }
                setCenters(response.data.centers || []);
            }
        } catch (err) {
            setError('Failed to fetch centers');
            console.error('Error fetching centers:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (centerId) => {
        try {
            const response = await adminAPI.approveCenter(centerId);
            if (response.success) {
                fetchCenters();
            }
        } catch (err) {
            alert('Failed to approve center');
        }
    };

    const handleReject = async (centerId) => {
        if (window.confirm('Are you sure you want to reject this center?')) {
            try {
                const response = await adminAPI.rejectCenter(centerId);
                if (response.success) {
                    fetchCenters();
                }
            } catch (err) {
                alert('Failed to reject center');
            }
        }
    };

    const handleDeactivate = async (centerId) => {
        if (window.confirm('Are you sure you want to deactivate this center?')) {
            try {
                console.log('Deactivating center:', centerId);
                const response = await adminAPI.deactivateCenter(centerId);
                console.log('Deactivate response:', response);
                
                if (response.success) {
                    alert('Center deactivated successfully!');
                    fetchCenters();
                } else {
                    const errorMsg = response.message || 'Failed to deactivate center';
                    console.error('Deactivate failed:', errorMsg);
                    alert(`Failed to deactivate center: ${errorMsg}`);
                }
            } catch (err) {
                console.error('Error deactivating center:', err);
                console.error('Error response:', err.response);
                
                let errorMessage = 'Unknown error occurred';
                if (err.response) {
                    errorMessage = err.response.data?.message || `Server error: ${err.response.status}`;
                } else if (err.request) {
                    errorMessage = 'No response from server. Please check if the backend is running.';
                } else {
                    errorMessage = err.message;
                }
                
                alert(`Failed to deactivate center: ${errorMessage}`);
            }
        }
    };

    const handleActivate = async (centerId) => {
        if (window.confirm('Are you sure you want to activate this center?')) {
            try {
                const response = await adminAPI.activateCenter(centerId);
                if (response.success) {
                    alert('Center activated successfully!');
                    fetchCenters();
                } else {
                    const errorMsg = response.message || 'Failed to activate center';
                    alert(`Failed to activate center: ${errorMsg}`);
                }
            } catch (err) {
                console.error('Error activating center:', err);
                const errorMessage = err.response?.data?.message || err.message || 'Unknown error occurred';
                alert(`Failed to activate center: ${errorMessage}`);
            }
        }
    };

    const getStatusBadge = (center) => {
        // Get status from the first user (center admin)
        const userStatus = center.users && center.users.length > 0 ? center.users[0].status : 'unknown';
        const isActive = center.isActive !== false; // Default to true if not set

        // If center is deactivated, show that status
        if (!isActive && userStatus === 'approved') {
            return (
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    Inactive
                </span>
            );
        }

        const statusClasses = {
            pending: 'bg-yellow-100 text-yellow-800',
            approved: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800',
            unknown: 'bg-gray-100 text-gray-800',
        };

        return (
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusClasses[userStatus]}`}>
                {userStatus.charAt(0).toUpperCase() + userStatus.slice(1)}
            </span>
        );
    };

    const filteredCenters = centers.filter((center) => {
        if (filter === 'all') return true;
        // Filter by user status
        const userStatus = center.users && center.users.length > 0 ? center.users[0].status : 'unknown';
        return userStatus === filter;
    });

    const stats = {
        total: centers.length,
        pending: centers.filter((c) => c.users && c.users.length > 0 && c.users[0].status === 'pending').length,
        approved: centers.filter((c) => c.users && c.users.length > 0 && c.users[0].status === 'approved').length,
        rejected: centers.filter((c) => c.users && c.users.length > 0 && c.users[0].status === 'rejected').length,
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-gray-600">Loading...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Super Admin Dashboard</h1>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="card bg-primary-50 border border-primary-200">
                    <h3 className="text-sm font-medium text-primary-600">Total Centers</h3>
                    <p className="text-3xl font-bold text-primary-900 mt-2">{stats.total}</p>
                </div>
                <div className="card bg-yellow-50 border border-yellow-200">
                    <h3 className="text-sm font-medium text-yellow-600">Pending Approval</h3>
                    <p className="text-3xl font-bold text-yellow-900 mt-2">{stats.pending}</p>
                </div>
                <div className="card bg-green-50 border border-green-200">
                    <h3 className="text-sm font-medium text-green-600">Approved</h3>
                    <p className="text-3xl font-bold text-green-900 mt-2">{stats.approved}</p>
                </div>
                <div className="card bg-red-50 border border-red-200">
                    <h3 className="text-sm font-medium text-red-600">Rejected</h3>
                    <p className="text-3xl font-bold text-red-900 mt-2">{stats.rejected}</p>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="card">
                <div className="flex space-x-4 border-b pb-4 mb-4">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-lg font-medium ${filter === 'all'
                            ? 'bg-primary-100 text-primary-700'
                            : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        All Centers
                    </button>
                    <button
                        onClick={() => setFilter('pending')}
                        className={`px-4 py-2 rounded-lg font-medium ${filter === 'pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        Pending
                    </button>
                    <button
                        onClick={() => setFilter('approved')}
                        className={`px-4 py-2 rounded-lg font-medium ${filter === 'approved'
                            ? 'bg-green-100 text-green-700'
                            : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        Approved
                    </button>
                    <button
                        onClick={() => setFilter('rejected')}
                        className={`px-4 py-2 rounded-lg font-medium ${filter === 'rejected'
                            ? 'bg-red-100 text-red-700'
                            : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        Rejected
                    </button>
                </div>

                {/* Centers Table */}
                <div className="table-container">
                    <table className="table-standard">
                        <thead className="table-header">
                            <tr>
                                <th className="table-th">Center Name</th>
                                <th className="table-th">Email</th>
                                <th className="table-th">Contact</th>
                                <th className="table-th">Address</th>
                                <th className="table-th">Status</th>
                                <th className="table-th">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredCenters.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="table-td text-center text-gray-500">
                                        No centers found
                                    </td>
                                </tr>
                            ) : (
                                filteredCenters.map((center) => {
                                    const userStatus = center.users && center.users.length > 0 ? center.users[0].status : 'unknown';
                                    const isActive = center.isActive !== false;
                                    return (
                                        <tr key={center._id}>
                                            <td className="table-td font-medium">{center.name}</td>
                                            <td className="table-td">{center.email}</td>
                                            <td className="table-td">{center.phone}</td>
                                            <td className="table-td">{center.address}</td>
                                            <td className="table-td">{getStatusBadge(center)}</td>
                                            <td className="table-td">
                                                <div className="flex space-x-2">
                                                    {userStatus === 'pending' && (
                                                        <>
                                                            <button
                                                                onClick={() => handleApprove(center._id)}
                                                                className="text-green-600 hover:text-green-800 font-medium text-sm"
                                                            >
                                                                Approve
                                                            </button>
                                                            <button
                                                                onClick={() => handleReject(center._id)}
                                                                className="text-red-600 hover:text-red-800 font-medium text-sm"
                                                            >
                                                                Reject
                                                            </button>
                                                        </>
                                                    )}
                                                    {userStatus === 'approved' && isActive && (
                                                        <button
                                                            onClick={() => handleDeactivate(center._id)}
                                                            className="text-orange-600 hover:text-orange-800 font-medium text-sm"
                                                        >
                                                            Deactivate
                                                        </button>
                                                    )}
                                                    {userStatus === 'approved' && !isActive && (
                                                        <button
                                                            onClick={() => handleActivate(center._id)}
                                                            className="text-green-600 hover:text-green-800 font-medium text-sm"
                                                        >
                                                            Activate
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SuperAdminDashboard;
