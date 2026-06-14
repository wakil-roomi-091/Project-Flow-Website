import { motion } from 'framer-motion'
import { Calendar, Clock, FolderOpen, User } from 'lucide-react'

const ProjectInfoCard = ({ project, delay }) => {
    const getDaysLeft = (deadline) => {
        const today = new Date()
        const deadlineDate = new Date(deadline)
        const diffTime = deadlineDate - today
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
        return diffDays
    }

    const daysLeft = getDaysLeft(project.deadline)
    const urgencyColor = daysLeft <= 3 ? 'text-red-400' : daysLeft <= 7 ? 'text-yellow-400' : 'text-green-400'

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all"
        >
            <h3 className="text-white font-semibold text-lg mb-4">Project Information</h3>

            <div className="space-y-4">
                <div className="flex items-start gap-3">
                    <FolderOpen className="w-4 h-4 text-white/40 mt-0.5" />
                    <div>
                        <p className="text-white/40 text-xs">Category</p>
                        <p className="text-white text-sm">{project.category || 'Not specified'}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <User className="w-4 h-4 text-white/40 mt-0.5" />
                    <div>
                        <p className="text-white/40 text-xs">Client</p>
                        <p className="text-white text-sm">{project.clientName || 'Not specified'}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-white/40 mt-0.5" />
                    <div>
                        <p className="text-white/40 text-xs">Timeline</p>
                        <p className="text-white text-sm">
                            {new Date(project.startDate).toLocaleDateString()} - {new Date(project.deadline).toLocaleDateString()}
                        </p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-white/40 mt-0.5" />
                    <div>
                        <p className="text-white/40 text-xs">Deadline Status</p>
                        <p className={`text-sm font-medium ${urgencyColor}`}>
                            {daysLeft <= 0 ? 'Past due' : `${daysLeft} days remaining`}
                        </p>
                    </div>
                </div>
            </div>

            {project.description && (
                <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-white/40 text-xs mb-1">Description</p>
                    <p className="text-white/70 text-sm">{project.description}</p>
                </div>
            )}
        </motion.div>
    )
}

export default ProjectInfoCard