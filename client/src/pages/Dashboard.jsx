import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FolderGit2, PlayCircle, CheckCircle, DollarSign } from 'lucide-react'
import { showError, showLoading, dismissToast } from '../utils/toastConfig'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import StatsCard from '../components/dashboard/StatsCard'
import RecentProjects from '../components/dashboard/RecentProjects'
import UpcomingDeadlines from '../components/dashboard/UpcomingDeadlines'
import QuickAddProject from '../components/dashboard/QuickAddProject'
import ActivityChart from '../components/dashboard/ActivityChart'
import api from '../utils/api'

const Dashboard = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const [stats, setStats] = useState({
        totalProjects: 0,
        ongoingProjects: 0,
        completedProjects: 0,
        totalBudget: 0
    })
    const [recentProjects, setRecentProjects] = useState([])
    const [upcomingDeadlines, setUpcomingDeadlines] = useState([])
    const [weeklyActivity, setWeeklyActivity] = useState([]) // <-- NEW STATE

    const user = JSON.parse(localStorage.getItem('user') || '{}')

    useEffect(() => {
        let isMounted = true

        const fetchData = async () => {
            const token = localStorage.getItem('token')
            if (!token) {
                navigate('/login')
                return
            }

            const loadingToast = showLoading('Loading dashboard...')

            try {
                const response = await api.get('/projects/stats')

                if (response.data.success && isMounted) {
                    setStats(response.data.stats)
                    setRecentProjects(response.data.recentProjects)
                    setUpcomingDeadlines(response.data.upcomingDeadlines)
                    setWeeklyActivity(response.data.weeklyActivity || []) // <-- NEW
                }
                dismissToast(loadingToast)
            } catch (error) {
                dismissToast(loadingToast)
                if (isMounted) {
                    showError(error.response?.data?.message || 'Failed to load dashboard')
                }
            } finally {
                if (isMounted) {
                    setLoading(false)
                }
            }
        }

        fetchData()

        return () => {
            isMounted = false
        }
    }, [navigate])

    if (loading) {
        return (
            <div className="relative min-h-screen">
                <div className="fixed inset-0 -z-10">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#0f0f23] to-[#05050f]" />
                </div>
                <Navbar />
                <div className="flex items-center justify-center h-screen">
                    <div className="text-center">
                        <div className="w-12 h-12 border-2 border-white/20 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-white/60">Loading dashboard...</p>
                    </div>
                </div>
                <Footer />
            </div>
        )
    }

    return (
        <div className="relative min-h-screen">
            {/* Background */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#0f0f23] to-[#05050f]" />
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl animate-slow-drift" />
                <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl animate-slow-drift" style={{ animationDelay: '3s' }} />
            </div>

            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
                {/* Welcome Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-10"
                >
                    <h1 className="text-2xl md:text-3xl font-bold text-white">
                        Good {new Date().getHours() < 12 ? 'morning' : 'afternoon'}, {user.name?.split(' ')[0] || 'User'}
                    </h1>
                    <p className="text-white/50 text-sm mt-1">Here's an overview of your project activity</p>
                </motion.div>

                {/* Stats Cards Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                    <StatsCard
                        title="Total Projects"
                        value={stats.totalProjects}
                        icon={FolderGit2}
                        gradient="from-blue-500 to-cyan-500"
                        delay={0.1}
                    />
                    <StatsCard
                        title="Ongoing Projects"
                        value={stats.ongoingProjects}
                        icon={PlayCircle}
                        gradient="from-yellow-500 to-orange-500"
                        delay={0.15}
                    />
                    <StatsCard
                        title="Completed Projects"
                        value={stats.completedProjects}
                        icon={CheckCircle}
                        gradient="from-green-500 to-emerald-500"
                        delay={0.2}
                    />
                    <StatsCard
                        title="Total Budget"
                        value={`$${stats.totalBudget.toLocaleString()}`}
                        icon={DollarSign}
                        gradient="from-purple-500 to-pink-500"
                        delay={0.25}
                    />
                </div>

                {/* NEW LAYOUT: Recent Projects - Full Width */}
                <div className="mb-6">
                    <RecentProjects projects={recentProjects} delay={0.3} />
                </div>

                {/* Activity Chart - Full Width - NOW WITH REAL DATA */}
                <div className="mb-6">
                    <ActivityChart
                        stats={stats}
                        weeklyActivity={weeklyActivity}  // <-- PASS REAL DATA
                        delay={0.35}
                    />
                </div>

                {/* Bottom Row: Upcoming Deadlines + Quick Add Project - Side by Side */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <UpcomingDeadlines deadlines={upcomingDeadlines} delay={0.4} />
                    <QuickAddProject delay={0.45} />
                </div>
            </div>

            <Footer />
        </div>
    )
}

export default Dashboard