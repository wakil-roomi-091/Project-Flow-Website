import { motion } from 'framer-motion'

const ProjectCard3D = ({ name, progress, status, color, index, isInView }) => {
    const positions = [
        { top: '0%', left: '10%', rotate: -5, y: 0 },
        { top: '20%', left: '60%', rotate: 3, y: -20 },
        { top: '50%', left: '5%', rotate: 8, y: 10 },
        { top: '55%', left: '70%', rotate: -3, y: -10 },
        { top: '75%', left: '35%', rotate: 5, y: 0 },
    ]

    const position = positions[index % positions.length]

    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={isInView ? {
                opacity: 1,
                y: position.y,
                scale: 1,
                rotate: position.rotate,
                transition: { delay: index * 0.2, duration: 0.6, type: "spring" }
            } : {}}
            whileHover={{
                scale: 1.05,
                rotate: 0,
                y: -30,
                transition: { duration: 0.3 }
            }}
            className="absolute w-64 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-5 cursor-pointer hover:border-white/20 transition-all duration-300"
            style={{
                top: position.top,
                left: position.left,
                transform: `translate(-50%, -50%)`,
            }}
        >
            <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-white">{name}</h3>
                <span className={`text-xs px-2 py-1 rounded-full bg-gradient-to-r ${color}`}>
                    {status}
                </span>
            </div>

            <div className="mb-2">
                <div className="flex justify-between text-xs text-white/50 mb-1">
                    <span>Progress</span>
                    <span>{progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${progress}%` } : {}}
                        transition={{ delay: index * 0.2 + 0.5, duration: 1 }}
                        className={`h-full rounded-full bg-gradient-to-r ${color}`}
                    />
                </div>
            </div>

            <p className="text-xs text-white/40 mt-3">Last updated 2 days ago</p>
        </motion.div>
    )
}

export default ProjectCard3D