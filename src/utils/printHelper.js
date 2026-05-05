// Print helper function
export const handlePrint = (elementId) => {
    const printContent = document.getElementById(elementId);
    if (!printContent) {
        console.error('Print element not found');
        return;
    }

    const windowPrint = window.open('', '', 'width=900,height=650');
    windowPrint.document.write('<html><head><title>Print</title>');
    windowPrint.document.write('<style>');
    windowPrint.document.write(`
    * {
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      box-sizing: border-box;
    }
    
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      margin: 0;
      padding: 15px;
      color: #111827;
      background: white;
      font-size: 12px;
    }
    
    /* Text colors */
    .text-gray-500 { color: #6b7280 !important; }
    .text-gray-600 { color: #4b5563 !important; }
    .text-gray-700 { color: #374151 !important; }
    .text-gray-900 { color: #111827 !important; }
    .text-red-600 { color: #dc2626 !important; }
    
    /* Background colors */
    .bg-white { background-color: #ffffff !important; }
    .bg-gray-50 { background-color: #f9fafb !important; }
    .bg-gray-100 { background-color: #f3f4f6 !important; }
    .bg-blue-50 { background-color: #eff6ff !important; }
    
    /* Padding - reduced for single page */
    .p-3 { padding: 0.5rem !important; }
    .p-4 { padding: 0.65rem !important; }
    .pb-4 { padding-bottom: 0.65rem !important; }
    .pt-2 { padding-top: 0.35rem !important; }
    .pt-4 { padding-top: 0.65rem !important; }
    .pt-6 { padding-top: 1rem !important; }
    
    /* Margins - reduced for single page */
    .mb-2 { margin-bottom: 0.35rem !important; }
    .mb-3 { margin-bottom: 0.5rem !important; }
    .mb-6 { margin-bottom: 0.85rem !important; }
    .mb-8 { margin-bottom: 1.2rem !important; }
    .mt-1 { margin-top: 0.15rem !important; }
    .mt-4 { margin-top: 0.65rem !important; }
    .mt-8 { margin-top: 1.2rem !important; }
    .mt-12 { margin-top: 1.5rem !important; }
    
    /* Font sizes - slightly reduced */
    .text-xs { font-size: 0.7rem; line-height: 0.9rem; }
    .text-sm { font-size: 0.8rem; line-height: 1.1rem; }
    .text-2xl { font-size: 1.3rem; line-height: 1.6rem; }
    .text-3xl { font-size: 1.6rem; line-height: 1.9rem; }
    
    /* Font weights */
    .font-semibold { font-weight: 600 !important; }
    .font-bold { font-weight: 700 !important; }
    
    /* Text alignment */
    .text-left { text-align: left !important; }
    .text-right { text-align: right !important; }
    .text-center { text-align: center !important; }
    
    /* Borders */
    .border { border: 1px solid #d1d5db !important; }
    .border-b { border-bottom: 1px solid #d1d5db !important; }
    .border-t { border-top: 1px solid #d1d5db !important; }
    .border-b-2 { border-bottom: 2px solid #1f2937 !important; }
    .border-t-2 { border-top: 2px solid #9ca3af !important; }
    .border-gray-200 { border-color: #e5e7eb !important; }
    .border-gray-300 { border-color: #d1d5db !important; }
    .border-gray-400 { border-color: #9ca3af !important; }
    .border-gray-800 { border-color: #1f2937 !important; }
    
    /* Border radius */
    .rounded-lg { border-radius: 0.5rem !important; overflow: hidden; }
    
    /* Width */
    .w-full { width: 100% !important; }
    
    /* Grid */
    .grid { display: grid !important; }
    .grid-cols-2 { 
      display: grid !important;
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important; 
    }0.85rem !important; }
    .gap-12 { gap: 1.5rem !important; }
    
    /* Card */
    .card {
      background-color: #ffffff !important;
      border: 1px solid #e5e7eb !important;
      border-radius: 0.5rem !important;
      padding: 1rem !important;
      max-width: 800px;
      margin: 0 auto;
    }
    
    /* Print header */
    .print-header {
      border-bottom: 2px solid #1f2937;
      padding-bottom: 0.65rem;
      margin-bottom: 0.85rem;
    }
    .print-header h1 {
      margin: 0;
      font-size: 1.6rem;
      line-height: 1.9rem;
      font-weight: 700;
      color: #111827;
    }
    .print-header h2 {
      margin: 0.65rem 0 0 0;
      font-size: 1.3rem;
      line-height: 1.6rem;
      font-weight: 700;
      color: #dc2626;
    }
    .print-header p {
      margin: 0.15rem 0;
      font-size: 0.8rem;
      line-height: 1.1rem;
      color: #4b5563;
    }
    
    /* Tables */
    table { 
      width: 100%; 
      border-collapse: collapse; 
      border: 1px solid #d1d5db;
      margin: 0;
    }
    th, td { 
      border: 1px solid #d1d5db; 
      padding: 0.5rem; 
      text-align: left;
      font-size: 0.8rem;
    }
    th { 
      background-color: #f3f4f6; 
      font-weight: 600;
    }
    tr.border-b { border-bottom: 1px solid #e5e7eb; }
    tr.bg-gray-50 { background-color: #f9fafb; }
    td.text-right, th.text-right { text-align: right; }
    
    /* Signature section */
    .signature-section {
      margin-top: 1.5rem;
      padding-top: 1rem;
      border-top: 1px solid #d1d5db;
    }
    
    @media print {
      @page {
        size: A4;
        margin: 10mm;
      }
      body { 
        margin: 0; 
        padding: 0;
      }
      .no-print { display: none; }
      
      /* Force content to fit on one page */
      #printable-debit {
        page-break-inside: avoid;
        page-break-after: avoid;
     
      .no-print { display: none; }
    }
  `);
    windowPrint.document.write('</style></head><body>');
    windowPrint.document.write(printContent.innerHTML);
    windowPrint.document.write('</body></html>');
    windowPrint.document.close();
    windowPrint.focus();

    setTimeout(() => {
        windowPrint.print();
        windowPrint.close();
    }, 250);
};

// Format date for display
export const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};
