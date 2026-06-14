import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, TrendingUp, DollarSign } from 'lucide-react'

const ProjectCard = ({ project, delay }) => {
    const navigate = useNavigate()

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
            'High': 'text-red-400',
            'Medium': 'text-yellow-400',
            'Low': 'text-green-400'
        }
        return colors[priority] || 'text-gray-400'
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.3 }}
            whileHover={{ y: -4 }}
            onClick={() => navigate(`/project/${project._id}`)}
            className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-white/20 hover:bg-white/10 transition-all cursor-pointer group"
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <h3 className="text-white font-semibold text-base group-hover:text-blue-400 transition-colors">
                    {project.projectName}
                </h3>
                <div className="flex gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(project.status)}`}>
                        {project.status}
                    </span>
                </div>
            </div>

            {/* Description */}
            {project.description && (
                <p className="text-white/40 text-xs mb-3 line-clamp-2">
                    {project.description}
                </p>
            )}

            {/* Progress */}
            <div className="mb-3">
                <div className="flex justify-between text-xs text-white/40 mb-1">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all"
                        style={{ width: `${project.progress}%` }}
                    />
                </div>
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-3 text-xs text-white/40">
                <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>Due {new Date(project.deadline).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    <span className={getPriorityColor(project.priority)}>
                        {project.priority} Priority
                    </span>
                </div>
                {project.budget > 0 && (
                    <div className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        <span>${project.budget.toLocaleString()}</span>
                    </div>
                )}
            </div>
        </motion.div>
    )
}

export default ProjectCard