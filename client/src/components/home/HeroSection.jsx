import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import Hero3D from './Hero3D'
import api from '../../utils/api'

const HeroSection = () => {
    const [stats, setStats] = useState({
        revenueTracked: 0,
        activeUsers: 0,
        satisfaction: 0,
        totalProjects: 0
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let isMounted = true

        const fetchStats = async () => {
            try {
                const response = await api.get('/stats/hero')
                if (response.data.success && isMounted) {
                    setStats(response.data.stats)
                }
            } catch (error) {
                console.error('Failed to fetch hero stats:', error)
            } finally {
                if (isMounted) setLoading(false)
            }
        }

        fetchStats()

        return () => {
            isMounted = false
        }
    }, [])

    // Format large numbers (e.g., 125000 -> $125K)
    const formatRevenue = (amount) => {
        if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M+`
        if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K+`
        return `$${amount}+`
    }

    const formatNumber = (num) => {
        if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M+`
        if (num >= 1000) return `${(num / 1000).toFixed(0)}K+`
        return `${num}+`
    }

    return (
        <section className="relative min-h-screen overflow-hidden">
            {/* 3D Background */}
            <Hero3D />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pt-20">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-8"
                >
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    <span className="text-sm text-white/80 font-medium">Trusted by innovators worldwide</span>
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-center max-w-5xl mx-auto leading-[1.1] tracking-tight"
                >
                    Manage Projects Like
                    <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent block mt-2">
                        The Future
                    </span>
                </motion.h1>

                {/* Subheading */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="text-lg md:text-xl text-white/60 mt-6 max-w-2xl mx-auto text-center"
                >
                    Track deadlines, finances, and progress inside a beautiful command center.
                    The modern way to ship projects faster.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    className="flex flex-col sm:flex-row gap-4 mt-10"
                >
                    <Link to="/register">
                        <button className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold text-white hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40">
                            Start Free Trial
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                </motion.div>

                {/* Trusted By - Professional Logo Strip */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.0 }}
                    className="mt-12 text-center"
                >
                    <p className="text-white/40 text-xs uppercase tracking-wider mb-4">
                        Trusted by innovative teams
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
                        {['Linear', 'Vercel', 'Stripe', 'Notion', 'Figma'].map((company, idx) => (
                            <span
                                key={idx}
                                className="text-white/30 text-sm md:text-base font-medium tracking-wide hover:text-white/50 transition-colors duration-300"
                            >
                                {company}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Stats Row - REAL DATA from database */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.1 }}
                    className="flex flex-wrap justify-center gap-12 md:gap-16 mt-12 pt-8 border-t border-white/10"
                >
                    {loading ? (
                        // Show loading skeletons
                        <>
                            <div className="text-center">
                                <div className="w-24 h-8 bg-white/10 rounded-lg animate-pulse mx-auto mb-2" />
                                <div className="w-20 h-4 bg-white/5 rounded-lg animate-pulse mx-auto" />
                            </div>
                            <div className="text-center">
                                <div className="w-24 h-8 bg-white/10 rounded-lg animate-pulse mx-auto mb-2" />
                                <div className="w-20 h-4 bg-white/5 rounded-lg animate-pulse mx-auto" />
                            </div>
                            <div className="text-center">
                                <div className="w-24 h-8 bg-white/10 rounded-lg animate-pulse mx-auto mb-2" />
                                <div className="w-20 h-4 bg-white/5 rounded-lg animate-pulse mx-auto" />
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="text-center">
                                <p className="text-2xl md:text-3xl font-bold text-white">{formatRevenue(stats.revenueTracked)}</p>
                                <p className="text-sm text-white/50">Revenue Tracked</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl md:text-3xl font-bold text-white">{formatNumber(stats.activeUsers)}</p>
                                <p className="text-sm text-white/50">Active Users</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl md:text-3xl font-bold text-white">{stats.satisfaction}%</p>
                                <p className="text-sm text-white/50">Satisfaction</p>
                            </div>
                        </>
                    )}
                </motion.div>
            </div>
        </section>
    )
}

export default HeroSection