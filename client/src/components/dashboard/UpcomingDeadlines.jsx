import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { AlertCircle, Calendar, ChevronRight } from 'lucide-react'

const UpcomingDeadlines = ({ deadlines, delay }) => {
    const getDaysLeft = (deadline) => {
        const today = new Date()
        const deadlineDate = new Date(deadline)
        const diffTime = deadlineDate - today
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
        return diffDays
    }

    const getUrgencyColor = (days) => {
        if (days <= 3) return 'text-red-400 bg-red-500/10'
        if (days <= 7) return 'text-yellow-400 bg-yellow-500/10'
        return 'text-green-400 bg-green-500/10'
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all duration-300"
        >
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-white font-semibold text-lg">Upcoming Deadlines</h3>
                    <p className="text-white/40 text-sm">Projects due soon</p>
                </div>
                <Calendar className="w-5 h-5 text-white/40" />
            </div>

            <div className="space-y-3">
                {deadlines.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-white/40 text-sm">No upcoming deadlines</p>
                    </div>
                ) : (
                    deadlines.map((deadline, idx) => {
                        const daysLeft = getDaysLeft(deadline.deadline)
                        return (
                            <Link key={idx} to={`/project/${deadline._id}`}>
                                <div className="group flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer">
                                    <div className="flex-1">
                                        <h4 className="text-white text-sm font-medium group-hover:text-blue-400 transition-colors">
                                            {deadline.projectName}
                                        </h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className={`text-xs px-2 py-0.5 rounded-full ${getUrgencyColor(daysLeft)}`}>
                                                {daysLeft} days left
                                            </span>
                                            <span className="text-xs text-white/40">
                                                {new Date(deadline.deadline).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-white/30 group-hover:text-blue-400 transition-colors" />
                                </div>
                            </Link>
                        )
                    })
                )}
            </div>

            {deadlines.some(d => getDaysLeft(d.deadline) <= 3) && (
                <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                    <p className="text-red-400 text-xs">Some projects are due within 3 days! Take action now.</p>
                </div>
            )}
        </motion.div>
    )
}

export default UpcomingDeadlines