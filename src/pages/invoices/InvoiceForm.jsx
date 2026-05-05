import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { invoiceAPI } from '../../api/invoice.api';
import { studentAPI } from '../../api/student.api';
import { calculateTotal, formatCurrency } from '../../utils/calcTotal';

const InvoiceForm = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [students, setStudents] = useState([]);
    const [formData, setFormData] = useState({
        studentId: '',
        studentName: '',
        date: new Date().toISOString().split('T')[0],
        dueDate: '',
        items: [
            { title: '', quantity: 1, rate: 0, amount: 0 },
        ],
        notes: '',
    });

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await studentAPI.getAllStudents();
            if (response.success) {
                // Backend returns { data: { students: [...], pagination: {...} } }
                setStudents(response.data.students || []);
            }
        } catch (err) {
            console.error('Failed to fetch students:', err);
        }
    };

    const handleStudentChange = (e) => {
        const studentId = e.target.value;
        const student = students.find((s) => s._id === studentId);
        setFormData({
            ...formData,
            studentId,
            studentName: student ? student.name : '',
        });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleItemChange = (index, field, value) => {
        const newItems = [...formData.items];
        newItems[index][field] = value;

        // Calculate amount for this item
        if (field === 'quantity' || field === 'rate') {
            const quantity = parseFloat(newItems[index].quantity) || 0;
            const rate = parseFloat(newItems[index].rate) || 0;
            newItems[index].amount = quantity * rate;
        }

        setFormData({ ...formData, items: newItems });
    };

    const addItem = () => {
        setFormData({
            ...formData,
            items: [...formData.items, { title: '', quantity: 1, rate: 0, amount: 0 }],
        });
    };

    const removeItem = (index) => {
        if (formData.items.length > 1) {
            const newItems = formData.items.filter((_, i) => i !== index);
            setFormData({ ...formData, items: newItems });
        }
    };

    const totalAmount = calculateTotal(formData.items);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const invoiceData = {
                ...formData,
                totalAmount,
            };

            const response = await invoiceAPI.createInvoice(invoiceData);
            if (response.success) {
                alert('Invoice created successfully!');
                navigate('/invoices');
            } else {
                alert('Failed to create invoice');
            }
        } catch (err) {
            console.error('Error creating invoice:', err);
            const errorMsg = err.response?.data?.message || 'Error creating invoice';
            alert(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Create New Invoice</h1>
            </div>

            <div className="card max-w-5xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Invoice Header */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="studentId" className="block text-sm font-medium text-gray-700 mb-1">
                                Select Student *
                            </label>
                            <select
                                id="studentId"
                                name="studentId"
                                value={formData.studentId}
                                onChange={handleStudentChange}
                                className="input-field"
                                required
                            >
                                <option value="">-- Select Student --</option>
                                {students.map((student) => (
                                    <option key={student._id} value={student._id}>
                                        {student.name} ({student.email})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                                Invoice Date *
                            </label>
                            <input
                                type="date"
                                id="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className="input-field"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
                                Due Date
                            </label>
                            <input
                                type="date"
                                id="dueDate"
                                name="dueDate"
                                value={formData.dueDate}
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>
                    </div>

                    {/* Invoice Items */}
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Invoice Items</h3>
                            <button type="button" onClick={addItem} className="btn-primary text-sm">
                                + Add Item
                            </button>
                        </div>

                        <div className="space-y-4">
                            {formData.items.map((item, index) => (
                                <div key={index} className="grid grid-cols-12 gap-4 items-end">
                                    <div className="col-span-12 md:col-span-5">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Description
                                        </label>
                                        <input
                                            type="text"
                                            value={item.title}
                                            onChange={(e) => handleItemChange(index, 'title', e.target.value)}
                                            className="input-field"
                                            placeholder="Item description"
                                            required
                                        />
                                    </div>
                                    <div className="col-span-4 md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Quantity
                                        </label>
                                        <input
                                            type="number"
                                            value={item.quantity}
                                            onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                                            className="input-field"
                                            min="0"
                                            step="0.01"
                                            required
                                        />
                                    </div>
                                    <div className="col-span-4 md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Rate
                                        </label>
                                        <input
                                            type="number"
                                            value={item.rate}
                                            onChange={(e) => handleItemChange(index, 'rate', e.target.value)}
                                            className="input-field"
                                            min="0"
                                            step="0.01"
                                            required
                                        />
                                    </div>
                                    <div className="col-span-3 md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Amount
                                        </label>
                                        <input
                                            type="text"
                                            value={formatCurrency(item.amount)}
                                            className="input-field bg-gray-50"
                                            readOnly
                                        />
                                    </div>
                                    <div className="col-span-1 md:col-span-1">
                                        {formData.items.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeItem(index)}
                                                className="btn-danger text-sm p-2"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Total */}
                        <div className="mt-6 flex justify-end">
                            <div className="w-full md:w-1/3 space-y-2">
                                <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                                    <span className="text-lg font-semibold text-green-900">Total Amount:</span>
                                    <span className="text-2xl font-bold text-green-900">
                                        {formatCurrency(totalAmount)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Notes */}
                    <div>
                        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                            Notes / Terms
                        </label>
                        <textarea
                            id="notes"
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            rows="3"
                            className="input-field"
                            placeholder="Additional notes or payment terms"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-4">
                        <button type="submit" disabled={loading} className="btn-primary">
                            {loading ? 'Creating...' : 'Create Invoice'}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/invoices')}
                            className="btn-secondary"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default InvoiceForm;
