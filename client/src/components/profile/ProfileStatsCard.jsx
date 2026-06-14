import { motion } from 'framer-motion'
import { FolderGit2, CheckCircle, DollarSign, PlayCircle } from 'lucide-react'

const ProfileStatsCard = ({ stats, delay }) => {
    if (!stats) return null

    const statItems = [
        {
            label: 'Total Projects',
            value: stats.totalProjects || 0,
            icon: FolderGit2,
            gradient: 'from-blue-500 to-cyan-500',
            color: 'text-blue-400'
        },
        {
            label: 'Ongoing',
            value: stats.ongoingProjects || 0,
            icon: PlayCircle,
            gradient: 'from-yellow-500 to-orange-500',
            color: 'text-yellow-400'
        },
        {
            label: 'Completed',
            value: stats.completedProjects || 0,
            icon: CheckCircle,
            gradient: 'from-green-500 to-emerald-500',
            color: 'text-green-400'
        },
        {
            label: 'Total Budget',
            value: `$${(stats.totalBudget || 0).toLocaleString()}`,
            icon: DollarSign,
            gradient: 'from-purple-500 to-pink-500',
            color: 'text-purple-400'
        }
    ]

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delay || 0 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6"
        >
            <h3 className="text-lg font-semibold text-white mb-4">Your Stats</h3>

            <div className="space-y-4">
                {statItems.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-gradient-to-br ${item.gradient} bg-opacity-10`}>
                                <item.icon className={`w-4 h-4 ${item.color}`} />
                            </div>
                            <span className="text-white/60 text-sm">{item.label}</span>
                        </div>
                        <span className="text-white font-semibold text-lg">{item.value}</span>
                    </div>
                ))}
            </div>

            {/* Progress Ring for Completion Rate */}
            <div className="mt-6 pt-4 border-t border-white/10">
                <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/60">Completion Rate</span>
                    <span className="text-white font-semibold">{stats.completionRate || 0}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${stats.completionRate || 0}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                    />
                </div>
            </div>
        </motion.div>
    )
}

export default ProfileStatsCard