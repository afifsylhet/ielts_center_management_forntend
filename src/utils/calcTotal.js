// Calculate total amount from invoice items
export const calculateTotal = (items) => {
    if (!Array.isArray(items)) return 0;
    return items.reduce((total, item) => {
        const amount = parseFloat(item.amount) || 0;
        return total + amount;
    }, 0);
};

// Format currency
export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', {
        style: 'currency',
        currency: 'BDT',
    }).format(amount);
};

// Calculate item amount (quantity * rate)
export const calculateItemAmount = (quantity, rate) => {
    const qty = parseFloat(quantity) || 0;
    const rt = parseFloat(rate) || 0;
    return qty * rt;
};
