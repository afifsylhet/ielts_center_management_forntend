import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { invoiceAPI } from '../../api/invoice.api';
import { formatCurrency } from '../../utils/calcTotal';
import { handlePrint, formatDate } from '../../utils/printHelper';
import { useAuth } from '../../context/AuthContext';

const InvoicePrint = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [invoice, setInvoice] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchInvoice();
    }, [id]);

    const fetchInvoice = async () => {
        try {
            setLoading(true);
            const response = await invoiceAPI.getInvoiceById(id);
            if (response.success) {
                setInvoice(response.data);
            }
        } catch (err) {
            console.error('Failed to fetch invoice:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-gray-600">Loading invoice...</div>
            </div>
        );
    }

    if (!invoice) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-600">Invoice not found</p>
            </div>
        );
    }

    const numberToWords = (num) => {
        const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
        const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
        const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];

        if (num === 0) return 'Zero';

        const convert = (n) => {
            if (n < 10) return ones[n];
            if (n < 20) return teens[n - 10];
            if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : '');
            if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + convert(n % 100) : '');
            if (n < 100000) return convert(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 ? ' ' + convert(n % 1000) : '');
            if (n < 10000000) return convert(Math.floor(n / 100000)) + ' Lakh' + (n % 100000 ? ' ' + convert(n % 100000) : '');
            return convert(Math.floor(n / 10000000)) + ' Crore' + (n % 10000000 ? ' ' + convert(n % 10000000) : '');
        };

        return convert(Math.floor(num)) + ' Taka Only';
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center no-print">
                <h1 className="text-3xl font-bold text-gray-900">Invoice</h1>
                <div className="flex space-x-3">
                    <button onClick={() => handlePrint('printable-invoice')} className="btn-primary">
                        Print Invoice
                    </button>
                    <button onClick={() => navigate('/invoices')} className="btn-secondary">
                        Back to List
                    </button>
                </div>
            </div>

            {/* Printable Invoice */}
            <div id="printable-invoice" className="card bg-white" style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', borderRadius: '0.5rem', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)', padding: '1.5rem' }}>
                {/* Header */}
                <div className="print-header border-b-2 border-gray-800 pb-4 mb-6" style={{ borderBottom: '2px solid #1f2937', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                    <h1 className="text-3xl font-bold text-gray-900">{invoice.centerId?.name || user?.centerName || 'IELTS Center'}</h1>
                    <p className="text-sm text-gray-600 mt-1">{invoice.centerId?.address || user?.address || 'Center Address'}</p>
                    <p className="text-sm text-gray-600">Email: {invoice.centerId?.email || user?.email || 'center@example.com'} | Phone: {invoice.centerId?.phone || user?.contactNumber || 'Contact Number'}</p>
                    <h2 className="text-2xl font-bold text-primary-600 mt-4">INVOICE</h2>
                </div>

                {/* Invoice Details */}
                <div className="grid grid-cols-2 gap-6 mb-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Bill To:</h3>
                        <p className="text-gray-700 font-medium">{invoice.studentId?.name || 'N/A'}</p>
                        <p className="text-sm text-gray-600">{invoice.studentId?.phone || ''}</p>
                        <p className="text-sm text-gray-600">{invoice.studentId?.email || ''}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm"><span className="font-semibold">Invoice No:</span> {invoice.invoiceNo}</p>
                        <p className="text-sm"><span className="font-semibold">Date:</span> {formatDate(invoice.date)}</p>
                        {invoice.dueDate && (
                            <p className="text-sm"><span className="font-semibold">Due Date:</span> {formatDate(invoice.dueDate)}</p>
                        )}
                    </div>
                </div>

                {/* Items Table */}
                <table className="w-full border-collapse mb-6" style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem' }}>
                    <thead>
                        <tr className="bg-gray-100 border-y-2 border-gray-800" style={{ backgroundColor: '#f9fafb', borderTop: '2px solid #1f2937', borderBottom: '2px solid #1f2937' }}>
                            <th className="text-left p-3 font-semibold" style={{ textAlign: 'left', padding: '0.75rem', fontWeight: '600' }}>Description</th>
                            <th className="text-center p-3 font-semibold" style={{ width: '80px', textAlign: 'center', padding: '0.75rem', fontWeight: '600' }}>Qty</th>
                            <th className="text-right p-3 font-semibold" style={{ width: '150px', textAlign: 'right', padding: '0.75rem', fontWeight: '600' }}>Rate</th>
                            <th className="text-right p-3 font-semibold" style={{ width: '150px', textAlign: 'right', padding: '0.75rem', fontWeight: '600' }}>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoice.items?.map((item, index) => (
                            <tr key={index} className="border-b border-gray-300" style={{ borderBottom: '1px solid #d1d5db' }}>
                                <td className="p-3" style={{ padding: '0.75rem' }}>{item.title || item.description || 'N/A'}</td>
                                <td className="text-center p-3" style={{ textAlign: 'center', padding: '0.75rem' }}>{item.quantity || 1}</td>
                                <td className="text-right p-3" style={{ textAlign: 'right', padding: '0.75rem' }}>{item.rate ? formatCurrency(item.rate) : formatCurrency(item.amount / (item.quantity || 1))}</td>
                                <td className="text-right p-3 font-medium" style={{ textAlign: 'right', padding: '0.75rem', fontWeight: '500' }}>{formatCurrency(item.amount)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Total Section */}
                <div className="flex justify-end mb-6" style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
                    <div className="w-1/2" style={{ width: '50%' }}>
                        <div className="flex justify-between py-2 border-t-2 border-gray-800" style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.5rem', paddingBottom: '0.5rem', borderTop: '2px solid #1f2937' }}>
                            <span className="font-bold text-lg">Total Amount:</span>
                            <span className="font-bold text-lg">{formatCurrency(invoice.totalAmount)}</span>
                        </div>
                    </div>
                </div>

                {/* Amount in Words */}
                <div className="mb-6 p-3 bg-gray-50 border border-gray-300 rounded" style={{ marginBottom: '1.5rem', padding: '0.75rem', backgroundColor: '#f9fafb', border: '1px solid #d1d5db', borderRadius: '0.25rem' }}>
                    <p className="text-sm">
                        <span className="font-semibold">Amount in Words:</span>{' '}
                        {numberToWords(invoice.totalAmount)}
                    </p>
                </div>

                {/* Notes */}
                {invoice.notes && (
                    <div className="mb-6">
                        <h4 className="font-semibold text-gray-900 mb-2">Notes:</h4>
                        <p className="text-sm text-gray-700">{invoice.notes}</p>
                    </div>
                )}

                {/* Signature */}
                <div className="signature-section mt-12 pt-6 border-t border-gray-300 grid grid-cols-2 gap-6" style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid #d1d5db', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '1.5rem' }}>
                    <div>
                        <p className="text-sm text-gray-600">Student Signature</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-gray-600">Authorized Signature</p>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 pt-4 border-t border-gray-200 text-center" style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb', textAlign: 'center' }}>
                    <p className="text-xs text-gray-500">Thank you for your business!</p>
                </div>
            </div>
        </div>
    );
};

export default InvoicePrint;
