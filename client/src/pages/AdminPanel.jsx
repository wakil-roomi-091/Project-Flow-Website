import { useState, useEffect, useRef } from 'react'
import { Users, Crown, Zap, Gift, Check, X, ChevronDown, Mail, Calendar, Rocket } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { showSuccess, showError } from '../utils/toastConfig'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import api from '../utils/api'

const AdminPanel = () => {
    const { loading: authLoading } = useAuth()
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [openDropdown, setOpenDropdown] = useState(null)
    const [dropdownPosition, setDropdownPosition] = useState({})
    const dropdownRefs = useRef({})
    const [isMobile, setIsMobile] = useState(false)

    // Detect mobile screen
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768)
        }
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    const fetchUsers = async () => {
        try {
            setLoading(true)
            const response = await api.get('/subscriptions/admin/all')
            if (response.data.success) {
                setUsers(response.data.users)
            }
        } catch {
            showError('Failed to load users')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        let mounted = true
        const load = async () => {
            if (!mounted) return
            await fetchUsers()
        }
        load()
        return () => { mounted = false }
    }, [])

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (openDropdown && !dropdownRefs.current[openDropdown]?.contains(event.target)) {
                setOpenDropdown(null)
            }
        }
        document.addEventListener('click', handleClickOutside)
        return () => document.removeEventListener('click', handleClickOutside)
    }, [openDropdown])

    const handleDropdownClick = (userId, buttonElement) => {
        if (openDropdown === userId) {
            setOpenDropdown(null)
            return
        }

        const rect = buttonElement.getBoundingClientRect()
        const spaceBelow = window.innerHeight - rect.bottom
        const spaceAbove = rect.top
        const dropdownHeight = 180 // Increased for 4 options

        const showAbove = spaceBelow < dropdownHeight && spaceAbove > spaceBelow

        setDropdownPosition({
            showAbove,
            left: rect.left
        })
        setOpenDropdown(userId)
    }

    const updateUserPlan = async (userId, newPlan) => {
        try {
            const response = await api.put(`/subscriptions/admin/update/${userId}`, {
                plan: newPlan
            })
            if (response.data.success) {
                showSuccess(`User plan updated to ${newPlan}`)
                fetchUsers()
                setOpenDropdown(null)
            }
        } catch {
            showError('Failed to update user plan')
        }
    }

    const getPlanIcon = (plan) => {
        switch (plan) {
            case 'free': return <Gift className="w-4 h-4 text-green-400" />
            case 'starter': return <Rocket className="w-4 h-4 text-cyan-400" />
            case 'pro': return <Zap className="w-4 h-4 text-blue-400" />
            case 'enterprise': return <Crown className="w-4 h-4 text-purple-400" />
            default: return <Users className="w-4 h-4" />
        }
    }

    const getPlanColor = (plan) => {
        switch (plan) {
            case 'free': return 'bg-green-500/20 text-green-400 border-green-500/30'
            case 'starter': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
            case 'pro': return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
            case 'enterprise': return 'bg-purple-500/20 text-purple-400 border-purple-500/30'
            default: return 'bg-gray-500/20 text-gray-400'
        }
    }

    // Updated planOptions with 4 plans
    const planOptions = [
        { value: 'free', label: 'Free', icon: <Gift className="w-3.5 h-3.5" />, color: 'text-green-400' },
        { value: 'starter', label: 'Starter', icon: <Rocket className="w-3.5 h-3.5" />, color: 'text-cyan-400' },
        { value: 'pro', label: 'Pro', icon: <Zap className="w-3.5 h-3.5" />, color: 'text-blue-400' },
        { value: 'enterprise', label: 'Enterprise', icon: <Crown className="w-3.5 h-3.5" />, color: 'text-purple-400' }
    ]

    // Show loading while auth is loading
    if (authLoading) {
        return (
            <div className="relative min-h-screen">
                <div className="fixed inset-0 -z-10 bg-gradient-to-br from-[#0a0a1a] via-[#0f0f23] to-[#05050f]" />
                <Navbar />
                <div className="flex items-center justify-center h-screen">
                    <div className="text-center">
                        <div className="w-12 h-12 border-2 border-white/20 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-white/60">Loading...</p>
                    </div>
                </div>
                <Footer />
            </div>
        )
    }

    if (loading) {
        return (
            <div className="relative min-h-screen">
                <div className="fixed inset-0 -z-10 bg-gradient-to-br from-[#0a0a1a] via-[#0f0f23] to-[#05050f]" />
                <Navbar />
                <div className="flex items-center justify-center h-screen">
                    <div className="text-center">
                        <div className="w-12 h-12 border-2 border-white/20 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-white/60">Loading users...</p>
                    </div>
                </div>
                <Footer />
            </div>
        )
    }

    // Calculate stats for 4 plans
    const freeCount = users.filter(u => u.plan === 'free').length
    const starterCount = users.filter(u => u.plan === 'starter').length
    const proCount = users.filter(u => u.plan === 'pro').length
    const enterpriseCount = users.filter(u => u.plan === 'enterprise').length

    return (
        <div className="relative min-h-screen">
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#0f0f23] to-[#05050f]" />
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl animate-slow-drift" />
                <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl animate-slow-drift" />
            </div>

            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
                <div className="mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-white">Admin Panel</h1>
                    <p className="text-white/50 text-sm mt-1">Manage users and subscriptions</p>
                </div>

                {/* Stats - Responsive Grid (4 plans now) */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/50 text-xs md:text-sm">Total Users</p>
                                <p className="text-xl md:text-2xl font-bold text-white">{users.length}</p>
                            </div>
                            <Users className="w-6 h-6 md:w-8 md:h-8 text-white/30" />
                        </div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/50 text-xs md:text-sm">Free</p>
                                <p className="text-xl md:text-2xl font-bold text-green-400">{freeCount}</p>
                            </div>
                            <Gift className="w-6 h-6 md:w-8 md:h-8 text-green-500/30" />
                        </div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/50 text-xs md:text-sm">Starter</p>
                                <p className="text-xl md:text-2xl font-bold text-cyan-400">{starterCount}</p>
                            </div>
                            <Rocket className="w-6 h-6 md:w-8 md:h-8 text-cyan-500/30" />
                        </div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/50 text-xs md:text-sm">Pro</p>
                                <p className="text-xl md:text-2xl font-bold text-blue-400">{proCount}</p>
                            </div>
                            <Zap className="w-6 h-6 md:w-8 md:h-8 text-blue-500/30" />
                        </div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/50 text-xs md:text-sm">Enterprise</p>
                                <p className="text-xl md:text-2xl font-bold text-purple-400">{enterpriseCount}</p>
                            </div>
                            <Crown className="w-6 h-6 md:w-8 md:h-8 text-purple-500/30" />
                        </div>
                    </div>
                </div>

                {/* MOBILE: Card View (visible only on mobile) */}
                {isMobile && (
                    <div className="space-y-4 md:hidden">
                        {users.map((u) => (
                            <div key={u._id} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-white/20 transition-all">
                                {/* Header with Avatar and Name */}
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                            <span className="text-white text-sm font-medium">
                                                {u.name?.charAt(0).toUpperCase() || 'U'}
                                            </span>
                                        </div>
                                        <div>
                                            <h3 className="text-white font-semibold">{u.name}</h3>
                                            <div className="flex items-center gap-1 mt-0.5">
                                                <Mail className="w-3 h-3 text-white/30" />
                                                <span className="text-white/50 text-xs">{u.email}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getPlanColor(u.plan)}`}>
                                        {getPlanIcon(u.plan)}
                                        {u.plan?.charAt(0).toUpperCase() + u.plan?.slice(1) || 'Free'}
                                    </span>
                                </div>

                                {/* Status and Subscription Info */}
                                <div className="grid grid-cols-2 gap-3 mb-3 pt-2 border-t border-white/10">
                                    <div>
                                        <p className="text-white/40 text-xs">Status</p>
                                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border mt-1 ${u.subscription?.status === 'active'
                                            ? 'bg-green-500/20 text-green-400 border-green-500/30'
                                            : 'bg-red-500/20 text-red-400 border-red-500/30'
                                            }`}>
                                            {u.subscription?.status === 'active' ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                                            {u.subscription?.status || 'trial'}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="text-white/40 text-xs">Subscription End</p>
                                        <div className="flex items-center gap-1 mt-1">
                                            <Calendar className="w-3 h-3 text-white/30" />
                                            <p className="text-white/70 text-xs">
                                                {u.subscription?.endDate
                                                    ? new Date(u.subscription.endDate).toLocaleDateString()
                                                    : 'N/A'}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions - Change Plan Dropdown */}
                                <div className="pt-2 border-t border-white/10">
                                    <div
                                        ref={el => dropdownRefs.current[u._id] = el}
                                        className="relative"
                                    >
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleDropdownClick(u._id, e.currentTarget)
                                            }}
                                            className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-white/5 border border-white/15 rounded-lg 
                                                       text-white text-sm font-medium hover:bg-white/10 transition-all duration-200"
                                        >
                                            <span className="text-white/60 text-xs">Change Plan:</span>
                                            <span className="flex items-center gap-2">
                                                <span className="capitalize">{u.plan}</span>
                                                <ChevronDown className={`w-3.5 h-3.5 text-white/50 transition-transform duration-200 
                                                    ${openDropdown === u._id ? 'rotate-180' : ''}`} />
                                            </span>
                                        </button>

                                        {openDropdown === u._id && (
                                            <div
                                                className={`absolute z-50 left-0 right-0 bg-[#1a1a2e] border border-white/15 
                                                           rounded-lg overflow-hidden shadow-xl backdrop-blur-sm
                                                           ${dropdownPosition.showAbove ? 'bottom-full mb-1' : 'top-full mt-1'}`}
                                            >
                                                {planOptions.map((option) => (
                                                    <button
                                                        key={option.value}
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            if (option.value !== u.plan) {
                                                                updateUserPlan(u._id, option.value)
                                                            } else {
                                                                setOpenDropdown(null)
                                                            }
                                                        }}
                                                        className={`w-full px-3 py-2 text-left text-sm transition-all duration-150
                                                                   flex items-center gap-2
                                                                   ${option.value === u.plan
                                                                ? 'bg-blue-500/20 text-blue-400 cursor-default'
                                                                : 'text-white/70 hover:bg-white/10 hover:text-white'
                                                            }`}
                                                    >
                                                        <span className={option.color}>{option.icon}</span>
                                                        <span className="flex-1">{option.label}</span>
                                                        {option.value === u.plan && (
                                                            <Check className="w-3 h-3 text-blue-400" />
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* DESKTOP: Table View (hidden on mobile) */}
                {!isMobile && (
                    <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-white/5 border-b border-white/10">
                                    <tr>
                                        <th className="text-left p-4 text-white/60 text-sm font-medium">User</th>
                                        <th className="text-left p-4 text-white/60 text-sm font-medium">Email</th>
                                        <th className="text-left p-4 text-white/60 text-sm font-medium">Plan</th>
                                        <th className="text-left p-4 text-white/60 text-sm font-medium">Status</th>
                                        <th className="text-left p-4 text-white/60 text-sm font-medium">Subscription End</th>
                                        <th className="text-left p-4 text-white/60 text-sm font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((u) => (
                                        <tr key={u._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                            <td className="p-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                                        <span className="text-white text-sm font-medium">
                                                            {u.name?.charAt(0).toUpperCase() || 'U'}
                                                        </span>
                                                    </div>
                                                    <span className="text-white">{u.name}</span>
                                                </div>
                                            </td>
                                            <td className="p-4 text-white/70 text-sm">{u.email}</td>
                                            <td className="p-4">
                                                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getPlanColor(u.plan)}`}>
                                                    {getPlanIcon(u.plan)}
                                                    {u.plan?.charAt(0).toUpperCase() + u.plan?.slice(1) || 'Free'}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${u.subscription?.status === 'active'
                                                    ? 'bg-green-500/20 text-green-400 border-green-500/30'
                                                    : 'bg-red-500/20 text-red-400 border-red-500/30'
                                                    }`}>
                                                    {u.subscription?.status === 'active' ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                                                    {u.subscription?.status || 'trial'}
                                                </span>
                                            </td>
                                            <td className="p-4 text-white/50 text-sm">
                                                {u.subscription?.endDate
                                                    ? new Date(u.subscription.endDate).toLocaleDateString()
                                                    : 'N/A'}
                                            </td>
                                            <td className="p-4">
                                                <div
                                                    ref={el => dropdownRefs.current[u._id] = el}
                                                    className="relative inline-block"
                                                >
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            handleDropdownClick(u._id, e.currentTarget)
                                                        }}
                                                        className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/15 rounded-lg 
                                                                   text-white text-sm font-medium hover:bg-white/10 transition-all duration-200"
                                                    >
                                                        <span className="capitalize">{u.plan}</span>
                                                        <ChevronDown className={`w-3.5 h-3.5 text-white/50 transition-transform duration-200 
                                                            ${openDropdown === u._id ? 'rotate-180' : ''}`} />
                                                    </button>

                                                    {openDropdown === u._id && (
                                                        <div
                                                            className={`absolute z-50 w-32 bg-[#1a1a2e] border border-white/15 
                                                                       rounded-lg overflow-hidden shadow-xl backdrop-blur-sm
                                                                       ${dropdownPosition.showAbove ? 'bottom-full mb-1' : 'top-full mt-1'}`}
                                                            style={{ left: '0' }}
                                                        >
                                                            {planOptions.map((option) => (
                                                                <button
                                                                    key={option.value}
                                                                    onClick={(e) => {
                                                                        e.stopPropagation()
                                                                        if (option.value !== u.plan) {
                                                                            updateUserPlan(u._id, option.value)
                                                                        } else {
                                                                            setOpenDropdown(null)
                                                                        }
                                                                    }}
                                                                    className={`w-full px-3 py-2 text-left text-sm transition-all duration-150
                                                                               flex items-center gap-2
                                                                               ${option.value === u.plan
                                                                            ? 'bg-blue-500/20 text-blue-400 cursor-default'
                                                                            : 'text-white/70 hover:bg-white/10 hover:text-white'
                                                                        }`}
                                                                >
                                                                    <span className={option.color}>{option.icon}</span>
                                                                    <span className="flex-1">{option.label}</span>
                                                                    {option.value === u.plan && (
                                                                        <Check className="w-3 h-3 text-blue-400" />
                                                                    )}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    )
}

export default AdminPanel