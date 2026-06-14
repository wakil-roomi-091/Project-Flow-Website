import { motion } from 'framer-motion'

const BentoCard = ({ icon: Icon, title, description, gradient, isInView, delay }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay, duration: 0.4 }}
            whileHover={{ y: -4 }}
            className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 transition-all duration-300 hover:border-white/20 hover:bg-white/10 h-full"
        >
            {/* Icon */}
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-5 h-5 text-white" />
            </div>

            {/* Title */}
            <h3 className="text-white font-semibold text-base mb-2 group-hover:text-white transition-colors">
                {title}
            </h3>

            {/* Description */}
            <p className="text-white/50 text-sm leading-relaxed">
                {description}
            </p>
        </motion.div>
    )
}

export default BentoCard