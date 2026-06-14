import { motion } from 'framer-motion'
import { BarChart3 } from 'lucide-react'
import { useState } from 'react'

const ActivityChart = ({ stats, weeklyActivity = [], delay }) => {
    const [hoveredBar, setHoveredBar] = useState(null)

    // If no real data yet, show loading
    if (!weeklyActivity.length) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay, duration: 0.4 }}
                className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all duration-300"
            >
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-white font-semibold text-lg">Weekly Activity</h3>
                        <p className="text-white/40 text-sm">Loading real data...</p>
                    </div>
                    <BarChart3 className="w-5 h-5 text-white/40" />
                </div>
                <div className="flex items-end h-40 gap-2">
                    {[1, 2, 3, 4, 5, 6, 7].map((_, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                            <div className="w-full bg-white/10 rounded-t-lg animate-pulse" style={{ height: '60px' }} />
                            <span className="text-xs text-white/40">---</span>
                        </div>
                    ))}
                </div>
                <div className="mt-6 pt-4 border-t border-white/10">
                    <div className="flex justify-between">
                        <div>
                            <p className="text-white/40 text-xs">Total Projects</p>
                            <p className="text-white font-semibold text-xl">{stats?.totalProjects || 0}</p>
                        </div>
                        <div>
                            <p className="text-white/40 text-xs">Completion Rate</p>
                            <p className="text-white font-semibold text-xl">
                                {stats?.totalProjects > 0
                                    ? Math.round((stats.completedProjects / stats.totalProjects) * 100)
                                    : 0}%
                            </p>
                        </div>
                        <div>
                            <p className="text-white/40 text-xs">Active Projects</p>
                            <p className="text-white font-semibold text-xl">{stats?.ongoingProjects || 0}</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        )
    }

    // Use REAL data from database
    const data = weeklyActivity.map(item => ({
        label: item.day,
        value: item.count
    }))

    // Calculate max for proper scaling
    const maxCount = Math.max(...data.map(d => d.value), 1)

    // Calculate bar height in pixels (max height = 120px)
    const getBarHeight = (value) => {
        return (value / maxCount) * 120
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all duration-300"
        >
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-white font-semibold text-lg">Weekly Activity</h3>
                    <p className="text-white/40 text-sm">Projects created this week</p>
                </div>
                <BarChart3 className="w-5 h-5 text-white/40" />
            </div>

            <div className="flex items-end h-40 gap-2">
                {data.map((item, idx) => {
                    const barHeight = getBarHeight(item.value)
                    const isHovered = hoveredBar === idx

                    return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 relative">
                            {/* Tooltip on hover */}
                            {isHovered && item.value > 0 && (
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#1a1a2e] border border-white/10 rounded-lg px-2 py-1 z-10 whitespace-nowrap">
                                    <span className="text-xs text-white font-medium">{item.value} project{item.value !== 1 ? 's' : ''}</span>
                                </div>
                            )}

                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: barHeight }}
                                transition={{ delay: delay + idx * 0.05, duration: 0.6 }}
                                onMouseEnter={() => setHoveredBar(idx)}
                                onMouseLeave={() => setHoveredBar(null)}
                                className="w-full bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg cursor-pointer transition-all duration-300 hover:opacity-80"
                                style={{ height: `${barHeight}px` }}
                            />
                            <span className="text-xs text-white/40">{item.label}</span>
                        </div>
                    )
                })}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10">
                <div className="flex justify-between">
                    <div>
                        <p className="text-white/40 text-xs">Total Projects</p>
                        <p className="text-white font-semibold text-xl">{stats?.totalProjects || 0}</p>
                    </div>
                    <div>
                        <p className="text-white/40 text-xs">Completion Rate</p>
                        <p className="text-white font-semibold text-xl">
                            {stats?.totalProjects > 0
                                ? Math.round((stats.completedProjects / stats.totalProjects) * 100)
                                : 0}%
                        </p>
                    </div>
                    <div>
                        <p className="text-white/40 text-xs">Active Projects</p>
                        <p className="text-white font-semibold text-xl">{stats?.ongoingProjects || 0}</p>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default ActivityChart