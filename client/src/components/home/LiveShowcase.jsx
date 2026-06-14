import 'react'
import { FiTrendingUp, FiStar, FiClock, FiDollarSign } from 'react-icons/fi'

const LiveShowcase = () => {
    const stats = [
        { label: 'Revenue', value: '$12,500', icon: FiTrendingUp },
        { label: 'Projects', value: '24', icon: FiStar },
        { label: 'Active', value: '6', icon: FiClock },
        { label: 'Budget Left', value: '$42,500', icon: FiDollarSign },
    ]

    const chartData = [65, 45, 75, 55, 85, 70, 90, 80, 95, 88, 92, 98]

    return (
        <section className="py-20 px-4 relative">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Live Dashboard Preview</h2>
                    <p className="text-white/60">See your data at a glance</p>
                </div>

                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-semibold text-white">Dashboard</h3>
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="bg-white/5 rounded-xl p-4">
                                <stat.icon className="w-6 h-6 text-blue-400 mb-2" />
                                <p className="text-white/50 text-xs">{stat.label}</p>
                                <p className="text-2xl font-bold text-white">{stat.value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="h-48 bg-white/5 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-sm text-white/60">Revenue Trend</span>
                            <span className="text-sm text-green-500">+23.5%</span>
                        </div>
                        <div className="flex items-end h-32 gap-1">
                            {chartData.map((height, i) => (
                                <div
                                    key={i}
                                    className="flex-1 bg-gradient-to-t from-blue-500 to-purple-600 rounded-t"
                                    style={{ height: `${height}%` }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default LiveShowcase