import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TrendingUp, DollarSign, BarChart3, ArrowUpRight } from 'lucide-react'

const RevenueSection = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    const stats = [
        {
            label: 'Total Revenue Tracked',
            value: '$125,000+',
            icon: DollarSign,
            change: '+23.5%',
            changeType: 'positive',
            gradient: 'from-green-500 to-emerald-500',
            trend: 78
        },
        {
            label: 'Active Subscriptions',
            value: '1,247',
            icon: TrendingUp,
            change: '+18.2%',
            changeType: 'positive',
            gradient: 'from-blue-500 to-cyan-500',
            trend: 65
        },
        {
            label: 'Average Project Value',
            value: '$8,432',
            icon: BarChart3,
            change: '+5.1%',
            changeType: 'positive',
            gradient: 'from-purple-500 to-pink-500',
            trend: 42
        }
    ]

    // Chart data - fixed values (no random)
    const chartData = [
        { month: 'Jan', revenue: 42 },
        { month: 'Feb', revenue: 48 },
        { month: 'Mar', revenue: 55 },
        { month: 'Apr', revenue: 62 },
        { month: 'May', revenue: 68 },
        { month: 'Jun', revenue: 75 },
        { month: 'Jul', revenue: 82 },
        { month: 'Aug', revenue: 88 },
        { month: 'Sep', revenue: 94 },
        { month: 'Oct', revenue: 98 },
        { month: 'Nov', revenue: 102 },
        { month: 'Dec', revenue: 112 }
    ]

    // Max revenue for percentage calculation
    const maxRevenue = 112

    return (
        <section ref={ref} className="py-24 px-4 relative">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <span className="text-sm text-blue-400 font-semibold uppercase tracking-wider">Financial Insights</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3">Track your revenue growth</h2>
                    <p className="text-white/50 text-base max-w-2xl mx-auto">
                        Real-time financial data to help you make better business decisions
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: idx * 0.1, duration: 0.4 }}
                            whileHover={{ y: -4 }}
                            className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all duration-300"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.gradient} flex items-center justify-center`}>
                                    <stat.icon className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex items-center gap-1 text-sm">
                                    <span className="text-green-400 font-medium">{stat.change}</span>
                                    <ArrowUpRight className="w-3 h-3 text-green-400" />
                                </div>
                            </div>

                            <p className="text-white/50 text-sm mb-1">{stat.label}</p>
                            <p className="text-3xl font-bold text-white">{stat.value}</p>

                            {/* Mini progress bar */}
                            <div className="mt-4 pt-4 border-t border-white/10">
                                <div className="flex justify-between text-xs text-white/40 mb-1">
                                    <span>Growth trend</span>
                                    <span>+{stat.trend}%</span>
                                </div>
                                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={isInView ? { width: `${stat.trend}%` } : {}}
                                        transition={{ delay: idx * 0.2 + 0.5, duration: 1 }}
                                        className={`h-full rounded-full bg-gradient-to-r ${stat.gradient}`}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Revenue Chart Preview */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    whileHover={{ y: -4 }}
                    className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all duration-300"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-white font-semibold mb-1">Revenue Overview</h3>
                            <p className="text-white/40 text-sm">Monthly recurring revenue trend</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-white/50">Last 12 months</span>
                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                                <TrendingUp className="w-4 h-4 text-green-400" />
                            </div>
                        </div>
                    </div>

                    {/* Chart Bars */}
                    <div className="flex items-end h-48 gap-2">
                        {chartData.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={isInView ? { height: `${(item.revenue / maxRevenue) * 100}%` } : {}}
                                transition={{ delay: 0.5 + i * 0.03, duration: 0.6 }}
                                className="flex-1 bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-lg relative group"
                                style={{ height: `${(item.revenue / maxRevenue) * 100}%` }}
                            >
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/10 backdrop-blur-sm rounded px-2 py-1 text-xs text-white whitespace-nowrap">
                                    ${item.revenue}K
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Month Labels */}
                    <div className="flex justify-between mt-3">
                        {chartData.map((item, i) => (
                            <span key={i} className="text-xs text-white/40">{item.month}</span>
                        ))}
                    </div>

                    {/* Summary Stats */}
                    <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/10">
                        <div>
                            <p className="text-white/40 text-xs mb-1">Annual Growth Rate</p>
                            <p className="text-white font-semibold text-lg">+78%</p>
                        </div>
                        <div>
                            <p className="text-white/40 text-xs mb-1">Projected Year End</p>
                            <p className="text-white font-semibold text-lg">$245,000</p>
                        </div>
                    </div>
                </motion.div>

                {/* Call to Action */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.7, duration: 0.5 }}
                    className="text-center mt-8"
                >
                    <p className="text-white/40 text-sm">
                        Track your finances with precision • Real-time updates • Export reports
                    </p>
                </motion.div>
            </div>
        </section>
    )
}

export default RevenueSection