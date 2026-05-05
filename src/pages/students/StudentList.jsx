import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studentAPI } from '../../api/student.api';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const response = await studentAPI.getAllStudents();
            if (response.success) {
                // Backend returns { data: { students: [...], pagination: {...} } }
                setStudents(response.data.students || []);
            }
        } catch (err) {
            console.error('Failed to fetch students:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (studentId, newStatus) => {
        try {
            console.log('Updating student status:', { studentId, newStatus });
            const response = await studentAPI.updateStudentStatus(studentId, newStatus);
            console.log('Status update response:', response);

            if (response.success) {
                fetchStudents();
            } else {
                const errorMsg = response.message || 'Unknown error';
                console.error('Status update failed:', errorMsg);
                alert(`Failed to update student status: ${errorMsg}`);
            }
        } catch (err) {
            console.error('Error updating student status:', err);
            console.error('Error response:', err.response);
            console.error('Error message:', err.message);

            let errorMessage = 'Unknown error occurred';

            if (err.response) {
                // Server responded with error
                errorMessage = err.response.data?.message || `Server error: ${err.response.status}`;
            } else if (err.request) {
                // Request was made but no response
                errorMessage = 'No response from server. Please check if the backend is running.';
            } else {
                // Something else happened
                errorMessage = err.message;
            }

            alert(`Failed to update student status: ${errorMessage}`);
        }
    };

    const handleDelete = async (studentId) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            try {
                await studentAPI.deleteStudent(studentId);
                fetchStudents();
            } catch (err) {
                alert('Failed to delete student');
            }
        }
    };

    const filteredStudents = students.filter((student) => {
        const matchesSearch =
            student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (student.email || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || student.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-gray-600">Loading students...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Students</h1>
                <Link to="/students/new" className="btn-primary">
                    + Add New Student
                </Link>
            </div>

            {/* Filters */}
            <div className="card">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input-field"
                        />
                    </div>
                    <div>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="input-field"
                        >
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Students Table */}
            <div className="card">
                <div className="table-container">
                    <table className="table-standard">
                        <thead className="table-header">
                            <tr>
                                <th className="table-th">Name</th>
                                <th className="table-th">Email</th>
                                <th className="table-th">Phone</th>
                                <th className="table-th">Course</th>
                                <th className="table-th">Status</th>
                                <th className="table-th">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredStudents.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="table-td text-center text-gray-500">
                                        No students found
                                    </td>
                                </tr>
                            ) : (
                                filteredStudents.map((student) => (
                                    <tr key={student._id}>
                                        <td className="table-td font-medium">{student.name}</td>
                                        <td className="table-td">{student.email}</td>
                                        <td className="table-td">{student.phone}</td>
                                        <td className="table-td">{student.course || '-'}</td>
                                        <td className="table-td">
                                            <select
                                                value={student.status}
                                                onChange={(e) => handleStatusChange(student._id, e.target.value)}
                                                className="text-sm border rounded px-2 py-1"
                                            >
                                                <option value="active">Active</option>
                                                <option value="inactive">Inactive</option>
                                                <option value="completed">Completed</option>
                                            </select>
                                        </td>
                                        <td className="table-td">
                                            <div className="flex space-x-2">
                                                <Link
                                                    to={`/students/${student._id}`}
                                                    className="text-primary-600 hover:text-primary-800 font-medium text-sm"
                                                >
                                                    View
                                                </Link>
                                                <Link
                                                    to={`/students/${student._id}/edit`}
                                                    className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                                                >
                                                    Edit
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(student._id)}
                                                    className="text-red-600 hover:text-red-800 font-medium text-sm"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StudentList;
