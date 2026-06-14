import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { showError, showSuccess, showLoading, dismissToast } from '../utils/toastConfig'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import ProfileHeader from '../components/profile/ProfileHeader'
import ProfileInfoCard from '../components/profile/ProfileInfoCard'
import PasswordCard from '../components/profile/PasswordCard'
import ProfileStatsCard from '../components/profile/ProfileStatsCard'
import api from '../utils/api'

const Profile = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null)
    const [stats, setStats] = useState(null)
    const [editing, setEditing] = useState(false)

    const handleUpdateProfile = async (formData) => {
        const loadingToast = showLoading('Updating profile...')

        try {
            const response = await api.put('/auth/profile', formData)
            if (response.data.success) {
                setUser(response.data.user)
                // Update localStorage
                const storedUser = JSON.parse(localStorage.getItem('user') || '{}')
                storedUser.name = response.data.user.name
                storedUser.email = response.data.user.email
                localStorage.setItem('user', JSON.stringify(storedUser))
                showSuccess('Profile updated successfully!')
                setEditing(false)
            }
            dismissToast(loadingToast)
        } catch (error) {
            dismissToast(loadingToast)
            showError(error.response?.data?.message || 'Failed to update profile')
        }
    }

    const handleChangePassword = async (passwordData) => {
        const loadingToast = showLoading('Changing password...')

        try {
            const response = await api.put('/auth/change-password', passwordData)
            if (response.data.success) {
                showSuccess('Password changed successfully!')
                return true
            }
            dismissToast(loadingToast)
        } catch (error) {
            dismissToast(loadingToast)
            showError(error.response?.data?.message || 'Failed to change password')
            return false
        }
        return false
    }

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/login')
            return
        }

        let isMounted = true

        const loadProfile = async () => {
            const loadingToast = showLoading('Loading profile...')

            try {
                const response = await api.get('/auth/profile')
                if (response.data.success && isMounted) {
                    setUser(response.data.user)
                    setStats(response.data.stats)
                }
                dismissToast(loadingToast)
            } catch (error) {
                dismissToast(loadingToast)
                if (isMounted) {
                    showError(error.response?.data?.message || 'Failed to load profile')
                }
            } finally {
                if (isMounted) {
                    setLoading(false)
                }
            }
        }

        loadProfile()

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
                        <p className="text-white/60">Loading profile...</p>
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
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-cyan-600/5 rounded-full blur-3xl" />
            </div>

            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
                {/* Page Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-10"
                >
                    <h1 className="text-2xl md:text-3xl font-bold text-white">My Profile</h1>
                    <p className="text-white/50 text-sm mt-1">Manage your account settings and preferences</p>
                </motion.div>

                {/* Profile Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Profile Header & Stats */}
                    <div className="space-y-6">
                        <ProfileHeader user={user} delay={0.1} />
                        <ProfileStatsCard stats={stats} delay={0.15} />
                    </div>

                    {/* Right Column - Edit Profile & Change Password */}
                    <div className="lg:col-span-2 space-y-6">
                        <ProfileInfoCard
                            user={user}
                            editing={editing}
                            onEdit={() => setEditing(true)}
                            onCancel={() => setEditing(false)}
                            onUpdate={handleUpdateProfile}
                            delay={0.2}
                        />
                        <PasswordCard
                            onChangePassword={handleChangePassword}
                            delay={0.25}
                        />
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}

export default Profile