import { motion } from 'framer-motion'
import { User, Calendar, Mail } from 'lucide-react'

const ProfileHeader = ({ user, delay }) => {
    if (!user) return null

    // Get initials for avatar
    const getInitials = (name) => {
        return name
            ?.split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2) || 'U'
    }

    // Format date joined
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delay || 0 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6"
        >
            {/* Avatar Section */}
            <div className="flex flex-col items-center text-center">
                <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 shadow-lg shadow-purple-500/20">
                    <span className="text-3xl font-bold text-white">
                        {getInitials(user.name)}
                    </span>
                </div>

                <h2 className="text-xl font-semibold text-white mb-1">
                    {user.name}
                </h2>
                <p className="text-white/40 text-sm mb-4">@{user.email?.split('@')[0]}</p>

                {/* User Info Details */}
                <div className="w-full space-y-3 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-3 text-white/60 text-sm">
                        <Mail className="w-4 h-4 text-purple-400" />
                        <span>{user.email}</span>
                    </div>
                    <div className="flex items-center gap-3 text-white/60 text-sm">
                        <Calendar className="w-4 h-4 text-purple-400" />
                        <span>Joined {formatDate(user.createdAt)}</span>
                    </div>
                    <div className="flex items-center gap-3 text-white/60 text-sm">
                        <User className="w-4 h-4 text-purple-400" />
                        <span>Account Type: Free</span>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default ProfileHeader