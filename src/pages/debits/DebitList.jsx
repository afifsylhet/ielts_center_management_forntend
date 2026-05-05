import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { debitAPI } from '../../api/debit.api';
import { formatCurrency } from '../../utils/calcTotal';

const DebitList = () => {
    const [debits, setDebits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        category: '',
    });

    useEffect(() => {
        fetchDebits();
    }, [filters]);

    const fetchDebits = async () => {
        try {
            setLoading(true);
            const response = await debitAPI.getAllDebits(filters);
            if (response.success) {
                // Backend returns { data: { debits: [...], totalExpense: ..., pagination: {...} } }
                setDebits(response.data.debits || []);
            }
        } catch (err) {
            console.error('Failed to fetch debits:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (debitId) => {
        if (window.confirm('Are you sure you want to delete this debit entry?')) {
            try {
                await debitAPI.deleteDebit(debitId);
                fetchDebits();
            } catch (err) {
                alert('Failed to delete debit');
            }
        }
    };

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value,
        });
    };

    const categories = [
        { value: 'rent', label: 'Rent' },
        { value: 'salary', label: 'Salary' },
        { value: 'material', label: 'Material' },
        { value: 'utility', label: 'Utility' },
        { value: 'maintenance', label: 'Maintenance' },
        { value: 'transportation', label: 'Transportation' },
        { value: 'office_supplies', label: 'Office Supplies' },
        { value: 'other', label: 'Other' },
    ];

    const formatLabel = (value) => {
        if (!value) return '';
        return value.split('_').map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    };

    const months = [
        { value: 1, label: 'January' },
        { value: 2, label: 'February' },
        { value: 3, label: 'March' },
        { value: 4, label: 'April' },
        { value: 5, label: 'May' },
        { value: 6, label: 'June' },
        { value: 7, label: 'July' },
        { value: 8, label: 'August' },
        { value: 9, label: 'September' },
        { value: 10, label: 'October' },
        { value: 11, label: 'November' },
        { value: 12, label: 'December' },
    ];

    const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-gray-600">Loading debits...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Debit Entries</h1>
                <Link to="/debits/new" className="btn-primary">
                    + Add New Debit
                </Link>
            </div>

            {/* Filters */}
            <div className="card">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
                        <select
                            name="month"
                            value={filters.month}
                            onChange={handleFilterChange}
                            className="input-field"
                        >
                            {months.map((month) => (
                                <option key={month.value} value={month.value}>
                                    {month.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                        <select
                            name="year"
                            value={filters.year}
                            onChange={handleFilterChange}
                            className="input-field"
                        >
                            {years.map((year) => (
                                <option key={year} value={year}>
                                    {year}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                            name="category"
                            value={filters.category}
                            onChange={handleFilterChange}
                            className="input-field"
                        >
                            <option value="">All Categories</option>
                            {categories.map((cat) => (
                                <option key={cat.value} value={cat.value}>
                                    {cat.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Debits Table */}
            <div className="card">
                <div className="table-container">
                    <table className="table-standard">
                        <thead className="table-header">
                            <tr>
                                <th className="table-th">Voucher No</th>
                                <th className="table-th">Date</th>
                                <th className="table-th">Category</th>
                                <th className="table-th">Payee</th>
                                <th className="table-th">Payment Method</th>
                                <th className="table-th">Amount</th>
                                <th className="table-th">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {debits.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="table-td text-center text-gray-500">
                                        No debit entries found
                                    </td>
                                </tr>
                            ) : (
                                debits.map((debit) => (
                                    <tr key={debit._id}>
                                        <td className="table-td font-mono text-sm">
                                            {debit.voucherNo || 'N/A'}
                                        </td>
                                        <td className="table-td">
                                            {new Date(debit.date).toLocaleDateString()}
                                        </td>
                                        <td className="table-td">
                                            <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm">
                                                {formatLabel(debit.category)}
                                            </span>
                                        </td>
                                        <td className="table-td">{debit.payeeName}</td>
                                        <td className="table-td">
                                            <span className="text-sm text-gray-600">
                                                {formatLabel(debit.paymentMethod)}
                                            </span>
                                        </td>
                                        <td className="table-td font-semibold text-red-600">
                                            {formatCurrency(debit.totalAmount)}
                                        </td>
                                        <td className="table-td">
                                            <div className="flex space-x-2">
                                                <Link
                                                    to={`/debits/${debit._id}/print`}
                                                    className="text-primary-600 hover:text-primary-800 font-medium text-sm"
                                                >
                                                    View
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(debit._id)}
                                                    className="text-red-600 hover:text-red-800 font-medium text-sm"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Total Summary */}
            {debits.length > 0 && (
                <div className="card bg-red-50">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold text-red-900">Total Debits</h3>
                        <p className="text-2xl font-bold text-red-900">
                            {formatCurrency(
                                debits.reduce((sum, deb) => sum + (deb.totalAmount || 0), 0)
                            )}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DebitList;
