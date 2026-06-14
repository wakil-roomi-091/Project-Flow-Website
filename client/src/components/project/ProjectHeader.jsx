import { motion } from 'framer-motion'
import { ArrowLeft, Edit2, Trash2 } from 'lucide-react'

const ProjectHeader = ({ project, onEdit, onDelete }) => {
    const getStatusColor = (status) => {
        const colors = {
            'Ongoing': 'bg-blue-500/20 text-blue-400',
            'Completed': 'bg-green-500/20 text-green-400',
            'Upcoming': 'bg-yellow-500/20 text-yellow-400',
            'On Hold': 'bg-gray-500/20 text-gray-400'
        }
        return colors[status] || 'bg-gray-500/20 text-gray-400'
    }

    const getPriorityColor = (priority) => {
        const colors = {
            'High': 'bg-red-500/20 text-red-400',
            'Medium': 'bg-yellow-500/20 text-yellow-400',
            'Low': 'bg-green-500/20 text-green-400'
        }
        return colors[priority] || 'bg-gray-500/20 text-gray-400'
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
        >
            {/* Back Button */}
            <button
                onClick={() => window.history.back()}
                className="flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-4"
            >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm">Back</span>
            </button>

            {/* Header Content */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <h1 className="text-2xl md:text-3xl font-bold text-white">
                            {project.projectName}
                        </h1>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(project.status)}`}>
                            {project.status}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${getPriorityColor(project.priority)}`}>
                            {project.priority} Priority
                        </span>
                    </div>
                    {project.clientName && (
                        <p className="text-white/50 text-sm">
                            Client: {project.clientName}
                        </p>
                    )}
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3">
                    <button
                        onClick={onEdit}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white hover:bg-white/10 transition-all"
                    >
                        <Edit2 className="w-4 h-4" />
                        <span className="text-sm">Edit</span>
                    </button>
                    <button
                        onClick={onDelete}
                        className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 hover:bg-red-500/20 transition-all"
                    >
                        <Trash2 className="w-4 h-4" />
                        <span className="text-sm">Delete</span>
                    </button>
                </div>
            </div>
        </motion.div>
    )
}

export default ProjectHeader