import PageLayout from '../components/common/PageLayout'
import { motion } from 'framer-motion'
import { HelpCircle, BookOpen, MessageCircle, GraduationCap, Mail, Settings } from 'lucide-react'

const Support = () => {
    const topics = [
        { icon: BookOpen, name: 'Getting Started', description: 'Learn the basics of ProjectFlow' },
        { icon: Settings, name: 'Account Settings', description: 'Manage your profile and preferences' },
        { icon: HelpCircle, name: 'FAQs', description: 'Common questions answered' },
        { icon: MessageCircle, name: 'Community Forum', description: 'Connect with other users' },
        { icon: GraduationCap, name: 'Video Tutorials', description: 'Step-by-step video guides' },
        { icon: Mail, name: 'Email Support', description: 'Get help from our team' },
    ]

    return (
        <PageLayout title="Support Center" description="How can we help you today?">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {topics.map((topic, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="group p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-white/20 cursor-pointer transition-all"
                    >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                            <topic.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">{topic.name}</h3>
                        <p className="text-white/40 text-sm">{topic.description}</p>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-12 p-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/20 text-center"
            >
                <p className="text-white/70 text-lg mb-3">Still have questions?</p>
                <p className="text-white/40 text-sm mb-4">Our support team is available 24/7</p>
                <button className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:opacity-90 transition-all">
                    Contact Support
                </button>
            </motion.div>
        </PageLayout>
    )
}

export default Support