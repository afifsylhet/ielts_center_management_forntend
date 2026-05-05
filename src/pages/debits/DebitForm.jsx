import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { debitAPI } from '../../api/debit.api';

const DebitForm = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        category: '',
        title: '',
        payeeName: '',
        paymentMethod: 'cash',
        referenceNo: '',
        notes: '',
    });
    const [items, setItems] = useState([
        { description: '', amount: '' }
    ]);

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

    const paymentMethods = [
        { value: 'cash', label: 'Cash' },
        { value: 'check', label: 'Check' },
        { value: 'bank_transfer', label: 'Bank Transfer' },
        { value: 'online_transfer', label: 'Online Transfer' },
        { value: 'card', label: 'Card' },
        { value: 'other', label: 'Other' },
    ];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleItemChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const addItem = () => {
        setItems([...items, { description: '', amount: '' }]);
    };

    const removeItem = (index) => {
        if (items.length > 1) {
            const newItems = items.filter((_, i) => i !== index);
            setItems(newItems);
        }
    };

    const calculateTotal = () => {
        return items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Validate items
            const validItems = items.filter(item => item.description && item.amount);
            if (validItems.length === 0) {
                alert('Please add at least one item with description and amount');
                setLoading(false);
                return;
            }

            // Transform data to match backend structure
            const debitData = {
                date: formData.date,
                category: formData.category,
                title: formData.title,
                payeeName: formData.payeeName,
                paymentMethod: formData.paymentMethod,
                referenceNo: formData.referenceNo,
                notes: formData.notes,
                items: validItems.map(item => ({
                    description: item.description,
                    amount: parseFloat(item.amount)
                }))
            };

            const response = await debitAPI.createDebit(debitData);

            if (response.success) {
                alert('Debit voucher created successfully!');
                navigate('/debits');
            } else {
                const errorMsg = response.message || 'Failed to create debit voucher';
                alert(`Failed to create debit voucher: ${errorMsg}`);
            }
        } catch (err) {
            console.error('Error creating debit voucher:', err);
            const errorMessage = err.response?.data?.message || err.message || 'Unknown error occurred';
            alert(`Error creating debit voucher: ${errorMessage}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Create Debit Voucher</h1>
            </div>

            <div className="card max-w-4xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Information */}
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">Basic Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                                    Date *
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
                                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                                    Category *
                                </label>
                                <select
                                    id="category"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="input-field"
                                    required
                                >
                                    <option value="">-- Select Category --</option>
                                    {categories.map((cat) => (
                                        <option key={cat.value} value={cat.value}>
                                            {cat.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                                    Title *
                                </label>
                                <input
                                    type="text"
                                    id="title"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="e.g., Office Rent - January 2026"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Payment Information */}
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="payeeName" className="block text-sm font-medium text-gray-700 mb-1">
                                    Payee Name *
                                </label>
                                <input
                                    type="text"
                                    id="payeeName"
                                    name="payeeName"
                                    value={formData.payeeName}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="Name of person/organization receiving payment"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="paymentMethod" className="block text-sm font-medium text-gray-700 mb-1">
                                    Payment Method *
                                </label>
                                <select
                                    id="paymentMethod"
                                    name="paymentMethod"
                                    value={formData.paymentMethod}
                                    onChange={handleChange}
                                    className="input-field"
                                    required
                                >
                                    {paymentMethods.map((method) => (
                                        <option key={method.value} value={method.value}>
                                            {method.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label htmlFor="referenceNo" className="block text-sm font-medium text-gray-700 mb-1">
                                    Reference Number
                                </label>
                                <input
                                    type="text"
                                    id="referenceNo"
                                    name="referenceNo"
                                    value={formData.referenceNo}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="Check number, transaction ID, etc."
                                />
                            </div>
                        </div>
                    </div>

                    {/* Expense Items */}
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold text-gray-900">Expense Items</h2>
                            <button
                                type="button"
                                onClick={addItem}
                                className="btn-secondary text-sm"
                            >
                                + Add Item
                            </button>
                        </div>
                        <div className="space-y-4">
                            {items.map((item, index) => (
                                <div key={index} className="flex gap-4 items-start p-4 bg-gray-50 rounded-lg">
                                    <div className="flex-1">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Description *
                                        </label>
                                        <input
                                            type="text"
                                            value={item.description}
                                            onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                                            className="input-field"
                                            placeholder="Description of expense"
                                            required
                                        />
                                    </div>
                                    <div className="w-40">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Amount *
                                        </label>
                                        <input
                                            type="number"
                                            value={item.amount}
                                            onChange={(e) => handleItemChange(index, 'amount', e.target.value)}
                                            className="input-field"
                                            min="0"
                                            step="0.01"
                                            placeholder="0.00"
                                            required
                                        />
                                    </div>
                                    {items.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeItem(index)}
                                            className="mt-7 text-red-600 hover:text-red-800"
                                        >
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-semibold text-gray-900">Total Amount:</span>
                                <span className="text-2xl font-bold text-blue-600">
                                    BDT {calculateTotal().toFixed(2)}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Notes */}
                    <div>
                        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                            Notes / Remarks
                        </label>
                        <textarea
                            id="notes"
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            className="input-field"
                            rows="3"
                            placeholder="Additional notes or remarks (optional)"
                        />
                    </div>

                    <div className="flex space-x-4 pt-4 border-t">
                        <button type="submit" disabled={loading} className="btn-primary">
                            {loading ? 'Creating...' : 'Create Debit Voucher'}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/debits')}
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

export default DebitForm;
