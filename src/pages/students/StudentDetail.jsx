import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { studentAPI } from '../../api/student.api';
import { invoiceAPI } from '../../api/invoice.api';
import { formatCurrency } from '../../utils/calcTotal';

const StudentDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [student, setStudent] = useState(null);
    const [invoices, setInvoices] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStudentData();
    }, [id]);

    const fetchStudentData = async () => {
        try {
            setLoading(true);

            // Fetch student details
            const studentRes = await studentAPI.getStudentById(id);
            if (studentRes.success) {
                setStudent(studentRes.data);
            }

            // Fetch student invoices
            const invoicesRes = await invoiceAPI.getInvoicesByStudent(id);
            if (invoicesRes.success) {
                // Backend returns { data: { invoices: [...], student: {...}, pagination: {...} } }
                setInvoices(invoicesRes.data.invoices || []);
            }

            // Fetch payment summary
            const summaryRes = await studentAPI.getPaymentSummary(id);
            if (summaryRes.success) {
                setPaymentSummary(summaryRes.data);
            }
        } catch (err) {
            console.error('Failed to fetch student data:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-gray-600">Loading student details...</div>
            </div>);
    }

    if (!student) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-600">Student not found</p>
                <Link to="/students" className="text-primary-600 hover:text-primary-800 mt-4 inline-block">
                    Back to Students
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Student Details</h1>
                <div className="flex space-x-3">
                    <Link to={`/students/${id}/edit`} className="btn-primary">
                        Edit Student
                    </Link>
                    <Link to="/students" className="btn-secondary">
                        Back to List
                    </Link>
                </div>
            </div>

            {/* Student Information */}
            <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <p className="text-sm text-gray-600">Full Name</p>
                        <p className="text-base font-medium text-gray-900">{student.name}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="text-base font-medium text-gray-900">{student.email}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Phone</p>
                        <p className="text-base font-medium text-gray-900">{student.phone}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Date of Birth</p>
                        <p className="text-base font-medium text-gray-900">
                            {student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString() : '-'}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Course</p>
                        <p className="text-base font-medium text-gray-900">{student.course || '-'}</p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Status</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${student.status === 'active' ? 'bg-green-100 text-green-800' :
                            student.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                                'bg-gray-100 text-gray-800'
                            }`}>
                            {student.status}
                        </span>
                    </div>
                    <div className="md:col-span-2">
                        <p className="text-sm text-gray-600">Address</p>
                        <p className="text-base font-medium text-gray-900">{student.address || '-'}</p>
                    </div>
                    {student.guardianName && (
                        <>
                            <div>
                                <p className="text-sm text-gray-600">Guardian Name</p>
                                <p className="text-base font-medium text-gray-900">{student.guardianName}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Guardian Phone</p>
                                <p className="text-base font-medium text-gray-900">{student.guardianPhone || '-'}</p>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Payment Summary */}
            {paymentSummary && (
                <div className="card">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Summary</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-4 bg-green-50 rounded-lg">
                            <p className="text-sm text-green-600">Total Paid</p>
                            <p className="text-2xl font-bold text-green-900">
                                {formatCurrency(paymentSummary.totalPaid || 0)}
                            </p>
                        </div>
                        <div className="p-4 bg-red-50 rounded-lg">
                            <p className="text-sm text-red-600">Total Due</p>
                            <p className="text-2xl font-bold text-red-900">
                                {formatCurrency(paymentSummary.totalDue || 0)}
                            </p>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg">
                            <p className="text-sm text-blue-600">Balance</p>
                            <p className="text-2xl font-bold text-blue-900">
                                {formatCurrency(paymentSummary.balance || 0)}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Invoices */}
            <div className="card">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-gray-900">Invoices</h2>
                    <Link to="/invoices/new" className="text-primary-600 hover:text-primary-800 text-sm font-medium">
                        Create New Invoice
                    </Link>
                </div>

                {invoices.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No invoices found for this student</p>
                ) : (
                    <div className="table-container">
                        <table className="table-standard">
                            <thead className="table-header">
                                <tr>
                                    <th className="table-th">Invoice No</th>
                                    <th className="table-th">Date</th>
                                    <th className="table-th">Amount</th>
                                    <th className="table-th">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {invoices.map((invoice) => (
                                    <tr key={invoice._id}>
                                        <td className="table-td font-medium">{invoice.invoiceNo}</td>
                                        <td className="table-td">
                                            {new Date(invoice.date).toLocaleDateString()}
                                        </td>
                                        <td className="table-td font-semibold text-green-600">
                                            {formatCurrency(invoice.totalAmount)}
                                        </td>
                                        <td className="table-td">
                                            <Link
                                                to={`/invoices/${invoice._id}`}
                                                className="text-primary-600 hover:text-primary-800 font-medium text-sm"
                                            >
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentDetail;
