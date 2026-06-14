import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { X, Crown, Zap, Gift } from 'lucide-react'
import { showSuccess, showError, showLoading, dismissToast } from '../utils/toastConfig'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import ProjectForm from '../components/project/ProjectForm'
import RatingModal from '../components/common/RatingModal'
import api from '../utils/api'

const AddProject = () => {
    const navigate = useNavigate()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [showRatingModal, setShowRatingModal] = useState(false)
    const [createdProjectId, setCreatedProjectId] = useState(null)
    const [createdProjectName, setCreatedProjectName] = useState('')
    const [showUpgradeModal, setShowUpgradeModal] = useState(false)
    const [limitError, setLimitError] = useState(null)
    const [formData, setFormData] = useState({
        projectName: '',
        description: '',
        clientName: '',
        category: 'Web',
        startDate: new Date().toISOString().split('T')[0],
        deadline: '',
        estimatedHours: 0,
        status: 'Upcoming',
        priority: 'Medium',
        progress: 0,
        budget: 0,
        amountReceived: 0,
        notes: ''
    })

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/login')
        }
    }, [navigate])

    const handleSubmit = async () => {
        setIsSubmitting(true)
        const loadingToast = showLoading('Creating project...')

        try {
            const response = await api.post('/projects', formData)
            if (response.data.success) {
                dismissToast(loadingToast)
                showSuccess('Project created successfully!')

                setCreatedProjectId(response.data.project._id)
                setCreatedProjectName(response.data.project.projectName)

                setShowRatingModal(true)
            }
        } catch (error) {
            dismissToast(loadingToast)

            // Check if this is a plan limit error
            if (error.response?.data?.limitReached) {
                setLimitError({
                    message: error.response.data.message,
                    currentPlan: error.response.data.currentPlan,
                    currentPlanName: error.response.data.currentPlanName,
                    maxProjects: error.response.data.maxProjects,
                    currentProjectCount: error.response.data.currentProjectCount
                })
                setShowUpgradeModal(true)
            } else {
                showError(error.response?.data?.message || 'Failed to create project')
            }
            setIsSubmitting(false)
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleModalClose = () => {
        setShowRatingModal(false)
        navigate(`/project/${createdProjectId}`)
    }

    const getPlanIcon = (plan) => {
        switch (plan) {
            case 'free': return <Gift className="w-12 h-12 text-green-400" />
            case 'pro': return <Zap className="w-12 h-12 text-blue-400" />
            case 'enterprise': return <Crown className="w-12 h-12 text-purple-400" />
            default: return <Gift className="w-12 h-12 text-green-400" />
        }
    }

    return (
        <div className="relative min-h-screen">
            {/* Background */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#0f0f23] to-[#05050f]" />
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl animate-slow-drift" />
                <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl animate-slow-drift" style={{ animationDelay: '3s' }} />
            </div>

            <Navbar />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8"
                >
                    <h1 className="text-2xl md:text-3xl font-bold text-white">Create New Project</h1>
                    <p className="text-white/50 text-sm mt-1">Fill in the details to get started</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    <ProjectForm
                        formData={formData}
                        setFormData={setFormData}
                        onSubmit={handleSubmit}
                        isSubmitting={isSubmitting}
                        submitText="Create Project"
                    />
                </motion.div>
            </div>

            <Footer />

            <RatingModal
                isOpen={showRatingModal}
                onClose={handleModalClose}
                projectId={createdProjectId}
                projectName={createdProjectName}
            />

            {/* Upgrade Modal - Shows when plan limit is reached */}
            {showUpgradeModal && limitError && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowUpgradeModal(false)} />
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="relative bg-gradient-to-br from-[#1a1a2e] to-[#0f0f23] border border-white/20 rounded-2xl max-w-md w-full p-6 shadow-2xl"
                    >
                        {/* Close button */}
                        <button
                            onClick={() => setShowUpgradeModal(false)}
                            className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Icon */}
                        <div className="flex justify-center mb-4">
                            <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 p-4 rounded-full">
                                {getPlanIcon(limitError.currentPlan)}
                            </div>
                        </div>

                        {/* Title */}
                        <h2 className="text-xl font-bold text-white text-center mb-2">
                            Project Limit Reached
                        </h2>

                        {/* Message */}
                        <p className="text-white/60 text-center text-sm mb-4">
                            {limitError.message}
                        </p>

                        {/* Stats */}
                        <div className="bg-white/5 rounded-xl p-4 mb-6">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-white/40 text-sm">Current Plan</span>
                                <span className="text-white font-medium capitalize">{limitError.currentPlanName}</span>
                            </div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-white/40 text-sm">Projects Used</span>
                                <span className="text-white font-medium">{limitError.currentProjectCount} / {limitError.maxProjects}</span>
                            </div>
                            <div className="w-full bg-white/10 rounded-full h-2 mt-2">
                                <div
                                    className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-full h-2 transition-all"
                                    style={{ width: `${(limitError.currentProjectCount / limitError.maxProjects) * 100}%` }}
                                />
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => {
                                    setShowUpgradeModal(false)
                                    navigate('/pricing')
                                }}
                                className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-medium text-white hover:scale-105 transition-all duration-300"
                            >
                                Upgrade Plan →
                            </button>
                            <button
                                onClick={() => setShowUpgradeModal(false)}
                                className="w-full py-3 bg-white/5 border border-white/10 rounded-xl font-medium text-white/70 hover:bg-white/10 transition-all duration-300"
                            >
                                Cancel
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    )
}

export default AddProject