import { useState, useEffect } from 'react';
import { reportsAPI } from '../../api/reports.api';
import { courseAPI } from '../../api/course.api';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useAuth } from '../../context/AuthContext';

const Reports = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [reportType, setReportType] = useState('');
    const [reportData, setReportData] = useState(null);
    const [courses, setCourses] = useState([]);
    const [filters, setFilters] = useState({
        startDate: '',
        endDate: '',
        courseId: '',
        status: 'active'
    });

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const response = await courseAPI.getActiveCourses();
            if (response.success) {
                setCourses(response.data.courses || []);
            }
        } catch (err) {
            console.error('Error fetching courses:', err);
        }
    };

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const generateReport = async (type) => {
        setLoading(true);
        setReportType(type);
        setReportData(null);

        try {
            let response;
            const reportFilters = { ...filters };

            // Only include relevant filters
            if (type === 'student-admission') {
                response = await reportsAPI.getStudentAdmissionReport(reportFilters);
            } else if (type === 'course-wise') {
                response = await reportsAPI.getCourseWiseStudentReport(reportFilters);
            } else if (type === 'staff-teacher') {
                response = await reportsAPI.getStaffTeacherListReport({ status: filters.status });
            } else if (type === 'financial') {
                response = await reportsAPI.getFinancialReport(reportFilters);
            } else if (type === 'profit-loss') {
                response = await reportsAPI.getProfitLossReport(reportFilters);
            } else if (type === 'active-students') {
                response = await reportsAPI.getActiveStudentsReport(reportFilters);
            } else if (type === 'dropout-students') {
                response = await reportsAPI.getDropoutStudentsReport(reportFilters);
            } else if (type === 'all-students') {
                response = await reportsAPI.getStudentStatusReport(reportFilters);
            }

            if (response && response.success) {
                setReportData(response.data);
            } else {
                alert('Failed to generate report');
            }
        } catch (err) {
            console.error('Error generating report:', err);
            alert('Error generating report: ' + (err.message || 'Unknown error'));
        } finally {
            setLoading(false);
        }
    };

    const downloadCSV = () => {
        if (!reportData) return;

        let csvContent = '';
        let filename = 'report.csv';

        if (reportType === 'student-admission' || reportType === 'all-students' || reportType === 'active-students' || reportType === 'dropout-students') {
            filename = `${reportType}_report.csv`;
            csvContent = 'Name,Phone,Email,Course,Session,Status,Created Date\n';

            const students = reportData.data || [];
            students.forEach(student => {
                const courseName = student.courseId?.name || 'N/A';
                csvContent += `"${student.name}","${student.phone}","${student.email || 'N/A'}","${courseName}","${student.session || 'N/A'}","${student.status}","${new Date(student.createdAt).toLocaleDateString()}"\n`;
            });
        } else if (reportType === 'course-wise') {
            filename = 'course_wise_report.csv';
            csvContent = 'Course Name,Course Code,Student Count\n';

            const courseData = reportData.data || [];
            courseData.forEach(course => {
                csvContent += `"${course.courseName || 'N/A'}","${course.courseCode || 'N/A'}",${course.studentCount}\n`;
            });
        } else if (reportType === 'staff-teacher') {
            filename = 'staff_teacher_list.csv';
            csvContent = 'Name,Email,Phone,Type,Designation,Status\n';

            const teachers = reportData.data?.teachers || [];
            const staff = reportData.data?.staff || [];

            teachers.forEach(teacher => {
                csvContent += `"${teacher.name}","${teacher.email}","${teacher.phone}","Teacher","${teacher.designation || 'N/A'}","${teacher.status}"\n`;
            });

            staff.forEach(s => {
                csvContent += `"${s.name}","${s.email}","${s.phone}","Staff","${s.designation || 'N/A'}","${s.status}"\n`;
            });
        } else if (reportType === 'financial') {
            filename = 'financial_report.csv';
            csvContent = 'Summary\n';
            csvContent += `Total Credits,${reportData.summary?.totalCredits || 0}\n`;
            csvContent += `Total Debits,${reportData.summary?.totalDebits || 0}\n`;
            csvContent += `Net Balance,${reportData.summary?.netBalance || 0}\n\n`;

            csvContent += 'Type,Date,Amount,Description\n';

            const invoices = reportData.data?.invoices || [];
            invoices.forEach(inv => {
                csvContent += `"Credit","${new Date(inv.date).toLocaleDateString()}",${inv.totalAmount},"Invoice ${inv.invoiceNo}"\n`;
            });

            const debits = reportData.data?.debits || [];
            debits.forEach(deb => {
                csvContent += `"Debit","${new Date(deb.date).toLocaleDateString()}",${deb.totalAmount || deb.amount},"${deb.description || deb.category || 'N/A'}"\n`;
            });
        } else if (reportType === 'profit-loss') {
            filename = 'profit_loss_report.csv';
            csvContent = 'Profit and Loss Statement\n\n';
            csvContent += `Total Income,${reportData.summary?.totalIncome || 0}\n`;
            csvContent += `Total Expenses,${reportData.summary?.totalExpenses || 0}\n`;
            csvContent += `Net Profit/Loss,${reportData.summary?.netProfitLoss || 0}\n`;
            csvContent += `Profit Margin,${reportData.summary?.profitMargin || 0}%\n`;
        }

        // Create and download file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const addCenterHeader = (doc) => {
        const pageWidth = doc.internal.pageSize.getWidth();
        let yPosition = 15;

        // Get center information from user object
        const centerInfo = user?.centerId || {};
        const centerName = centerInfo.name || 'IELTS Center';
        const centerAddress = centerInfo.address || '';
        const centerPhone = centerInfo.phone || '';
        const centerEmail = centerInfo.email || '';

        // Add center name
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text(centerName.toUpperCase(), pageWidth / 2, yPosition, { align: 'center' });
        yPosition += 7;

        // Add address
        if (centerAddress) {
            doc.setFontSize(9);
            doc.setFont('helvetica', 'normal');
            doc.text(centerAddress, pageWidth / 2, yPosition, { align: 'center' });
            yPosition += 5;
        }

        // Add phone and email
        const contactInfo = [];
        if (centerPhone) contactInfo.push(`Phone: ${centerPhone}`);
        if (centerEmail) contactInfo.push(`Email: ${centerEmail}`);

        if (contactInfo.length > 0) {
            doc.setFontSize(9);
            doc.text(contactInfo.join('  |  '), pageWidth / 2, yPosition, { align: 'center' });
            yPosition += 5;
        }

        // Add horizontal line
        doc.setLineWidth(0.5);
        doc.line(14, yPosition, pageWidth - 14, yPosition);
        yPosition += 8;

        return yPosition; // Return Y position for next content
    };

    const downloadPDF = () => {
        if (!reportData) return;

        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();
        let filename = 'report.pdf';

        // Add center header
        let currentY = addCenterHeader(doc);

        // Add report title
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text(reportData.reportType || 'Report', pageWidth / 2, currentY, { align: 'center' });
        currentY += 7;

        // Add date
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`Generated: ${new Date().toLocaleDateString()}`, pageWidth / 2, currentY, { align: 'center' });
        currentY += 10;

        let startY = currentY;

        // Student Reports
        if (reportType === 'student-admission' || reportType === 'all-students' || reportType === 'active-students' || reportType === 'dropout-students') {
            filename = `${reportType}_report.pdf`;
            const students = reportData.data || [];

            const tableData = students.map(student => [
                student.name,
                student.phone,
                student.email || 'N/A',
                student.courseId?.name || 'N/A',
                student.session || 'N/A',
                student.status,
                new Date(student.createdAt).toLocaleDateString()
            ]);

            autoTable(doc, {
                startY: startY,
                head: [['Name', 'Phone', 'Email', 'Course', 'Session', 'Status', 'Created']],
                body: tableData,
                theme: 'grid',
                headStyles: { fillColor: [41, 128, 185], textColor: 255, fontStyle: 'bold' },
                styles: { fontSize: 8, cellPadding: 2 },
                columnStyles: {
                    0: { cellWidth: 30 },
                    1: { cellWidth: 25 },
                    2: { cellWidth: 35 },
                    3: { cellWidth: 30 },
                    4: { cellWidth: 20 },
                    5: { cellWidth: 20 },
                    6: { cellWidth: 25 }
                }
            });

            // Add summary
            const finalY = doc.lastAutoTable.finalY || startY;
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.text(`Total Students: ${students.length}`, 14, finalY + 10);
        }
        // Course-wise Report
        else if (reportType === 'course-wise') {
            filename = 'course_wise_report.pdf';
            const courseData = reportData.data || [];

            const tableData = courseData.map(course => [
                course.courseName || 'N/A',
                course.courseCode || 'N/A',
                course.studentCount?.toString() || '0'
            ]);

            autoTable(doc, {
                startY: startY,
                head: [['Course Name', 'Course Code', 'Student Count']],
                body: tableData,
                theme: 'grid',
                headStyles: { fillColor: [46, 204, 113], textColor: 255, fontStyle: 'bold' },
                styles: { fontSize: 10, cellPadding: 3 }
            });

            const finalY = doc.lastAutoTable.finalY || startY;
            const totalStudents = courseData.reduce((sum, course) => sum + (course.studentCount || 0), 0);
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.text(`Total Courses: ${courseData.length}`, 14, finalY + 10);
            doc.text(`Total Students: ${totalStudents}`, 14, finalY + 18);
        }
        // Staff & Teacher Report
        else if (reportType === 'staff-teacher') {
            filename = 'staff_teacher_list.pdf';
            const teachers = reportData.data?.teachers || [];
            const staff = reportData.data?.staff || [];

            const tableData = [
                ...teachers.map(t => [t.name, t.email, t.phone, 'Teacher', t.designation || 'N/A', t.status]),
                ...staff.map(s => [s.name, s.email, s.phone, 'Staff', s.designation || 'N/A', s.status])
            ];

            autoTable(doc, {
                startY: startY,
                head: [['Name', 'Email', 'Phone', 'Type', 'Designation', 'Status']],
                body: tableData,
                theme: 'grid',
                headStyles: { fillColor: [155, 89, 182], textColor: 255, fontStyle: 'bold' },
                styles: { fontSize: 9, cellPadding: 2 }
            });

            const finalY = doc.lastAutoTable.finalY || startY;
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.text(`Total Teachers: ${teachers.length}`, 14, finalY + 10);
            doc.text(`Total Staff: ${staff.length}`, 14, finalY + 18);
            doc.text(`Total Employees: ${teachers.length + staff.length}`, 14, finalY + 26);
        }
        // Financial Report
        else if (reportType === 'financial') {
            filename = 'financial_report.pdf';

            // Summary
            doc.setFontSize(14);
            doc.setFont('helvetica', 'bold');
            doc.text('Summary', 14, startY);

            const summaryData = [
                ['Total Credits', `৳${(reportData.summary?.totalCredits || 0).toLocaleString()}`],
                ['Total Debits', `৳${(reportData.summary?.totalDebits || 0).toLocaleString()}`],
                ['Net Balance', `৳${(reportData.summary?.netBalance || 0).toLocaleString()}`]
            ];

            autoTable(doc, {
                startY: startY + 5,
                body: summaryData,
                theme: 'plain',
                styles: { fontSize: 11, cellPadding: 2 },
                columnStyles: {
                    0: { fontStyle: 'bold', cellWidth: 50 },
                    1: { cellWidth: 60, halign: 'right' }
                }
            });

            let currentY = doc.lastAutoTable.finalY + 10;

            // Transactions
            const invoices = reportData.data?.invoices || [];
            const debits = reportData.data?.debits || [];

            const transactionData = [
                ...invoices.map(inv => ['Credit', new Date(inv.date).toLocaleDateString(), `৳${inv.totalAmount.toLocaleString()}`, `Invoice ${inv.invoiceNo}`]),
                ...debits.map(deb => ['Debit', new Date(deb.date).toLocaleDateString(), `৳${(deb.totalAmount || deb.amount).toLocaleString()}`, deb.description || deb.category || 'N/A'])
            ];

            doc.setFontSize(14);
            doc.setFont('helvetica', 'bold');
            doc.text('Transactions', 14, currentY);

            autoTable(doc, {
                startY: currentY + 5,
                head: [['Type', 'Date', 'Amount', 'Description']],
                body: transactionData,
                theme: 'grid',
                headStyles: { fillColor: [241, 196, 15], textColor: 0, fontStyle: 'bold' },
                styles: { fontSize: 8, cellPadding: 2 }
            });
        }
        // Profit & Loss Report
        else if (reportType === 'profit-loss') {
            filename = 'profit_loss_report.pdf';

            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.text('Profit and Loss Statement', pageWidth / 2, startY, { align: 'center' });

            const plData = [
                ['Total Income', `৳${(reportData.summary?.totalIncome || 0).toLocaleString()}`],
                ['Total Expenses', `৳${(reportData.summary?.totalExpenses || 0).toLocaleString()}`],
                ['', ''],
                ['Net Profit/Loss', `৳${(reportData.summary?.netProfitLoss || 0).toLocaleString()}`],
                ['Profit Margin', `${reportData.summary?.profitMargin || 0}%`]
            ];

            autoTable(doc, {
                startY: startY + 10,
                body: plData,
                theme: 'plain',
                styles: { fontSize: 12, cellPadding: 3 },
                columnStyles: {
                    0: { fontStyle: 'bold', cellWidth: 80 },
                    1: { cellWidth: 60, halign: 'right', fontStyle: 'bold' }
                },
                didParseCell: function (data) {
                    if (data.row.index === 2) {
                        data.cell.styles.fillColor = [200, 200, 200];
                    }
                    if (data.row.index === 3) {
                        const value = reportData.summary?.netProfitLoss || 0;
                        data.cell.styles.textColor = value >= 0 ? [39, 174, 96] : [231, 76, 60];
                        data.cell.styles.fontStyle = 'bold';
                    }
                }
            });

            // Expense breakdown if available
            if (reportData.expenseDetails?.byCategory) {
                const finalY = doc.lastAutoTable.finalY + 10;
                doc.setFontSize(14);
                doc.setFont('helvetica', 'bold');
                doc.text('Expense Breakdown by Category', 14, finalY);

                const expenseData = Object.entries(reportData.expenseDetails.byCategory).map(([category, amount]) => [
                    category,
                    `৳${amount.toLocaleString()}`
                ]);

                autoTable(doc, {
                    startY: finalY + 5,
                    head: [['Category', 'Amount']],
                    body: expenseData,
                    theme: 'grid',
                    headStyles: { fillColor: [231, 76, 60], textColor: 255, fontStyle: 'bold' },
                    styles: { fontSize: 10, cellPadding: 3 }
                });
            }
        }

        // Save the PDF
        doc.save(filename);
    };

    return (
        <div className="space-y-6">
            <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Generate Reports</h2>

                {/* Filter Section */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div>
                        <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                            Start Date
                        </label>
                        <input
                            type="date"
                            id="startDate"
                            name="startDate"
                            value={filters.startDate}
                            onChange={handleFilterChange}
                            className="input-field"
                        />
                    </div>

                    <div>
                        <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                            End Date
                        </label>
                        <input
                            type="date"
                            id="endDate"
                            name="endDate"
                            value={filters.endDate}
                            onChange={handleFilterChange}
                            className="input-field"
                        />
                    </div>

                    <div>
                        <label htmlFor="courseId" className="block text-sm font-medium text-gray-700 mb-1">
                            Course (Optional)
                        </label>
                        <select
                            id="courseId"
                            name="courseId"
                            value={filters.courseId}
                            onChange={handleFilterChange}
                            className="input-field"
                        >
                            <option value="">All Courses</option>
                            {courses.map(course => (
                                <option key={course._id} value={course._id}>
                                    {course.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                            Status
                        </label>
                        <select
                            id="status"
                            name="status"
                            value={filters.status}
                            onChange={handleFilterChange}
                            className="input-field"
                        >
                            <option value="">All</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>
                </div>

                {/* Report Type Buttons */}
                <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-gray-700 uppercase">Select Report Type</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                        <button
                            onClick={() => generateReport('student-admission')}
                            disabled={loading}
                            className="p-3 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg text-left transition-colors"
                        >
                            <div className="font-medium text-blue-900">Student Admission</div>
                            <div className="text-xs text-blue-600">All student admissions with course details</div>
                        </button>

                        <button
                            onClick={() => generateReport('course-wise')}
                            disabled={loading}
                            className="p-3 bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg text-left transition-colors"
                        >
                            <div className="font-medium text-green-900">Course-wise Students</div>
                            <div className="text-xs text-green-600">Students grouped by courses</div>
                        </button>

                        <button
                            onClick={() => generateReport('staff-teacher')}
                            disabled={loading}
                            className="p-3 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg text-left transition-colors"
                        >
                            <div className="font-medium text-purple-900">Staff & Teachers</div>
                            <div className="text-xs text-purple-600">Complete staff and teacher list</div>
                        </button>

                        <button
                            onClick={() => generateReport('financial')}
                            disabled={loading}
                            className="p-3 bg-yellow-50 hover:bg-yellow-100 border border-yellow-200 rounded-lg text-left transition-colors"
                        >
                            <div className="font-medium text-yellow-900">Financial Report</div>
                            <div className="text-xs text-yellow-600">All financial transactions</div>
                        </button>

                        <button
                            onClick={() => generateReport('profit-loss')}
                            disabled={loading}
                            className="p-3 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg text-left transition-colors"
                        >
                            <div className="font-medium text-red-900">Profit & Loss</div>
                            <div className="text-xs text-red-600">Income vs expenses analysis</div>
                        </button>

                        <button
                            onClick={() => generateReport('active-students')}
                            disabled={loading}
                            className="p-3 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg text-left transition-colors"
                        >
                            <div className="font-medium text-teal-900">Active Students</div>
                            <div className="text-xs text-teal-600">Currently active students</div>
                        </button>

                        <button
                            onClick={() => generateReport('dropout-students')}
                            disabled={loading}
                            className="p-3 bg-orange-50 hover:bg-orange-100 border border-orange-200 rounded-lg text-left transition-colors"
                        >
                            <div className="font-medium text-orange-900">Dropout Students</div>
                            <div className="text-xs text-orange-600">Inactive/dropout students</div>
                        </button>

                        <button
                            onClick={() => generateReport('all-students')}
                            disabled={loading}
                            className="p-3 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg text-left transition-colors"
                        >
                            <div className="font-medium text-indigo-900">All Students</div>
                            <div className="text-xs text-indigo-600">Complete student list</div>
                        </button>
                    </div>
                </div>

                {loading && (
                    <div className="mt-6 text-center py-8">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                        <p className="mt-2 text-gray-600">Generating report...</p>
                    </div>
                )}
            </div>

            {/* Report Results */}
            {reportData && !loading && (
                <div className="card">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">{reportData.reportType}</h3>
                        <div className="flex gap-2">
                            <button
                                onClick={downloadCSV}
                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                            >
                                Download CSV
                            </button>
                            <button
                                onClick={downloadPDF}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                            >
                                Download PDF
                            </button>
                        </div>
                    </div>

                    {/* Summary Section */}
                    {reportData.summary && (
                        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                            <h4 className="font-semibold text-gray-700 mb-2">Summary</h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {Object.entries(reportData.summary).map(([key, value]) => (
                                    <div key={key}>
                                        <div className="text-xs text-gray-600 capitalize">
                                            {key.replace(/([A-Z])/g, ' $1').trim()}
                                        </div>
                                        <div className="text-lg font-semibold text-gray-900">
                                            {typeof value === 'number' && key.toLowerCase().includes('amount') || key.toLowerCase().includes('credits') || key.toLowerCase().includes('debits') || key.toLowerCase().includes('balance') || key.toLowerCase().includes('income') || key.toLowerCase().includes('expenses') || key.toLowerCase().includes('loss')
                                                ? `৳${value.toLocaleString()}`
                                                : value}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Data Preview */}
                    <div className="text-sm text-gray-600">
                        <p>Total Records: <span className="font-semibold">{reportData.totalRecords || reportData.totalStudents || reportData.totalEmployees || 'N/A'}</span></p>
                        <p className="mt-2 text-xs text-gray-500">Download the report in CSV or PDF format using the buttons above.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Reports;
