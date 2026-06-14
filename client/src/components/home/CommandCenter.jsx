import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { Search, Layers, TrendingUp, Calendar, DollarSign, ArrowRight, FolderGit2, CheckCircle, AlertCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import api from '../../utils/api'

const CommandCenter = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })
    const [searchQuery, setSearchQuery] = useState('')
    const [token, setToken] = useState(null)
    const [userProjects, setUserProjects] = useState([])
    const [loading, setLoading] = useState(true)
    const [stats, setStats] = useState({
        totalProjects: 0,
        completedProjects: 0,
        ongoingProjects: 0,
        totalBudget: 0
    })
    const navigate = useNavigate()

    // Fix: useEffect with isMounted and function defined INSIDE
    useEffect(() => {
        let isMounted = true

        const loadData = async () => {
            const storedToken = localStorage.getItem('token')

            if (!storedToken) {
                if (isMounted) {
                    setToken(null)
                    setLoading(false)
                }
                return
            }

            if (isMounted) {
                setToken(storedToken)
            }

            try {
                const response = await api.get('/projects')
                const projects = response.data.projects || []

                if (isMounted) {
                    setUserProjects(projects.slice(0, 3))

                    const totalProjects = projects.length
                    const completedProjects = projects.filter(p => p.status === 'Completed').length
                    const ongoingProjects = projects.filter(p => p.status === 'Ongoing').length
                    const totalBudget = projects.reduce((sum, p) => sum + (p.budget || 0), 0)

                    setStats({
                        totalProjects,
                        completedProjects,
                        ongoingProjects,
                        totalBudget
                    })
                    setLoading(false)
                }
            } catch (error) {
                console.error('Error fetching user data:', error)
                if (isMounted) {
                    setLoading(false)
                }
            }
        }

        loadData()

        return () => {
            isMounted = false
        }
    }, [])

    const quickActions = [
        { icon: Layers, name: 'All Projects', shortcut: '⌘P', path: '/projects', color: 'from-blue-500 to-cyan-500' },
        { icon: TrendingUp, name: 'Dashboard', shortcut: '⌘A', path: '/dashboard', color: 'from-green-500 to-emerald-500' },
        { icon: Calendar, name: 'Profile', shortcut: '⌘D', path: '/profile', color: 'from-orange-500 to-red-500' },
        { icon: DollarSign, name: 'Financial Overview', shortcut: '⌘F', path: '/dashboard', color: 'from-purple-500 to-pink-500' },
    ]

    // If not logged in, hide the entire section
    if (!token && !loading) {
        return null
    }

    // Handle navigation
    const handleNavigation = (path) => {
        navigate(path)
    }

    // Format deadline
    const getDeadlineText = (deadline) => {
        const daysLeft = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24))
        if (daysLeft < 0) return 'Overdue'
        if (daysLeft === 0) return 'Today'
        if (daysLeft === 1) return '1 day left'
        return `${daysLeft} days left`
    }

    // Get urgency color
    const getUrgencyColor = (deadline) => {
        const daysLeft = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24))
        if (daysLeft < 0) return 'text-red-400'
        if (daysLeft <= 3) return 'text-orange-400'
        return 'text-white/30'
    }

    return (
        <section ref={ref} className="py-24 px-4 relative">
            <div className="max-w-4xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <span className="text-sm text-blue-400 font-semibold uppercase tracking-wider">Your Productivity Hub</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3">Your Projects at a Glance</h2>
                    <p className="text-white/50 text-base max-w-2xl mx-auto">
                        Manage and track all your projects from one central command center
                    </p>
                </motion.div>

                {/* User Stats Cards */}
                {!loading && token && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.1, duration: 0.4 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
                    >
                        <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-4 text-center">
                            <FolderGit2 className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-white">{stats.totalProjects}</p>
                            <p className="text-white/40 text-xs">Total Projects</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-4 text-center">
                            <CheckCircle className="w-6 h-6 text-green-400 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-white">{stats.completedProjects}</p>
                            <p className="text-white/40 text-xs">Completed</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-4 text-center">
                            <AlertCircle className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-white">{stats.ongoingProjects}</p>
                            <p className="text-white/40 text-xs">In Progress</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-4 text-center">
                            <DollarSign className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                            <p className="text-2xl font-bold text-white">${stats.totalBudget.toLocaleString()}</p>
                            <p className="text-white/40 text-xs">Total Budget</p>
                        </div>
                    </motion.div>
                )}

                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="relative mb-8"
                >
                    <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                        <div className="relative flex items-center bg-white/5 border border-white/10 rounded-xl overflow-hidden focus-within:border-white/20 transition-all duration-300">
                            <Search className="w-5 h-5 text-white/40 ml-4" />
                            <input
                                type="text"
                                placeholder="Search your projects..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full px-4 py-4 bg-transparent text-white placeholder-white/40 outline-none"
                            />
                            <div className="flex items-center gap-1 mr-4 text-xs text-white/30">
                                <span className="px-1.5 py-0.5 bg-white/5 rounded">⌘</span>
                                <span>K</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Quick Actions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div className="space-y-4">
                        <p className="text-xs text-white/40 uppercase tracking-wider mb-3">Quick Navigation</p>
                        <div className="grid grid-cols-2 gap-3">
                            {quickActions.map((action, idx) => (
                                <motion.button
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: 0.3 + idx * 0.1 }}
                                    whileHover={{ scale: 1.02 }}
                                    onClick={() => handleNavigation(action.path)}
                                    className="group flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 text-left"
                                >
                                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center`}>
                                        <action.icon className="w-4 h-4 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-white text-sm font-medium">{action.name}</p>
                                        <p className="text-white/30 text-xs">{action.shortcut}</p>
                                    </div>
                                    <ArrowRight className="w-4 h-4 text-white/30 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Recent Projects - Shows REAL user data */}
                    <div>
                        <p className="text-xs text-white/40 uppercase tracking-wider mb-3">Recent Projects</p>
                        <div className="space-y-2">
                            {loading ? (
                                // Loading skeletons
                                <>
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 animate-pulse">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-white/10" />
                                                <div>
                                                    <div className="w-32 h-4 bg-white/10 rounded mb-2" />
                                                    <div className="w-24 h-2 bg-white/10 rounded" />
                                                </div>
                                            </div>
                                            <div className="w-16 h-4 bg-white/10 rounded" />
                                        </div>
                                    ))}
                                </>
                            ) : userProjects.length > 0 ? (
                                userProjects.map((project, idx) => (
                                    <motion.div
                                        key={project._id || idx}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ delay: 0.4 + idx * 0.1 }}
                                        onClick={() => navigate(`/project/${project._id}`)}
                                        className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
                                    >
                                        <div className="flex items-center gap-3 flex-1">
                                            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                                                <FolderGit2 className="w-4 h-4 text-white/50" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-white text-sm font-medium">{project.projectName || project.name}</p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                                                            style={{ width: `${project.progress || 0}%` }}
                                                        />
                                                    </div>
                                                    <span className="text-white/40 text-xs">{project.progress || 0}%</span>
                                                </div>
                                            </div>
                                        </div>
                                        {project.deadline && (
                                            <span className={`text-xs ${getUrgencyColor(project.deadline)}`}>
                                                {getDeadlineText(project.deadline)}
                                            </span>
                                        )}
                                    </motion.div>
                                ))
                            ) : (
                                <div className="text-center py-8 bg-white/5 rounded-xl border border-white/10">
                                    <FolderGit2 className="w-12 h-12 text-white/20 mx-auto mb-2" />
                                    <p className="text-white/40 text-sm">No projects yet</p>
                                    <button
                                        onClick={() => navigate('/projects')}
                                        className="mt-3 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                                    >
                                        Create your first project →
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Keyboard Shortcuts Hint */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.7 }}
                    className="flex flex-wrap justify-center gap-4 text-center"
                >
                    <div className="flex items-center gap-2 text-xs text-white/30">
                        <span className="px-2 py-1 bg-white/5 rounded-md">⌘K</span>
                        <span>Search</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white/30">
                        <span className="px-2 py-1 bg-white/5 rounded-md">⌘P</span>
                        <span>Projects</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white/30">
                        <span className="px-2 py-1 bg-white/5 rounded-md">⌘A</span>
                        <span>Dashboard</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-white/30">
                        <span className="px-2 py-1 bg-white/5 rounded-md">⌘D</span>
                        <span>Profile</span>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default CommandCenter