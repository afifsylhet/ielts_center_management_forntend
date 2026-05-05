import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { courseAPI } from '../../api/course.api';
import Loading from '../../components/common/Loading';

const CourseForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        code: '',
        description: '',
        duration: '',
        fee: '',
        status: 'active',
    });

    useEffect(() => {
        if (isEditMode) {
            fetchCourse();
        }
    }, [id]);

    const fetchCourse = async () => {
        setLoading(true);
        try {
            const response = await courseAPI.getCourseById(id);
            if (response.success) {
                const course = response.data.course;
                setFormData({
                    name: course.name || '',
                    code: course.code || '',
                    description: course.description || '',
                    duration: course.duration || '',
                    fee: course.fee || '',
                    status: course.status || 'active',
                });
            } else {
                alert('Failed to fetch course');
                navigate('/courses');
            }
        } catch (err) {
            console.error('Error fetching course:', err);
            alert(err.response?.data?.message || 'Error fetching course');
            navigate('/courses');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Validate
        if (!formData.name.trim()) {
            alert('Course name is required');
            setLoading(false);
            return;
        }

        try {
            const response = isEditMode
                ? await courseAPI.updateCourse(id, formData)
                : await courseAPI.createCourse(formData);

            if (response.success) {
                alert(`Course ${isEditMode ? 'updated' : 'created'} successfully!`);
                navigate('/courses');
            } else {
                alert(`Failed to ${isEditMode ? 'update' : 'create'} course`);
            }
        } catch (err) {
            console.error(`Error ${isEditMode ? 'updating' : 'creating'} course:`, err);
            const errorMsg = err.response?.data?.message || `Error ${isEditMode ? 'updating' : 'creating'} course`;
            alert(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEditMode) return <Loading />;

    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800">
                    {isEditMode ? 'Edit Course' : 'Add New Course'}
                </h1>
            </div>

            <div className="bg-white rounded-lg shadow p-6 max-w-2xl">
                <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        {/* Course Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Course Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="e.g., IELTS Preparation"
                            />
                        </div>

                        {/* Course Code */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Course Code
                            </label>
                            <input
                                type="text"
                                name="code"
                                value={formData.code}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="e.g., IELTS-101"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Description
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows="3"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Brief description of the course"
                            />
                        </div>

                        {/* Duration */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Duration
                            </label>
                            <input
                                type="text"
                                name="duration"
                                value={formData.duration}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="e.g., 3 months, 6 weeks"
                            />
                        </div>

                        {/* Fee */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Fee (৳)
                            </label>
                            <input
                                type="number"
                                name="fee"
                                value={formData.fee}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="0"
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Status
                            </label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex justify-end space-x-4">
                        <button
                            type="button"
                            onClick={() => navigate('/courses')}
                            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition duration-200"
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-200 disabled:bg-gray-400"
                            disabled={loading}
                        >
                            {loading ? 'Saving...' : isEditMode ? 'Update Course' : 'Create Course'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CourseForm;
