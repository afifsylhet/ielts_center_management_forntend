import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studentAPI } from '../../api/student.api';
import { invoiceAPI } from '../../api/invoice.api';
import { debitAPI } from '../../api/debit.api';
import { formatCurrency } from '../../utils/calcTotal';
import Reports from '../../components/reports/Reports';

const CenterDashboard = () => {
    const [stats, setStats] = useState({
        totalStudents: 0,
        totalCredits: 0,
        totalDebits: 0,
        netBalance: 0,
    });
    const [recentStudents, setRecentStudents] = useState([]);
    const [recentInvoices, setRecentInvoices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            // Fetch students
            const studentsRes = await studentAPI.getAllStudents();
            const students = studentsRes.success ? (studentsRes.data.students || []) : [];

            // Fetch invoices (credits)
            const invoicesRes = await invoiceAPI.getAllInvoices();
            const invoices = invoicesRes.success ? (invoicesRes.data.invoices || []) : [];

            // Fetch debits
            const debitsRes = await debitAPI.getAllDebits();
            const debits = debitsRes.success ? (debitsRes.data.debits || []) : [];

            // Calculate totals
            const totalCredits = invoices.reduce((sum, inv) => sum + (inv.totalAmount || 0), 0);
            const totalDebits = debits.reduce((sum, deb) => sum + (deb.totalAmount || deb.amount || 0), 0);

            setStats({
                totalStudents: students.length,
                totalCredits,
                totalDebits,
                netBalance: totalCredits - totalDebits,
            });

            // Set recent data
            setRecentStudents(students.slice(0, 5));
            setRecentInvoices(invoices.slice(0, 5));
        } catch (err) {
            console.error('Failed to fetch dashboard data:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-gray-600">Loading dashboard...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card bg-primary-50 border border-primary-200">
                    <h3 className="text-sm font-medium text-primary-600">Total Students</h3>
                    <p className="text-3xl font-bold text-primary-900 mt-2">{stats.totalStudents}</p>
                    <Link to="/students" className="text-sm text-primary-600 hover:text-primary-800 mt-2 inline-block">
                        View all →
                    </Link>
                </div>

                <div className="card bg-green-50 border border-green-200">
                    <h3 className="text-sm font-medium text-green-600">Total Credits</h3>
                    <p className="text-3xl font-bold text-green-900 mt-2">{formatCurrency(stats.totalCredits)}</p>
                    <Link to="/invoices" className="text-sm text-green-600 hover:text-green-800 mt-2 inline-block">
                        View invoices →
                    </Link>
                </div>

                <div className="card bg-red-50 border border-red-200">
                    <h3 className="text-sm font-medium text-red-600">Total Debits</h3>
                    <p className="text-3xl font-bold text-red-900 mt-2">{formatCurrency(stats.totalDebits)}</p>
                    <Link to="/debits" className="text-sm text-red-600 hover:text-red-800 mt-2 inline-block">
                        View debits →
                    </Link>
                </div>

                <div className={`card border-2 ${stats.netBalance >= 0 ? 'bg-blue-50 border-blue-200' : 'bg-orange-50 border-orange-200'}`}>
                    <h3 className={`text-sm font-medium ${stats.netBalance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                        Net Balance
                    </h3>
                    <p className={`text-3xl font-bold mt-2 ${stats.netBalance >= 0 ? 'text-blue-900' : 'text-orange-900'}`}>
                        {formatCurrency(stats.netBalance)}
                    </p>
                    <p className="text-xs text-gray-600 mt-2">Credits - Debits</p>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Students */}
                <div className="card">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-gray-900">Recent Students</h2>
                        <Link to="/students" className="text-sm text-primary-600 hover:text-primary-800">
                            View all
                        </Link>
                    </div>

                    {recentStudents.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">No students yet</p>
                    ) : (
                        <div className="space-y-3">
                            {recentStudents.map((student) => (
                                <div key={student._id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                    <div>
                                        <p className="font-medium text-gray-900">{student.name}</p>
                                        <p className="text-sm text-gray-600">{student.email}</p>
                                    </div>
                                    <span className={`px-2 py-1 text-xs rounded-full ${student.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                        }`}>
                                        {student.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Recent Invoices */}
                <div className="card">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-gray-900">Recent Invoices</h2>
                        <Link to="/invoices" className="text-sm text-primary-600 hover:text-primary-800">
                            View all
                        </Link>
                    </div>

                    {recentInvoices.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">No invoices yet</p>
                    ) : (
                        <div className="space-y-3">
                            {recentInvoices.map((invoice) => (
                                <div key={invoice._id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                    <div>
                                        <p className="font-medium text-gray-900">{invoice.invoiceNo}</p>
                                        <p className="text-sm text-gray-600">
                                            {new Date(invoice.date).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <p className="font-semibold text-green-600">{formatCurrency(invoice.totalAmount)}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    <Link
                        to="/students/new"
                        className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-center"
                    >
                        <svg className="w-8 h-8 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <p className="font-medium text-gray-700">Add New Student</p>
                    </Link>

                    <Link
                        to="/invoices/new"
                        className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-center"
                    >
                        <svg className="w-8 h-8 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p className="font-medium text-gray-700">Create Invoice</p>
                    </Link>

                    <Link
                        to="/debits/new"
                        className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-red-500 hover:bg-red-50 transition-colors text-center"
                    >
                        <svg className="w-8 h-8 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <p className="font-medium text-gray-700">Add Debit Entry</p>
                    </Link>

                    <Link
                        to="/teachers/new"
                        className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors text-center"
                    >
                        <svg className="w-8 h-8 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <p className="font-medium text-gray-700">Add Teacher</p>
                    </Link>

                    <Link
                        to="/staff/new"
                        className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 transition-colors text-center"
                    >
                        <svg className="w-8 h-8 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <p className="font-medium text-gray-700">Add Staff Member</p>
                    </Link>
                </div>
            </div>

            {/* Reports Section */}
            <Reports />
        </div>
    );
};

export default CenterDashboard;
