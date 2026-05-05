import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { invoiceAPI } from '../../api/invoice.api';
import { studentAPI } from '../../api/student.api';
import { calculateTotal, formatCurrency } from '../../utils/calcTotal';

const InvoiceFormEnhanced = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [students, setStudents] = useState([]);
    const [formData, setFormData] = useState({
        studentId: '',
        studentName: '',
        date: new Date().toISOString().split('T')[0],
        items: [
            { title: 'Course Fee', quantity: 1, rate: 0, amount: 0 },
        ],
        // Money Receipt specific fields
        courseName: 'IELTS',
        batchNo: '',
        classStartDate: '',
        classTime: '',
        roomNo: '',
        // Payment breakdown
        courseFee: 0,
        materialsFee: 0,
        paidAmount: 0,
        dueAmount: 0,
        paymentMethod: 'cash',
        paymentStatus: 'partial',
        // Class schedule
        classSchedule: {
            days: [],
            computerClassDate: '',
            computerClassTime: ''
        },
        // Materials checklist
        materialsChecklist: {
            listening: false,
            reading: false,
            writing: false,
            speaking: false,
            vocabulary: false,
            book: false,
            workbook: false,
            lifeSkills: false,
            gt: false,
            academic: false
        },
        // Gifts
        gifts: {
            bag: false,
            diary: false,
            calendar: false,
            progressReport: false,
            others: ''
        },
        terms: ''
    });

    const weekDays = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

    useEffect(() => {
        fetchStudents();
    }, []);

    useEffect(() => {
        // Auto-calculate due amount when payment details change
        const totalCourseFee = (parseFloat(formData.courseFee) || 0) + (parseFloat(formData.materialsFee) || 0);
        const paid = parseFloat(formData.paidAmount) || 0;
        const due = totalCourseFee - paid;
        
        setFormData(prev => ({
            ...prev,
            dueAmount: due > 0 ? due : 0,
            paymentStatus: due <= 0 ? 'full' : 'partial'
        }));
    }, [formData.courseFee, formData.materialsFee, formData.paidAmount]);

    const fetchStudents = async () => {
        try {
            const response = await studentAPI.getAllStudents();
            if (response.success) {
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
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleNestedChange = (category, field, value) => {
        setFormData({
            ...formData,
            [category]: {
                ...formData[category],
                [field]: value
            }
        });
    };

    const handleCheckboxChange = (category, field) => {
        setFormData({
            ...formData,
            [category]: {
                ...formData[category],
                [field]: !formData[category][field]
            }
        });
    };

    const handleDayToggle = (day) => {
        const currentDays = formData.classSchedule.days || [];
        const newDays = currentDays.includes(day)
            ? currentDays.filter(d => d !== day)
            : [...currentDays, day];
        
        setFormData({
            ...formData,
            classSchedule: {
                ...formData.classSchedule,
                days: newDays
            }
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
                alert('Money Receipt created successfully!');
                navigate('/invoices');
            } else {
                alert('Failed to create money receipt');
            }
        } catch (err) {
            console.error('Error creating money receipt:', err);
            const errorMsg = err.response?.data?.message || 'Error creating money receipt';
            alert(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Create Money Receipt</h1>
            </div>

            <div className="card max-w-6xl">
                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Basic Information */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">Basic Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="md:col-span-2">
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
                                    Receipt Date *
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
                        </div>
                    </div>

                    {/* Course Information */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">Course Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label htmlFor="courseName" className="block text-sm font-medium text-gray-700 mb-1">
                                    Course Name
                                </label>
                                <input
                                    type="text"
                                    id="courseName"
                                    name="courseName"
                                    value={formData.courseName}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="e.g., IELTS"
                                />
                            </div>

                            <div>
                                <label htmlFor="batchNo" className="block text-sm font-medium text-gray-700 mb-1">
                                    Batch No
                                </label>
                                <input
                                    type="text"
                                    id="batchNo"
                                    name="batchNo"
                                    value={formData.batchNo}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="e.g., B-101"
                                />
                            </div>

                            <div>
                                <label htmlFor="classStartDate" className="block text-sm font-medium text-gray-700 mb-1">
                                    Class Start Date
                                </label>
                                <input
                                    type="date"
                                    id="classStartDate"
                                    name="classStartDate"
                                    value={formData.classStartDate}
                                    onChange={handleChange}
                                    className="input-field"
                                />
                            </div>

                            <div>
                                <label htmlFor="classTime" className="block text-sm font-medium text-gray-700 mb-1">
                                    Class Time
                                </label>
                                <input
                                    type="text"
                                    id="classTime"
                                    name="classTime"
                                    value={formData.classTime}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="e.g., 10:00 AM - 12:00 PM"
                                />
                            </div>

                            <div>
                                <label htmlFor="roomNo" className="block text-sm font-medium text-gray-700 mb-1">
                                    Room No
                                </label>
                                <input
                                    type="text"
                                    id="roomNo"
                                    name="roomNo"
                                    value={formData.roomNo}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="e.g., 201"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Class Schedule */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">Class Schedule</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Class Days
                                </label>
                                <div className="flex flex-wrap gap-3">
                                    {weekDays.map(day => (
                                        <label key={day} className="flex items-center space-x-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={formData.classSchedule.days.includes(day)}
                                                onChange={() => handleDayToggle(day)}
                                                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                                            />
                                            <span className="text-sm">{day}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Computer Class Date
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.classSchedule.computerClassDate}
                                        onChange={(e) => handleNestedChange('classSchedule', 'computerClassDate', e.target.value)}
                                        className="input-field"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Computer Class Time
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.classSchedule.computerClassTime}
                                        onChange={(e) => handleNestedChange('classSchedule', 'computerClassTime', e.target.value)}
                                        className="input-field"
                                        placeholder="e.g., 2:00 PM"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Payment Information */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">Payment Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label htmlFor="courseFee" className="block text-sm font-medium text-gray-700 mb-1">
                                    Course Fee *
                                </label>
                                <input
                                    type="number"
                                    id="courseFee"
                                    name="courseFee"
                                    value={formData.courseFee}
                                    onChange={handleChange}
                                    className="input-field"
                                    min="0"
                                    step="0.01"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="materialsFee" className="block text-sm font-medium text-gray-700 mb-1">
                                    Materials Fee
                                </label>
                                <input
                                    type="number"
                                    id="materialsFee"
                                    name="materialsFee"
                                    value={formData.materialsFee}
                                    onChange={handleChange}
                                    className="input-field"
                                    min="0"
                                    step="0.01"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Total Course Fee
                                </label>
                                <input
                                    type="text"
                                    value={formatCurrency((parseFloat(formData.courseFee) || 0) + (parseFloat(formData.materialsFee) || 0))}
                                    className="input-field bg-gray-100"
                                    readOnly
                                />
                            </div>

                            <div>
                                <label htmlFor="paidAmount" className="block text-sm font-medium text-gray-700 mb-1">
                                    Paid Amount *
                                </label>
                                <input
                                    type="number"
                                    id="paidAmount"
                                    name="paidAmount"
                                    value={formData.paidAmount}
                                    onChange={handleChange}
                                    className="input-field"
                                    min="0"
                                    step="0.01"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Due Amount
                                </label>
                                <input
                                    type="text"
                                    value={formatCurrency(formData.dueAmount)}
                                    className="input-field bg-gray-100"
                                    readOnly
                                />
                            </div>

                            <div>
                                <label htmlFor="paymentMethod" className="block text-sm font-medium text-gray-700 mb-1">
                                    Payment Method
                                </label>
                                <select
                                    id="paymentMethod"
                                    name="paymentMethod"
                                    value={formData.paymentMethod}
                                    onChange={handleChange}
                                    className="input-field"
                                >
                                    <option value="cash">Cash</option>
                                    <option value="bank">Bank Transfer</option>
                                    <option value="mobile_banking">Mobile Banking</option>
                                    <option value="card">Card</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Materials Checklist */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">Course Materials</h2>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                            {Object.keys(formData.materialsChecklist).map(material => (
                                <label key={material} className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.materialsChecklist[material]}
                                        onChange={() => handleCheckboxChange('materialsChecklist', material)}
                                        className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                                    />
                                    <span className="text-sm capitalize">{material.replace(/([A-Z])/g, ' $1').trim()}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Gifts/Extras */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">Gifts / Extras</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.gifts.bag}
                                    onChange={() => handleCheckboxChange('gifts', 'bag')}
                                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                                />
                                <span className="text-sm">Bag</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.gifts.diary}
                                    onChange={() => handleCheckboxChange('gifts', 'diary')}
                                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                                />
                                <span className="text-sm">Diary</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.gifts.calendar}
                                    onChange={() => handleCheckboxChange('gifts', 'calendar')}
                                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                                />
                                <span className="text-sm">Calendar</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.gifts.progressReport}
                                    onChange={() => handleCheckboxChange('gifts', 'progressReport')}
                                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                                />
                                <span className="text-sm">Progress Report</span>
                            </label>
                        </div>
                        <div className="mt-4">
                            <label htmlFor="giftsOthers" className="block text-sm font-medium text-gray-700 mb-1">
                                Others
                            </label>
                            <input
                                type="text"
                                id="giftsOthers"
                                value={formData.gifts.others}
                                onChange={(e) => handleNestedChange('gifts', 'others', e.target.value)}
                                className="input-field"
                                placeholder="Specify other gifts"
                            />
                        </div>
                    </div>

                    {/* Invoice Items (for backward compatibility) */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-gray-900 border-b pb-2">Additional Items (Optional)</h2>
                        <div className="flex justify-between items-center mb-4">
                            <p className="text-sm text-gray-600">Add any additional charges or items</p>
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
                    </div>

                    {/* Terms & Notes */}
                    <div>
                        <label htmlFor="terms" className="block text-sm font-medium text-gray-700 mb-1">
                            Terms & Conditions / Notes
                        </label>
                        <textarea
                            id="terms"
                            name="terms"
                            value={formData.terms}
                            onChange={handleChange}
                            rows="3"
                            className="input-field"
                            placeholder="Enter terms, conditions, or additional notes (Bangla text supported)"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-4 pt-4 border-t">
                        <button type="submit" disabled={loading} className="btn-primary">
                            {loading ? 'Creating...' : 'Create Money Receipt'}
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

export default InvoiceFormEnhanced;
