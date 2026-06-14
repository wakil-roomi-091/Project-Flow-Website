import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Calendar, TrendingUp } from 'lucide-react'

const RecentProjects = ({ projects, delay }) => {
    const navigate = useNavigate()

    const getStatusColor = (status) => {
        switch (status) {
            case 'Ongoing': return 'bg-blue-500/20 text-blue-400'
            case 'Completed': return 'bg-green-500/20 text-green-400'
            case 'Upcoming': return 'bg-yellow-500/20 text-yellow-400'
            case 'On Hold': return 'bg-gray-500/20 text-gray-400'
            default: return 'bg-gray-500/20 text-gray-400'
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all duration-300 h-full"
        >
            <div className="flex items-center justify-between mb-5">
                <div>
                    <h2 className="text-white font-semibold text-lg">Recent Projects</h2>
                    <p className="text-white/40 text-xs mt-0.5">Your latest 5 projects</p>
                </div>
                <button
                    onClick={() => navigate('/projects')}
                    className="text-white/40 hover:text-white text-sm flex items-center gap-1 transition-colors"
                >
                    View all <ArrowRight className="w-3 h-3" />
                </button>
            </div>

            <div className="space-y-3">
                {projects.length === 0 ? (
                    <div className="text-center py-10">
                        <p className="text-white/40 text-sm">No projects yet</p>
                        <button
                            onClick={() => navigate('/projects/new')}
                            className="text-blue-400 text-sm hover:text-blue-300 mt-2"
                        >
                            Create your first project
                        </button>
                    </div>
                ) : (
                    projects.map((project, idx) => (
                        <div
                            key={idx}
                            onClick={() => navigate(`/project/${project._id}`)}
                            className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-pointer group"
                        >
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                    <h3 className="text-white font-medium text-sm group-hover:text-blue-400 transition-colors">
                                        {project.projectName}
                                    </h3>
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(project.status)}`}>
                                        {project.status}
                                    </span>
                                </div>
                                <div className="flex items-center gap-4 text-xs text-white/40">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" />
                                        <span>Due {new Date(project.deadline).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <TrendingUp className="w-3 h-3" />
                                        <span>{project.progress}% complete</span>
                                    </div>
                                </div>
                                <div className="mt-2">
                                    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all"
                                            style={{ width: `${project.progress}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-blue-400 transition-colors" />
                        </div>
                    ))
                )}
            </div>
        </motion.div>
    )
}

export default RecentProjects