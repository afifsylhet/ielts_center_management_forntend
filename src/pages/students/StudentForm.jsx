import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentAPI } from '../../api/student.api';
import { courseAPI } from '../../api/course.api';

const StudentForm = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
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
        session: '',
        agreementAmount: 0,
        status: 'active',
    });

    useEffect(() => {
        fetchActiveCourses();
    }, []);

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
            const response = await studentAPI.createStudent(formData);
            if (response.success) {
                alert('Student added successfully!');
                navigate('/students');
            } else {
                alert('Failed to add student');
            }
        } catch (err) {
            console.error('Error adding student:', err);
            const errorMsg = err.response?.data?.message || 'Error adding student';
            alert(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Add New Student</h1>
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

                        <div>
                            <label htmlFor="session" className="block text-sm font-medium text-gray-700 mb-1">
                                Session *
                            </label>
                            <input
                                type="text"
                                id="session"
                                name="session"
                                value={formData.session}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="e.g., 2024-Spring"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="agreementAmount" className="block text-sm font-medium text-gray-700 mb-1">
                                Agreement Amount *
                            </label>
                            <input
                                type="number"
                                id="agreementAmount"
                                name="agreementAmount"
                                value={formData.agreementAmount}
                                onChange={handleChange}
                                className="input-field"
                                min="0"
                                step="0.01"
                                required
                            />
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
                            {loading ? 'Adding...' : 'Add Student'}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/students')}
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

export default StudentForm;
