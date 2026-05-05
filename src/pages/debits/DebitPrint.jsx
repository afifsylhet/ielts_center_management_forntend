import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { debitAPI } from '../../api/debit.api';
import { formatCurrency } from '../../utils/calcTotal';
import { handlePrint, formatDate } from '../../utils/printHelper';
import { useAuth } from '../../context/AuthContext';

const DebitPrint = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [debit, setDebit] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDebit();
    }, [id]);

    const fetchDebit = async () => {
        try {
            setLoading(true);
            const response = await debitAPI.getDebitById(id);
            if (response.success) {
                setDebit(response.data);
            }
        } catch (err) {
            console.error('Failed to fetch debit:', err);
        } finally {
            setLoading(false);
        }
    };

    const formatLabel = (value) => {
        if (!value) return '';
        return value.split('_').map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-gray-600">Loading debit voucher...</div>
            </div>
        );
    }

    if (!debit) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-600">Debit voucher not found</p>
            </div>
        );
    }

    return (
        <>
            <style>{`
                @media print {
                    * {
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                    }
                    
                    body * {
                        visibility: hidden;
                    }
                    
                    #printable-debit, #printable-debit * {
                        visibility: visible;
                    }
                    
                    #printable-debit {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        max-width: 800px !important;
                        margin: 0 auto !important;
                        padding: 20px !important;
                    }
                    
                    .no-print {
                        display: none !important;
                    }
                    
                    /* Preserve padding and margins */
                    .p-3 { padding: 0.75rem !important; }
                    .p-4 { padding: 1rem !important; }
                    .pb-4 { padding-bottom: 1rem !important; }
                    .pt-2 { padding-top: 0.5rem !important; }
                    .pt-4 { padding-top: 1rem !important; }
                    .pt-6 { padding-top: 1.5rem !important; }
                    .mb-2 { margin-bottom: 0.5rem !important; }
                    .mb-3 { margin-bottom: 0.75rem !important; }
                    .mb-6 { margin-bottom: 1.5rem !important; }
                    .mb-8 { margin-bottom: 2rem !important; }
                    .mt-1 { margin-top: 0.25rem !important; }
                    .mt-4 { margin-top: 1rem !important; }
                    .mt-8 { margin-top: 2rem !important; }
                    .mt-12 { margin-top: 3rem !important; }
                    
                    /* Grid layouts */
                    .grid { display: grid !important; }
                    .grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
                    .gap-6 { gap: 1.5rem !important; }
                    .gap-12 { gap: 3rem !important; }
                    
                    /* Backgrounds */
                    .bg-white { background-color: #ffffff !important; }
                    .bg-gray-50 { background-color: #f9fafb !important; }
                    .bg-gray-100 { background-color: #f3f4f6 !important; }
                    .bg-blue-50 { background-color: #eff6ff !important; }
                    
                    /* Text colors */
                    .text-gray-500 { color: #6b7280 !important; }
                    .text-gray-600 { color: #4b5563 !important; }
                    .text-gray-700 { color: #374151 !important; }
                    .text-gray-900 { color: #111827 !important; }
                    .text-red-600 { color: #dc2626 !important; }
                    
                    /* Font sizes */
                    .text-xs { font-size: 0.75rem !important; line-height: 1rem !important; }
                    .text-sm { font-size: 0.875rem !important; line-height: 1.25rem !important; }
                    .text-2xl { font-size: 1.5rem !important; line-height: 2rem !important; }
                    .text-3xl { font-size: 1.875rem !important; line-height: 2.25rem !important; }
                    
                    /* Font weights */
                    .font-semibold { font-weight: 600 !important; }
                    .font-bold { font-weight: 700 !important; }
                    
                    /* Borders */
                    .border { 
                        border-width: 1px !important; 
                        border-style: solid !important;
                    }
                    .border-b { 
                        border-bottom-width: 1px !important; 
                        border-bottom-style: solid !important;
                    }
                    .border-t { 
                        border-top-width: 1px !important; 
                        border-top-style: solid !important;
                    }
                    .border-b-2 { 
                        border-bottom-width: 2px !important; 
                        border-bottom-style: solid !important;
                    }
                    .border-t-2 { 
                        border-top-width: 2px !important; 
                        border-top-style: solid !important;
                    }
                    .border-gray-200 { border-color: #e5e7eb !important; }
                    .border-gray-300 { border-color: #d1d5db !important; }
                    #printable-debit.card {
                        background-color: #ffffff !important;
                        border: 2px solid #000000 !important;
                        border-radius: 0.5rem !important;
                        padding: 1.5rem !important;
                    }
                    
                    /* Table specific styles */
                    #printable-debit table {
                        border-collapse: collapse !important;
                        width: 100% !important;
                        border: 1px solid #000000 !important;
                    }
                    
                    #printable-debit table th,
                    #printable-debit table td {
                        border: 1px solid #000000 !important;
                        padding: 0.75rem !important;
                    }
                    
                    #printable-debit table th {
                        background-color: #f3f4f6 !important;
                        font-weight: 600 !important;
                        text-align: left !important;
                    }
                    
                    #printable-debit table .text-right {
                        text-align: right !important;
                    }
                    
                    /* Prevent page breaks inside important elements */
                    .print-header,
                    table,
                    .grid {
                        page-break-inside: avoid !important;
                    }
                }
            `}</style>
            <div className="space-y-6">
                <div className="flex justify-between items-center no-print">
                    <h1 className="text-3xl font-bold text-gray-900">Debit Voucher</h1>
                    <div className="flex space-x-3">
                        <button onClick={() => handlePrint('printable-debit')} className="btn-primary">
                            Print Voucher
                        </button>
                        <button onClick={() => navigate('/debits')} className="btn-secondary">
                            Back to List
                        </button>
                    </div>
                </div>

                {/* Printable Debit Voucher */}
                <div id="printable-debit" className="card bg-white" style={{ maxWidth: '800px', margin: '0 auto' }}>
                    {/* Header */}
                    <div className="print-header border-b-2 border-gray-800 pb-4 mb-6">
                        <h1 className="text-3xl font-bold text-gray-900">{debit.centerId?.name || 'IELTS Center'}</h1>
                        <p className="text-sm text-gray-600 mt-1">{debit.centerId?.address || 'Center Address'}</p>
                        <p className="text-sm text-gray-600">Email: {debit.centerId?.email || 'center@example.com'} | Phone: {debit.centerId?.phone || 'Contact Number'}</p>
                        <h2 className="text-2xl font-bold text-red-600 mt-4">DEBIT VOUCHER</h2>
                    </div>

                    {/* Voucher Details */}
                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div>
                            <p className="text-sm mb-2">
                                <span className="font-semibold">Voucher No:</span> {debit.voucherNo || 'N/A'}
                            </p>
                            <p className="text-sm mb-2">
                                <span className="font-semibold">Date:</span> {formatDate(debit.date)}
                            </p>
                            <p className="text-sm mb-2">
                                <span className="font-semibold">Category:</span> {formatLabel(debit.category)}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm mb-2">
                                <span className="font-semibold">Payment Method:</span> {formatLabel(debit.paymentMethod)}
                            </p>
                            {debit.referenceNo && (
                                <p className="text-sm mb-2">
                                    <span className="font-semibold">Reference No:</span> {debit.referenceNo}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Title and Payee */}
                    <div className="mb-6">
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-sm mb-2">
                                <span className="font-semibold">Title:</span> {debit.title}
                            </p>
                            <p className="text-sm">
                                <span className="font-semibold">Paid To:</span> {debit.payeeName}
                            </p>
                        </div>
                    </div>

                    {/* Expense Items Table */}
                    <div className="mb-6">
                        <h3 className="font-semibold text-gray-900 mb-3">Expense Details</h3>
                        <table className="w-full border border-gray-300">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="p-3 text-left border-b border-gray-300">#</th>
                                    <th className="p-3 text-left border-b border-gray-300">Description</th>
                                    <th className="p-3 text-right border-b border-gray-300">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {debit.items && debit.items.map((item, index) => (
                                    <tr key={index} className="border-b border-gray-200">
                                        <td className="p-3">{index + 1}</td>
                                        <td className="p-3">{item.description}</td>
                                        <td className="p-3 text-right">{formatCurrency(item.amount)}</td>
                                    </tr>
                                ))}
                                <tr className="bg-gray-50 font-bold">
                                    <td colSpan="2" className="p-3 text-right">Total Amount:</td>
                                    <td className="p-3 text-right text-red-600">{formatCurrency(debit.totalAmount)}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Amount in Words */}
                    {debit.amountInWords && (
                        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                            <p className="text-sm">
                                <span className="font-semibold">Amount in Words:</span> {debit.amountInWords}
                            </p>
                        </div>
                    )}

                    {/* Notes */}
                    {debit.notes && (
                        <div className="mb-6">
                            <h3 className="font-semibold text-gray-900 mb-2">Notes / Remarks</h3>
                            <div className="p-4 bg-gray-50 rounded-lg">
                                <p className="text-sm text-gray-700">{debit.notes}</p>
                            </div>
                        </div>
                    )}

                    {/* Signature */}
                    <div className="grid grid-cols-2 gap-12 mt-12 pt-6 border-t border-gray-300">
                        <div>
                            <p className="text-sm text-gray-600 mb-8">Received By</p>
                            <div className="border-t-2 border-gray-400 pt-2">
                                <p className="text-xs text-gray-500">Signature & Date</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-600 mb-8">Authorized By</p>
                            <div className="border-t-2 border-gray-400 pt-2">
                                <p className="text-xs text-gray-500">Signature & Date</p>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 pt-4 border-t border-gray-200 text-center">
                        <p className="text-xs text-gray-500">This is a computer-generated debit voucher</p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default DebitPrint;
