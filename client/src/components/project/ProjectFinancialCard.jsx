import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

const ProjectFinancialCard = ({ project, delay }) => {
    const profitMargin = project.budget > 0
        ? ((project.amountReceived - project.budget) / project.budget * 100).toFixed(1)
        : 0

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all"
        >
            <h3 className="text-white font-semibold text-lg mb-4">Financial Summary</h3>

            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <span className="text-white/60 text-sm">Total Budget</span>
                    <span className="text-white font-semibold text-xl">${project.budget.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center">
                    <span className="text-white/60 text-sm">Amount Received</span>
                    <span className="text-green-400 font-semibold text-xl">${project.amountReceived.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                    <span className="text-white/60 text-sm">Amount Remaining</span>
                    <span className="text-yellow-400 font-semibold text-xl">${project.amountRemaining.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <span className="text-white/60 text-sm">Profit Margin</span>
                        {profitMargin >= 0 ? (
                            <TrendingUp className="w-3 h-3 text-green-400" />
                        ) : (
                            <TrendingDown className="w-3 h-3 text-red-400" />
                        )}
                    </div>
                    <span className={`font-semibold ${profitMargin >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {profitMargin}%
                    </span>
                </div>
            </div>

            {/* Progress Bar for Budget */}
            <div className="mt-4">
                <div className="flex justify-between text-xs text-white/40 mb-1">
                    <span>Budget Used</span>
                    <span>{project.budget > 0 ? Math.round((project.amountReceived / project.budget) * 100) : 0}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-green-500 to-yellow-500 rounded-full"
                        style={{ width: `${project.budget > 0 ? (project.amountReceived / project.budget) * 100 : 0}%` }}
                    />
                </div>
            </div>
        </motion.div>
    )
}

export default ProjectFinancialCard