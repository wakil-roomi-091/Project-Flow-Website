import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { CheckCircle, Clock, Users, Zap } from 'lucide-react'
import api from '../../utils/api'

const CustomerSuccess = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })
    const [stats, setStats] = useState({
        projectsCompleted: 0,
        hoursSaved: 0,
        clientsServed: 0,
        successRate: 0
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let isMounted = true

        const fetchStats = async () => {
            try {
                const response = await api.get('/stats/success')
                if (response.data.success && isMounted) {
                    setStats(response.data.stats)
                }
            } catch (error) {
                console.error('Failed to fetch customer success stats:', error)
            } finally {
                if (isMounted) setLoading(false)
            }
        }

        fetchStats()

        return () => {
            isMounted = false
        }
    }, [])

    const formatNumber = (num) => {
        if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M+`
        if (num >= 1000) return `${(num / 1000).toFixed(0)}K+`
        return `${num}+`
    }

    const projectsCompleted = stats.projectsCompleted || 0
    const hoursSaved = stats.hoursSaved || 0
    const activeTeams = stats.clientsServed || 0
    const fasterDelivery = stats.successRate || 0

    const metrics = [
        {
            label: 'Projects Completed',
            value: loading ? '...' : formatNumber(projectsCompleted),
            icon: CheckCircle,
            gradient: 'from-green-500 to-emerald-500',
            description: 'Successfully delivered worldwide'
        },
        {
            label: 'Hours Saved',
            value: loading ? '...' : formatNumber(hoursSaved),
            icon: Clock,
            gradient: 'from-blue-500 to-cyan-500',
            description: 'Of manual work automated'
        },
        {
            label: 'Active Teams',
            value: loading ? '...' : formatNumber(activeTeams),
            icon: Users,
            gradient: 'from-purple-500 to-pink-500',
            description: 'Growing businesses trust us'
        },
        {
            label: 'Faster Delivery',
            value: loading ? '...' : `${fasterDelivery}%`,
            icon: Zap,
            gradient: 'from-orange-500 to-red-500',
            description: 'Average time saved per project'
        }
    ]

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
                    <span className="text-sm text-blue-400 font-semibold uppercase tracking-wider">Customer Success</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3 bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
                        Trusted by teams worldwide
                    </h2>
                    <p className="text-white/50 text-base max-w-2xl mx-auto">
                        Real results from real customers using ProjectFlow
                    </p>
                </motion.div>

                {/* Metrics Grid - Centered Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {metrics.map((metric, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: idx * 0.1, duration: 0.4 }}
                            whileHover={{ y: -4 }}
                            className="group bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 hover:bg-white/10 transition-all duration-300 text-center"
                        >
                            {/* Icon - Centered */}
                            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${metric.gradient} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}>
                                <metric.icon className="w-7 h-7 text-white" />
                            </div>

                            {/* Value - Centered */}
                            <p className="text-3xl md:text-4xl font-bold text-white mb-2">{metric.value}</p>

                            {/* Label - Centered */}
                            <p className="text-white/80 text-sm font-semibold mb-2">{metric.label}</p>

                            {/* Description - Centered */}
                            <p className="text-white/40 text-xs leading-relaxed">{metric.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default CustomerSuccess