import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { studentAPI } from '../../api/student.api';
import { courseAPI } from '../../api/course.api';

const StudentEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [courses, setCourses] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        courseId: '',
        dateOfBirth: '',
        guardianName: '',
        guardianPhone: '',
        status: 'active',
    });

    useEffect(() => {
        fetchStudent();
        fetchActiveCourses();
    }, [id]);

    const fetchActiveCourses = async () => {
        try {
            const response = await courseAPI.getActiveCourses();
            if (response.success) {
                setCourses(response.data.courses);
            }
        } catch (err) {
            console.error('Error fetching courses:', err);
        }
    };

    const fetchStudent = async () => {
        try {
            setFetching(true);
            const response = await studentAPI.getStudentById(id);
            if (response.success) {
                const student = response.data;
                setFormData({
                    name: student.name || '',
                    email: student.email || '',
                    phone: student.phone || '',
                    address: student.address || '',
                    courseId: student.courseId || '',
                    dateOfBirth: student.dateOfBirth ? student.dateOfBirth.split('T')[0] : '',
                    guardianName: student.guardianName || '',
                    guardianPhone: student.guardianPhone || '',
                    status: student.status || 'active',
                });
            }
        } catch (err) {
            console.error('Failed to fetch student:', err);
            alert('Failed to load student data');
        } finally {
            setFetching(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await studentAPI.updateStudent(id, formData);
            if (response.success) {
                alert('Student updated successfully!');
                navigate(`/students/${id}`);
            } else {
                alert('Failed to update student');
            }
        } catch (err) {
            alert('Error updating student');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-gray-600">Loading student data...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Edit Student</h1>
            </div>

            <div className="card max-w-3xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                Full Name *
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="input-field"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email Address *
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="input-field"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                                Phone Number *
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="input-field"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-1">
                                Date of Birth
                            </label>
                            <input
                                type="date"
                                id="dateOfBirth"
                                name="dateOfBirth"
                                value={formData.dateOfBirth}
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>

                        <div>
                            <label htmlFor="courseId" className="block text-sm font-medium text-gray-700 mb-1">
                                Course
                            </label>
                            <select
                                id="courseId"
                                name="courseId"
                                value={formData.courseId}
                                onChange={handleChange}
                                className="input-field"
                            >
                                <option value="">Select a course (optional)</option>
                                {courses.map((course) => (
                                    <option key={course._id} value={course._id}>
                                        {course.name} {course.code ? `(${course.code})` : ''}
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
                                value={formData.status}
                                onChange={handleChange}
                                className="input-field"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                            Address
                        </label>
                        <textarea
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            rows="3"
                            className="input-field"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="guardianName" className="block text-sm font-medium text-gray-700 mb-1">
                                Guardian Name
                            </label>
                            <input
                                type="text"
                                id="guardianName"
                                name="guardianName"
                                value={formData.guardianName}
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>

                        <div>
                            <label htmlFor="guardianPhone" className="block text-sm font-medium text-gray-700 mb-1">
                                Guardian Phone
                            </label>
                            <input
                                type="tel"
                                id="guardianPhone"
                                name="guardianPhone"
                                value={formData.guardianPhone}
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>
                    </div>

                    <div className="flex space-x-4">
                        <button type="submit" disabled={loading} className="btn-primary">
                            {loading ? 'Updating...' : 'Update Student'}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate(`/students/${id}`)}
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

export default StudentEdit;
