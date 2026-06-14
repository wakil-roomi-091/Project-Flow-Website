import { useState } from 'react'
import { motion } from 'framer-motion'
import { Edit2, Save, X, User, Mail } from 'lucide-react'

const ProfileInfoCard = ({ user, editing, onEdit, onCancel, onUpdate, delay }) => {
    const [formData, setFormData] = useState(() => ({
        name: user?.name || '',
        email: user?.email || ''
    }))
    const [errors, setErrors] = useState({})

    const handleEditClick = () => {
        setFormData({
            name: user?.name || '',
            email: user?.email || ''
        })
        onEdit()
    }

    const validateForm = () => {
        const newErrors = {}

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required'
        } else if (formData.name.length < 2) {
            newErrors.name = 'Name must be at least 2 characters'
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required'
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (validateForm()) {
            await onUpdate(formData)
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    if (!user) return null

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delay || 0 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6"
        >
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Profile Information</h3>
                {!editing && (
                    <button
                        onClick={handleEditClick}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white text-sm transition-all duration-200"
                    >
                        <Edit2 className="w-4 h-4" />
                        Edit
                    </button>
                )}
            </div>

            {editing ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name Field */}
                    <div>
                        <label className="block text-white/60 text-sm mb-2">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={`w-full bg-white/5 border ${errors.name ? 'border-red-500/50' : 'border-white/10'} rounded-lg px-10 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 transition-all`}
                                placeholder="Enter your name"
                            />
                        </div>
                        {errors.name && (
                            <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                        )}
                    </div>

                    {/* Email Field */}
                    <div>
                        <label className="block text-white/60 text-sm mb-2">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={`w-full bg-white/5 border ${errors.email ? 'border-red-500/50' : 'border-white/10'} rounded-lg px-10 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 transition-all`}
                                placeholder="Enter your email"
                            />
                        </div>
                        {errors.email && (
                            <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2">
                        <button
                            type="submit"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium hover:opacity-90 transition-all"
                        >
                            <Save className="w-4 h-4" />
                            Save Changes
                        </button>
                        <button
                            type="button"
                            onClick={onCancel}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white text-sm transition-all"
                        >
                            <X className="w-4 h-4" />
                            Cancel
                        </button>
                    </div>
                </form>
            ) : (
                <div className="space-y-3">
                    <div className="flex items-center gap-3 py-2 border-b border-white/5">
                        <User className="w-4 h-4 text-purple-400" />
                        <div className="flex-1">
                            <p className="text-white/40 text-xs">Full Name</p>
                            <p className="text-white">{user.name}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 py-2">
                        <Mail className="w-4 h-4 text-purple-400" />
                        <div className="flex-1">
                            <p className="text-white/40 text-xs">Email Address</p>
                            <p className="text-white">{user.email}</p>
                        </div>
                    </div>
                </div>
            )}
        </motion.div>
    )
}

export default ProfileInfoCard