import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { PlusCircle, ArrowRight } from 'lucide-react'

const QuickAddProject = ({ delay }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4 }}
            whileHover={{ y: -4 }}
            className="bg-gradient-to-br from-blue-500/10 to-purple-600/10 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all duration-300"
        >
            <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
                    <PlusCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">Start a New Project</h3>
                <p className="text-white/40 text-sm mb-4">Create a new project and track your progress</p>
                <Link to="/projects/new">
                    <button className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold text-white hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/20">
                        Create Project
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </Link>
            </div>
        </motion.div>
    )
}

export default QuickAddProject