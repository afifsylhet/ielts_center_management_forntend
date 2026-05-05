import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { invoiceAPI } from '../../api/invoice.api';
import { formatCurrency } from '../../utils/calcTotal';

const InvoiceList = () => {
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchInvoices();
    }, []);

    const fetchInvoices = async () => {
        try {
            setLoading(true);
            const response = await invoiceAPI.getAllInvoices();
            if (response.success) {
                // Backend returns { data: { invoices: [...], pagination: {...} } }
                setInvoices(response.data.invoices || []);
            }
        } catch (err) {
            console.error('Failed to fetch invoices:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (invoiceId) => {
        if (window.confirm('Are you sure you want to delete this invoice?')) {
            try {
                await invoiceAPI.deleteInvoice(invoiceId);
                fetchInvoices();
            } catch (err) {
                alert('Failed to delete invoice');
            }
        }
    };

    const filteredInvoices = invoices.filter((invoice) => {
        const search = searchTerm.toLowerCase();
        return (
            invoice.invoiceNo?.toLowerCase().includes(search) ||
            invoice.studentName?.toLowerCase().includes(search)
        );
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-gray-600">Loading invoices...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
                <Link to="/invoices/new" className="btn-primary">
                    + Create New Invoice
                </Link>
            </div>

            {/* Search */}
            <div className="card">
                <input
                    type="text"
                    placeholder="Search by invoice number or student name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field"
                />
            </div>

            {/* Invoices Table */}
            <div className="card">
                <div className="table-container">
                    <table className="table-standard">
                        <thead className="table-header">
                            <tr>
                                <th className="table-th">Invoice No</th>
                                <th className="table-th">Date</th>
                                <th className="table-th">Student Name</th>
                                <th className="table-th">Amount</th>
                                <th className="table-th">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredInvoices.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="table-td text-center text-gray-500">
                                        No invoices found
                                    </td>
                                </tr>
                            ) : (
                                filteredInvoices.map((invoice) => (
                                    <tr key={invoice._id}>
                                        <td className="table-td font-medium">{invoice.invoiceNo}</td>
                                        <td className="table-td">
                                            {new Date(invoice.date).toLocaleDateString()}
                                        </td>
                                        <td className="table-td">{invoice.studentName || '-'}</td>
                                        <td className="table-td font-semibold text-green-600">
                                            {formatCurrency(invoice.totalAmount)}
                                        </td>
                                        <td className="table-td">
                                            <div className="flex space-x-2">
                                                <Link
                                                    to={`/invoices/${invoice._id}`}
                                                    className="text-primary-600 hover:text-primary-800 font-medium text-sm"
                                                >
                                                    View
                                                </Link>
                                                <Link
                                                    to={`/invoices/${invoice._id}/print`}
                                                    className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                                                >
                                                    Print
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(invoice._id)}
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
            {filteredInvoices.length > 0 && (
                <div className="card bg-green-50">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold text-green-900">Total Credits</h3>
                        <p className="text-2xl font-bold text-green-900">
                            {formatCurrency(
                                filteredInvoices.reduce((sum, inv) => sum + (inv.totalAmount || 0), 0)
                            )}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InvoiceList;
