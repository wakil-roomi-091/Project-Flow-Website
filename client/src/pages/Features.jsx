import PageLayout from '../components/common/PageLayout'
import { motion } from 'framer-motion'
import {
    Layout, Clock, Users, BarChart3, Shield, Zap,
    Cloud, Bell, GitBranch, MessageSquare, FileText, Settings
} from 'lucide-react'

const Features = () => {
    const features = [
        { icon: Layout, name: 'Project Dashboard', description: 'Centralized view of all your projects with real-time updates' },
        { icon: Clock, name: 'Time Tracking', description: 'Track time spent on tasks and generate reports' },
        { icon: Users, name: 'Team Collaboration', description: 'Invite team members and assign tasks easily' },
        { icon: BarChart3, name: 'Analytics', description: 'Detailed insights into project performance and metrics' },
        { icon: Shield, name: 'Security', description: 'Enterprise-grade security with encrypted data' },
        { icon: Zap, name: 'Fast Performance', description: 'Lightning-fast interface with real-time updates' },
        { icon: Cloud, name: 'Cloud Storage', description: 'Secure cloud storage for all your project files' },
        { icon: Bell, name: 'Smart Notifications', description: 'Never miss important updates with smart alerts' },
        { icon: GitBranch, name: 'Task Management', description: 'Organize tasks with priorities and deadlines' },
        { icon: MessageSquare, name: 'Comments & Feedback', description: 'Collaborate with team members through comments' },
        { icon: FileText, name: 'Documentation', description: 'Comprehensive documentation for every project' },
        { icon: Settings, name: 'Customization', description: 'Customize workflows to match your team needs' }
    ]

    return (
        <PageLayout
            title="Powerful Features"
            description="Everything you need to manage your projects efficiently"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6 hover:border-white/20 transition-all duration-300"
                    >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                            <feature.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">{feature.name}</h3>
                        <p className="text-white/40 text-sm">{feature.description}</p>
                    </motion.div>
                ))}
            </div>
        </PageLayout>
    )
}

export default Features