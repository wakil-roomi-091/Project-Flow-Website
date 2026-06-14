import { motion } from 'framer-motion'
import { TrendingUp, Clock } from 'lucide-react'

const ProjectProgressCard = ({ project, delay }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all"
        >
            <h3 className="text-white font-semibold text-lg mb-4">Progress</h3>

            <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/60">Overall Completion</span>
                    <span className="text-white font-semibold">{project.progress}%</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${project.progress}%` }}
                        transition={{ duration: 0.8 }}
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div className="text-center">
                    <TrendingUp className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                    <p className="text-white/40 text-xs">Estimated Hours</p>
                    <p className="text-white font-semibold">{project.estimatedHours || 0}h</p>
                </div>
                <div className="text-center">
                    <Clock className="w-5 h-5 text-purple-400 mx-auto mb-2" />
                    <p className="text-white/40 text-xs">Created At</p>
                    <p className="text-white font-semibold text-sm">
                        {new Date(project.createdAt).toLocaleDateString()}
                    </p>
                </div>
            </div>
        </motion.div>
    )
}

export default ProjectProgressCard