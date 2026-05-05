import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';
import MainLayout from '../components/layout/MainLayout';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import WaitingApproval from '../pages/auth/WaitingApproval';

// Dashboard Pages
import SuperAdminDashboard from '../pages/admin/SuperAdminDashboard';
import CenterDashboard from '../pages/dashboard/CenterDashboard';

// Student Pages
import StudentList from '../pages/students/StudentList';
import StudentForm from '../pages/students/StudentForm';
import StudentDetail from '../pages/students/StudentDetail';
import StudentEdit from '../pages/students/StudentEdit';

// Invoice Pages
import InvoiceList from '../pages/invoices/InvoiceList';
import InvoiceForm from '../pages/invoices/InvoiceForm';
import InvoicePrint from '../pages/invoices/InvoicePrint';
import InvoiceFormEnhanced from '../pages/invoices/InvoiceFormEnhanced';
import MoneyReceiptPrint from '../pages/invoices/MoneyReceiptPrint';

// Debit Pages
import DebitList from '../pages/debits/DebitList';
import DebitForm from '../pages/debits/DebitForm';
import DebitPrint from '../pages/debits/DebitPrint';

// Course Pages
import CourseList from '../pages/courses/CourseList';
import CourseForm from '../pages/courses/CourseForm';

// Teacher Pages
import TeacherForm from '../pages/teachers/TeacherForm';

// Staff Pages
import StaffForm from '../pages/staff/StaffForm';

const AppRoutes = () => {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/waiting-approval" element={<WaitingApproval />} />

            {/* Super Admin Routes */}
            <Route
                path="/admin/dashboard"
                element={
                    <ProtectedRoute requireSuperAdmin={true}>
                        <MainLayout>
                            <SuperAdminDashboard />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            {/* Center Admin Routes */}
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <CenterDashboard />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            {/* Student Routes */}
            <Route
                path="/students"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <StudentList />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/students/new"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <StudentForm />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/students/:id"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <StudentDetail />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/students/:id/edit"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <StudentEdit />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            {/* Invoice Routes */}
            <Route
                path="/invoices"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <InvoiceList />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            {/* New Money Receipt Route */}
            <Route
                path="/invoices/new"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <InvoiceFormEnhanced />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            {/* Legacy Invoice Route */}
            <Route
                path="/invoices/new-legacy"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <InvoiceForm />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            {/* Money Receipt Print Route */}
            <Route
                path="/invoices/:id"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <MoneyReceiptPrint />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/invoices/:id/print"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <MoneyReceiptPrint />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            {/* Legacy Invoice Print Route */}
            <Route
                path="/invoices/:id/print-legacy"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <InvoicePrint />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            {/* Debit Routes */}
            <Route
                path="/debits"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <DebitList />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/debits/new"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <DebitForm />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/debits/:id/print"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <DebitPrint />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            {/* Course Routes */}
            <Route
                path="/courses"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <CourseList />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/courses/new"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <CourseForm />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/courses/edit/:id"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <CourseForm />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            {/* Teacher Routes */}
            <Route
                path="/teachers/new"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <TeacherForm />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            {/* Staff Routes */}
            <Route
                path="/staff/new"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <StaffForm />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            {/* Default Redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
};

export default AppRoutes;
