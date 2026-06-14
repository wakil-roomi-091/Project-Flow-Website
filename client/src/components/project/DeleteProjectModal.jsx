import { motion, AnimatePresence } from 'framer-motion'
import { X, AlertTriangle } from 'lucide-react'
import { showSuccess, showError, showLoading, dismissToast } from '../../utils/toastConfig'
import api from '../../utils/api'

const DeleteProjectModal = ({ isOpen, onClose, project, onDelete }) => {
    const handleDelete = async () => {
        const loadingToast = showLoading('Deleting project...')

        try {
            const response = await api.delete(`/projects/${project._id}`)
            if (response.data.success) {
                dismissToast(loadingToast)
                showSuccess('Project deleted successfully')
                onDelete()
                onClose()
            }
        } catch (error) {
            dismissToast(loadingToast)
            showError(error.response?.data?.message || 'Failed to delete project')
        }
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="relative w-full max-w-md bg-[#0f0f23] border border-white/10 rounded-2xl p-6"
                    >
                        <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white">
                            <X className="w-5 h-5" />
                        </button>

                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
                                <AlertTriangle className="w-8 h-8 text-red-400" />
                            </div>
                            <h2 className="text-xl font-bold text-white mb-2">Delete Project</h2>
                            <p className="text-white/60 text-sm mb-6">
                                Are you sure you want to delete "{project?.projectName}"? This action cannot be undone.
                            </p>
                            <div className="flex gap-3">
                                <button
                                    onClick={handleDelete}
                                    className="flex-1 py-2 bg-red-500/20 border border-red-500/20 rounded-lg text-red-400 font-medium hover:bg-red-500/30 transition-all"
                                >
                                    Delete
                                </button>
                                <button
                                    onClick={onClose}
                                    className="flex-1 py-2 bg-white/5 border border-white/10 rounded-lg text-white hover:bg-white/10 transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}

export default DeleteProjectModal