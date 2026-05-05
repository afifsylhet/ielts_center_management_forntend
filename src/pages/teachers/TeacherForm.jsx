import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { teacherAPI } from '../../api/teacher.api';
import { courseAPI } from '../../api/course.api';

const TeacherForm = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [courses, setCourses] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        designation: 'Teacher',
        courseIds: [],
        joiningDate: new Date().toISOString().split('T')[0],
        salary: 0,
        status: 'active',
        address: '',
        qualification: '',
        experience: ''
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

    const handleCourseSelection = (e) => {
        const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
        setFormData({
            ...formData,
            courseIds: selectedOptions
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await teacherAPI.createTeacher(formData);
            if (response.success) {
                alert('Teacher added successfully!');
                navigate('/dashboard');
            } else {
                alert('Failed to add teacher');
            }
        } catch (err) {
            console.error('Error adding teacher:', err);
            const errorMsg = err.message || 'Error adding teacher';
            alert(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Add New Teacher</h1>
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
                            <label htmlFor="designation" className="block text-sm font-medium text-gray-700 mb-1">
                                Designation
                            </label>
                            <input
                                type="text"
                                id="designation"
                                name="designation"
                                value={formData.designation}
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>

                        <div>
                            <label htmlFor="courseIds" className="block text-sm font-medium text-gray-700 mb-1">
                                Courses (Hold Ctrl/Cmd to select multiple)
                            </label>
                            <select
                                id="courseIds"
                                name="courseIds"
                                multiple
                                value={formData.courseIds}
                                onChange={handleCourseSelection}
                                className="input-field"
                                size="4"
                            >
                                {courses.map((course) => (
                                    <option key={course._id} value={course._id}>
                                        {course.name} {course.code ? `(${course.code})` : ''}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="joiningDate" className="block text-sm font-medium text-gray-700 mb-1">
                                Joining Date
                            </label>
                            <input
                                type="date"
                                id="joiningDate"
                                name="joiningDate"
                                value={formData.joiningDate}
                                onChange={handleChange}
                                className="input-field"
                            />
                        </div>

                        <div>
                            <label htmlFor="salary" className="block text-sm font-medium text-gray-700 mb-1">
                                Salary
                            </label>
                            <input
                                type="number"
                                id="salary"
                                name="salary"
                                value={formData.salary}
                                onChange={handleChange}
                                className="input-field"
                                min="0"
                            />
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
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="qualification" className="block text-sm font-medium text-gray-700 mb-1">
                                Qualification
                            </label>
                            <input
                                type="text"
                                id="qualification"
                                name="qualification"
                                value={formData.qualification}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="e.g., MSc in English, CELTA Certified"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
                                Experience
                            </label>
                            <input
                                type="text"
                                id="experience"
                                name="experience"
                                value={formData.experience}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="e.g., 5 years in IELTS training"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                                Address
                            </label>
                            <textarea
                                id="address"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                className="input-field"
                                rows="3"
                            />
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={loading}
                        >
                            {loading ? 'Adding...' : 'Add Teacher'}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/dashboard')}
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

export default TeacherForm;
