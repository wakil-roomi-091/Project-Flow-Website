import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FolderOpen, Plus } from 'lucide-react'

const ProjectEmptyState = () => {
    const navigate = useNavigate()

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
        >
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                <FolderOpen className="w-10 h-10 text-white/40" />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">No projects found</h3>
            <p className="text-white/40 text-sm mb-6">Get started by creating your first project</p>
            <button
                onClick={() => navigate('/projects/new')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-medium text-white hover:scale-105 transition-all duration-300"
            >
                <Plus className="w-4 h-4" />
                Create New Project
            </button>
        </motion.div>
    )
}

export default ProjectEmptyState