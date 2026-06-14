import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronDown, Calendar as CalendarIcon } from 'lucide-react'
import { showSuccess, showError, showLoading, dismissToast } from '../../utils/toastConfig'
import api from '../../utils/api'

const formatProjectData = (project) => ({
    projectName: project?.projectName || '',
    description: project?.description || '',
    clientName: project?.clientName || '',
    category: project?.category || 'Web',
    startDate: project?.startDate ? new Date(project.startDate).toISOString().split('T')[0] : '',
    deadline: project?.deadline ? new Date(project.deadline).toISOString().split('T')[0] : '',
    estimatedHours: project?.estimatedHours || 0,
    status: project?.status || 'Upcoming',
    priority: project?.priority || 'Medium',
    progress: project?.progress || 0,
    budget: project?.budget || 0,
    amountReceived: project?.amountReceived || 0,
    notes: project?.notes || ''
})

const EditProjectModal = ({ isOpen, onClose, project, onUpdate }) => {
    const [openDropdown, setOpenDropdown] = useState(null)
    const [errors, setErrors] = useState({})
    const [isLoading, setIsLoading] = useState(false)

    const [formData, setFormData] = useState(() => formatProjectData(project))

    useEffect(() => {
        if (!isOpen || !project) return

        const nextFormData = formatProjectData(project)
        const timer = setTimeout(() => {
            setFormData(nextFormData)
        }, 0)

        return () => clearTimeout(timer)
    }, [isOpen, project])

    const categories = ['Web', 'Mobile', 'Design', 'Other']
    const statuses = ['Ongoing', 'Completed', 'Upcoming', 'On Hold']
    const priorities = ['High', 'Medium', 'Low']

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    const handleSelectChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }))
        setOpenDropdown(null)
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    const handleClickOutside = () => {
        setOpenDropdown(null)
    }

    const validateForm = () => {
        const newErrors = {}
        if (!formData.projectName.trim()) {
            newErrors.projectName = 'Project name is required'
        }
        if (!formData.deadline) {
            newErrors.deadline = 'Deadline is required'
        }
        return newErrors
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const newErrors = validateForm()
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        setIsLoading(true)
        const loadingToast = showLoading('Updating project...')

        try {
            const response = await api.put(`/projects/${project._id}`, formData)
            if (response.data.success) {
                dismissToast(loadingToast)
                showSuccess('Project updated successfully')
                onUpdate(response.data.project)
                onClose()
            }
        } catch (error) {
            dismissToast(loadingToast)
            showError(error.response?.data?.message || 'Failed to update project')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={handleClickOutside}>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#0f0f23] border border-white/10 rounded-2xl p-6"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-white">Edit Project</h2>
                            <button onClick={onClose} className="text-white/40 hover:text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Basic Information */}
                            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                                <h3 className="text-white font-semibold text-lg mb-4">Basic Information</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-white/70 text-sm mb-2">
                                            Project Name <span className="text-red-400">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="projectName"
                                            value={formData.projectName}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-2.5 bg-white/5 border rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-blue-500 transition-all ${errors.projectName ? 'border-red-500' : 'border-white/10'
                                                }`}
                                            placeholder="Enter project name"
                                        />
                                        {errors.projectName && (
                                            <p className="text-red-400 text-xs mt-1">{errors.projectName}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-white/70 text-sm mb-2">Client Name</label>
                                        <input
                                            type="text"
                                            name="clientName"
                                            value={formData.clientName}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-blue-500 transition-all"
                                            placeholder="Enter client name"
                                        />
                                    </div>
                                </div>

                                <div className="mt-4">
                                    <label className="block text-white/70 text-sm mb-2">Description</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="3"
                                        className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-blue-500 transition-all resize-none"
                                        placeholder="Project description..."
                                    />
                                </div>
                            </div>

                            {/* Timeline & Progress */}
                            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                                <h3 className="text-white font-semibold text-lg mb-4">Timeline & Progress</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-white/70 text-sm mb-2">Start Date</label>
                                        <div className="relative">
                                            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                                            <input
                                                type="date"
                                                name="startDate"
                                                value={formData.startDate}
                                                onChange={handleChange}
                                                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 transition-all cursor-pointer [color-scheme:dark]"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-white/70 text-sm mb-2">
                                            Deadline <span className="text-red-400">*</span>
                                        </label>
                                        <div className="relative">
                                            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                                            <input
                                                type="date"
                                                name="deadline"
                                                value={formData.deadline}
                                                onChange={handleChange}
                                                className={`w-full pl-10 pr-4 py-2.5 bg-white/5 border rounded-xl text-white focus:outline-none focus:border-blue-500 transition-all cursor-pointer [color-scheme:dark] ${errors.deadline ? 'border-red-500' : 'border-white/10'
                                                    }`}
                                            />
                                        </div>
                                        {errors.deadline && (
                                            <p className="text-red-400 text-xs mt-1">{errors.deadline}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                                    {/* Category Dropdown */}
                                    <div className="relative">
                                        <label className="block text-white/70 text-sm mb-2">Category</label>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                setOpenDropdown(openDropdown === 'category' ? null : 'category')
                                            }}
                                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-left flex items-center justify-between hover:border-white/20 transition-all"
                                        >
                                            <span>{formData.category}</span>
                                            <ChevronDown className={`w-4 h-4 text-white/40 transition-transform ${openDropdown === 'category' ? 'rotate-180' : ''}`} />
                                        </button>
                                        {openDropdown === 'category' && (
                                            <div className="absolute top-full left-0 right-0 mt-1 bg-[#1a1a2e] border border-white/10 rounded-xl overflow-hidden z-10">
                                                {categories.map(cat => (
                                                    <button
                                                        key={cat}
                                                        type="button"
                                                        onClick={() => handleSelectChange('category', cat)}
                                                        className="w-full px-4 py-2 text-left text-white/70 hover:bg-white/10 hover:text-white transition-all"
                                                    >
                                                        {cat}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Status Dropdown */}
                                    <div className="relative">
                                        <label className="block text-white/70 text-sm mb-2">Status</label>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                setOpenDropdown(openDropdown === 'status' ? null : 'status')
                                            }}
                                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-left flex items-center justify-between hover:border-white/20 transition-all"
                                        >
                                            <span>{formData.status}</span>
                                            <ChevronDown className={`w-4 h-4 text-white/40 transition-transform ${openDropdown === 'status' ? 'rotate-180' : ''}`} />
                                        </button>
                                        {openDropdown === 'status' && (
                                            <div className="absolute top-full left-0 right-0 mt-1 bg-[#1a1a2e] border border-white/10 rounded-xl overflow-hidden z-10">
                                                {statuses.map(status => (
                                                    <button
                                                        key={status}
                                                        type="button"
                                                        onClick={() => handleSelectChange('status', status)}
                                                        className="w-full px-4 py-2 text-left text-white/70 hover:bg-white/10 hover:text-white transition-all"
                                                    >
                                                        {status}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Priority Dropdown */}
                                    <div className="relative">
                                        <label className="block text-white/70 text-sm mb-2">Priority</label>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                setOpenDropdown(openDropdown === 'priority' ? null : 'priority')
                                            }}
                                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-left flex items-center justify-between hover:border-white/20 transition-all"
                                        >
                                            <span>{formData.priority}</span>
                                            <ChevronDown className={`w-4 h-4 text-white/40 transition-transform ${openDropdown === 'priority' ? 'rotate-180' : ''}`} />
                                        </button>
                                        {openDropdown === 'priority' && (
                                            <div className="absolute top-full left-0 right-0 mt-1 bg-[#1a1a2e] border border-white/10 rounded-xl overflow-hidden z-10">
                                                {priorities.map(priority => (
                                                    <button
                                                        key={priority}
                                                        type="button"
                                                        onClick={() => handleSelectChange('priority', priority)}
                                                        className="w-full px-4 py-2 text-left text-white/70 hover:bg-white/10 hover:text-white transition-all"
                                                    >
                                                        {priority}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                    <div>
                                        <label className="block text-white/70 text-sm mb-2">Progress ({formData.progress}%)</label>
                                        <input
                                            type="range"
                                            name="progress"
                                            value={formData.progress}
                                            onChange={handleChange}
                                            min="0"
                                            max="100"
                                            className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-blue-500 [&::-webkit-slider-thumb]:to-purple-600"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-white/70 text-sm mb-2">Estimated Hours</label>
                                        <input
                                            type="number"
                                            name="estimatedHours"
                                            value={formData.estimatedHours}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                            placeholder="0"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Financial Information */}
                            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                                <h3 className="text-white font-semibold text-lg mb-4">Financial Information</h3>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-white/70 text-sm mb-2">Budget ($)</label>
                                        <input
                                            type="number"
                                            name="budget"
                                            value={formData.budget}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                            placeholder="0"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-white/70 text-sm mb-2">Amount Received ($)</label>
                                        <input
                                            type="number"
                                            name="amountReceived"
                                            value={formData.amountReceived}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                            placeholder="0"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-white/70 text-sm mb-2">Remaining ($)</label>
                                        <input
                                            type="text"
                                            value={(formData.budget - formData.amountReceived).toLocaleString()}
                                            disabled
                                            className="w-full px-4 py-2.5 bg-white/10 border border-white/10 rounded-xl text-white/50 cursor-not-allowed text-center"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Notes */}
                            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                                <h3 className="text-white font-semibold text-lg mb-4">Notes</h3>
                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-blue-500 transition-all resize-none"
                                    placeholder="Any additional notes or instructions..."
                                />
                            </div>

                            {/* Submit Buttons */}
                            <div className="flex gap-4">
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold text-white hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? (
                                        <div className="flex items-center justify-center gap-2">
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            <span>Saving...</span>
                                        </div>
                                    ) : (
                                        'Save Changes'
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}

export default EditProjectModal