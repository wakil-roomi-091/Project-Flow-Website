import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

const StatsCard = ({ title, value, icon: Icon, change, changeType, gradient, delay }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4 }}
            whileHover={{ y: -4 }}
            className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:border-white/20 hover:bg-white/10 transition-all duration-300"
        >
            <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-5 h-5 text-white" />
                </div>
                {change && (
                    <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full ${changeType === 'positive' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'} text-xs font-medium`}>
                        {changeType === 'positive' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {change}
                    </div>
                )}
            </div>

            <p className="text-white/50 text-sm mb-1">{title}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </motion.div>
    )
}

export default StatsCard