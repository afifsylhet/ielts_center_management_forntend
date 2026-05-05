import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { invoiceAPI } from '../../api/invoice.api';
import { formatCurrency } from '../../utils/calcTotal';
import { handlePrint, formatDate } from '../../utils/printHelper';
import { useAuth } from '../../context/AuthContext';

const MoneyReceiptPrint = () => {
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
                <div className="text-lg text-gray-600">Loading money receipt...</div>
            </div>
        );
    }

    if (!invoice) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-600">Money receipt not found</p>
            </div>
        );
    }

    const formatDateBD = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = String(date.getFullYear()).slice(-2);
        return `${day}.${month}.${year}`;
    };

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

    const totalCourseFee = (invoice.courseFee || 0) + (invoice.materialsFee || 0);
    const paidAmount = invoice.paidAmount || invoice.totalAmount || 0;
    const dueAmount = invoice.dueAmount || (totalCourseFee - paidAmount);

    return (
        <div className="space-y-6">
            {/* Action Buttons - Not Printed */}
            <div className="flex justify-between items-center no-print">
                <h1 className="text-3xl font-bold text-gray-900">Money Receipt</h1>
                <div className="flex space-x-3">
                    <button onClick={() => handlePrint('printable-money-receipt')} className="btn-primary">
                        Print Receipt
                    </button>
                    <button onClick={() => navigate('/invoices')} className="btn-secondary">
                        Back to List
                    </button>
                </div>
            </div>

            {/* Printable Money Receipt - A4 Size */}
            <div id="printable-money-receipt" className="bg-white" style={{ 
                maxWidth: '210mm', 
                margin: '0 auto',
                padding: '10mm',
                minHeight: '297mm',
                boxShadow: '0 0 10px rgba(0,0,0,0.1)'
            }}>
                
                {/* Header Section */}
                <div style={{ 
                    borderBottom: '3px solid #000',
                    paddingBottom: '15px',
                    marginBottom: '20px',
                    textAlign: 'center'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        {/* Logo placeholder - Left */}
                        <div style={{ width: '80px', height: '80px', border: '2px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#999' }}>
                            Logo
                        </div>

                        {/* Center Name */}
                        <div style={{ flex: 1, textAlign: 'center' }}>
                            <h1 style={{ fontSize: '28px', fontWeight: 'bold', margin: '0', color: '#1a1a1a' }}>
                                {invoice.centerId?.name || user?.centerName || 'IELTS CENTER'}
                            </h1>
                            <p style={{ fontSize: '12px', margin: '5px 0', color: '#555' }}>
                                {invoice.centerId?.address || 'Center Address'}
                            </p>
                            <p style={{ fontSize: '11px', margin: '0', color: '#666' }}>
                                Phone: {invoice.centerId?.phone || user?.contactNumber || 'N/A'} | Email: {invoice.centerId?.email || user?.email || 'N/A'}
                            </p>
                        </div>

                        {/* British Council / IELTS Logo placeholder - Right */}
                        <div style={{ width: '80px', height: '80px', border: '2px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', color: '#999', textAlign: 'center' }}>
                            IELTS<br/>Logo
                        </div>
                    </div>

                    {/* Money Receipt Title */}
                    <h2 style={{ fontSize: '24px', fontWeight: 'bold', margin: '15px 0 10px', color: '#000', letterSpacing: '2px' }}>
                        MONEY RECEIPT
                    </h2>

                    {/* Serial No and Date */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginTop: '10px' }}>
                        <div><strong>Serial No:</strong> {invoice.invoiceNo}</div>
                        <div><strong>Date:</strong> {formatDateBD(invoice.date)}</div>
                    </div>
                </div>

                {/* Student & Course Information Section */}
                <div style={{ marginBottom: '20px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: '600', width: '30%', backgroundColor: '#f5f5f5' }}>
                                    Student Name
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000' }} colSpan="3">
                                    {invoice.studentId?.name || 'N/A'}
                                </td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: '600', backgroundColor: '#f5f5f5' }}>
                                    Course Name
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000' }}>
                                    {invoice.courseName || 'IELTS'}
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: '600', width: '20%', backgroundColor: '#f5f5f5' }}>
                                    Batch No
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000' }}>
                                    {invoice.batchNo || '-'}
                                </td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: '600', backgroundColor: '#f5f5f5' }}>
                                    Class Start Date
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000' }}>
                                    {invoice.classStartDate ? formatDate(invoice.classStartDate) : '-'}
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: '600', backgroundColor: '#f5f5f5' }}>
                                    Class Time
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000' }}>
                                    {invoice.classTime || '-'}
                                </td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: '600', backgroundColor: '#f5f5f5' }}>
                                    Room No
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000' }} colSpan="3">
                                    {invoice.roomNo || '-'}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Payment Information Section */}
                <div style={{ marginBottom: '20px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px', borderBottom: '2px solid #000', paddingBottom: '5px' }}>
                        Payment Details
                    </h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: '600', width: '40%', backgroundColor: '#f5f5f5' }}>
                                    Course Fee
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000', textAlign: 'right' }}>
                                    {formatCurrency(invoice.courseFee || 0)}
                                </td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: '600', backgroundColor: '#f5f5f5' }}>
                                    Course Materials Fee
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000', textAlign: 'right' }}>
                                    {formatCurrency(invoice.materialsFee || 0)}
                                </td>
                            </tr>
                            <tr style={{ backgroundColor: '#e8f4f8' }}>
                                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: 'bold' }}>
                                    Total Course Fee
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000', textAlign: 'right', fontWeight: 'bold' }}>
                                    {formatCurrency(totalCourseFee)}
                                </td>
                            </tr>
                            <tr style={{ backgroundColor: '#d4edda' }}>
                                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: 'bold' }}>
                                    Paid Amount
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000', textAlign: 'right', fontWeight: 'bold', color: '#155724' }}>
                                    {formatCurrency(paidAmount)}
                                </td>
                            </tr>
                            <tr style={{ backgroundColor: '#f8d7da' }}>
                                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: 'bold' }}>
                                    Due Amount
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000', textAlign: 'right', fontWeight: 'bold', color: '#721c24' }}>
                                    {formatCurrency(dueAmount)}
                                </td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: '600', backgroundColor: '#f5f5f5' }}>
                                    Payment Method
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000', textAlign: 'right' }}>
                                    {invoice.paymentMethod ? invoice.paymentMethod.replace(/_/g, ' ').toUpperCase() : 'CASH'}
                                </td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px', border: '1px solid #000', fontWeight: '600', backgroundColor: '#f5f5f5' }}>
                                    Payment Status
                                </td>
                                <td style={{ padding: '8px', border: '1px solid #000', textAlign: 'right', textTransform: 'capitalize' }}>
                                    {invoice.paymentStatus || (dueAmount > 0 ? 'Partial' : 'Full')}
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    {/* Amount in Words */}
                    <div style={{ marginTop: '10px', padding: '10px', border: '1px solid #000', backgroundColor: '#fffbf0', fontSize: '12px' }}>
                        <strong>Amount in Words:</strong> {numberToWords(paidAmount)}
                    </div>
                </div>

                {/* Class Schedule Section */}
                {invoice.classSchedule && invoice.classSchedule.days && invoice.classSchedule.days.length > 0 && (
                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px', borderBottom: '2px solid #000', paddingBottom: '5px' }}>
                            Class Schedule
                        </h3>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                            <tbody>
                                <tr>
                                    <td style={{ padding: '8px', border: '1px solid #000', fontWeight: '600', width: '30%', backgroundColor: '#f5f5f5' }}>
                                        Class Days
                                    </td>
                                    <td style={{ padding: '8px', border: '1px solid #000' }}>
                                        {invoice.classSchedule.days.map((day, idx) => (
                                            <span key={idx} style={{ 
                                                display: 'inline-block', 
                                                margin: '2px 5px 2px 0', 
                                                padding: '3px 10px', 
                                                border: '1px solid #333',
                                                borderRadius: '3px',
                                                backgroundColor: '#e9ecef'
                                            }}>
                                                {day}
                                            </span>
                                        ))}
                                    </td>
                                </tr>
                                {invoice.classSchedule.computerClassDate && (
                                    <tr>
                                        <td style={{ padding: '8px', border: '1px solid #000', fontWeight: '600', backgroundColor: '#f5f5f5' }}>
                                            Computer Class
                                        </td>
                                        <td style={{ padding: '8px', border: '1px solid #000' }}>
                                            {formatDate(invoice.classSchedule.computerClassDate)}
                                            {invoice.classSchedule.computerClassTime && ` at ${invoice.classSchedule.computerClassTime}`}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Course Materials Checklist */}
                {invoice.materialsChecklist && Object.values(invoice.materialsChecklist).some(v => v === true) && (
                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px', borderBottom: '2px solid #000', paddingBottom: '5px' }}>
                            Course Materials Provided
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', fontSize: '12px' }}>
                            {Object.entries(invoice.materialsChecklist).map(([key, value]) => (
                                value && (
                                    <div key={key} style={{ 
                                        padding: '5px 10px', 
                                        border: '1px solid #000',
                                        backgroundColor: '#d4edda',
                                        textAlign: 'center',
                                        borderRadius: '3px'
                                    }}>
                                        ✓ {key.replace(/([A-Z])/g, ' $1').trim()}
                                    </div>
                                )
                            ))}
                        </div>
                    </div>
                )}

                {/* Gifts/Extras Section */}
                {invoice.gifts && (Object.values(invoice.gifts).some(v => v === true || (typeof v === 'string' && v.trim()))) && (
                    <div style={{ marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px', borderBottom: '2px solid #000', paddingBottom: '5px' }}>
                            Gifts / Extras
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', fontSize: '12px' }}>
                            {invoice.gifts.bag && (
                                <div style={{ padding: '5px 15px', border: '1px solid #000', backgroundColor: '#fff3cd', borderRadius: '3px' }}>
                                    ✓ Bag
                                </div>
                            )}
                            {invoice.gifts.diary && (
                                <div style={{ padding: '5px 15px', border: '1px solid #000', backgroundColor: '#fff3cd', borderRadius: '3px' }}>
                                    ✓ Diary
                                </div>
                            )}
                            {invoice.gifts.calendar && (
                                <div style={{ padding: '5px 15px', border: '1px solid #000', backgroundColor: '#fff3cd', borderRadius: '3px' }}>
                                    ✓ Calendar
                                </div>
                            )}
                            {invoice.gifts.progressReport && (
                                <div style={{ padding: '5px 15px', border: '1px solid #000', backgroundColor: '#fff3cd', borderRadius: '3px' }}>
                                    ✓ Progress Report
                                </div>
                            )}
                            {invoice.gifts.others && (
                                <div style={{ padding: '5px 15px', border: '1px solid #000', backgroundColor: '#fff3cd', borderRadius: '3px' }}>
                                    ✓ {invoice.gifts.others}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Terms & Conditions */}
                {invoice.terms && (
                    <div style={{ marginBottom: '20px', padding: '10px', border: '1px solid #000', backgroundColor: '#f8f9fa', fontSize: '11px' }}>
                        <strong>Terms & Conditions:</strong>
                        <p style={{ margin: '5px 0 0', whiteSpace: 'pre-wrap' }}>{invoice.terms}</p>
                    </div>
                )}

                {/* Signature Section */}
                <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'space-between' }}>
                    <div style={{ textAlign: 'center', width: '200px' }}>
                        <div style={{ borderTop: '2px solid #000', paddingTop: '5px', marginTop: '60px' }}>
                            <p style={{ margin: '0', fontSize: '13px', fontWeight: '600' }}>Student Signature</p>
                        </div>
                    </div>
                    <div style={{ textAlign: 'center', width: '200px' }}>
                        <div style={{ borderTop: '2px solid #000', paddingTop: '5px', marginTop: '60px' }}>
                            <p style={{ margin: '0', fontSize: '13px', fontWeight: '600' }}>Authorized Signature</p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div style={{ marginTop: '30px', textAlign: 'center', fontSize: '11px', color: '#666', borderTop: '1px solid #ddd', paddingTop: '10px' }}>
                    <p style={{ margin: '0' }}>Thank you for choosing us! Best wishes for your IELTS preparation.</p>
                </div>
            </div>

            {/* Print Styles */}
            <style>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    #printable-money-receipt,
                    #printable-money-receipt * {
                        visibility: visible;
                    }
                    #printable-money-receipt {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 210mm;
                        margin: 0;
                        padding: 10mm;
                        box-shadow: none !important;
                    }
                    .no-print {
                        display: none !important;
                    }
                    @page {
                        size: A4;
                        margin: 0;
                    }
                }
            `}</style>
        </div>
    );
};

export default MoneyReceiptPrint;
