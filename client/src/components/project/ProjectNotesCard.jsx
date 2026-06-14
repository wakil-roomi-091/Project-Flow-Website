import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'

const ProjectNotesCard = ({ project, delay }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all"
        >
            <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-white/40" />
                <h3 className="text-white font-semibold text-lg">Notes</h3>
            </div>

            {project.notes ? (
                <p className="text-white/70 text-sm leading-relaxed whitespace-pre-wrap">
                    {project.notes}
                </p>
            ) : (
                <p className="text-white/40 text-sm italic">No notes added yet</p>
            )}
        </motion.div>
    )
}

export default ProjectNotesCard