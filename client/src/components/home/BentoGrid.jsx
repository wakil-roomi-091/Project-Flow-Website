import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BarChart3, Wallet, Brain, Calendar, Users, Settings } from 'lucide-react'
import BentoCard from './BentoCard'

const BentoGrid = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    const items = [
        {
            icon: BarChart3,
            title: 'Analytics',
            description: 'Track project performance with real-time metrics and insights',
            gradient: 'from-blue-500 to-cyan-500'
        },
        {
            icon: Wallet,
            title: 'Financial Tracking',
            description: 'Manage budgets, track payments, and monitor revenue',
            gradient: 'from-green-500 to-emerald-500'
        },
        {
            icon: Brain,
            title: 'AI Insights',
            description: 'Smart predictions to help you make better decisions',
            gradient: 'from-purple-500 to-pink-500'
        },
        {
            icon: Calendar,
            title: 'Deadline Manager',
            description: 'Never miss important dates with smart reminders',
            gradient: 'from-orange-500 to-red-500'
        },
        {
            icon: Users,
            title: 'Team Collaboration',
            description: 'Invite team members and work together seamlessly',
            gradient: 'from-teal-500 to-green-500'
        },
        {
            icon: Settings,
            title: 'Custom Workflows',
            description: 'Tailor the platform to fit your team\'s needs',
            gradient: 'from-slate-500 to-gray-500'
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
                    <span className="text-sm text-blue-400 font-semibold uppercase tracking-wider">Features</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3 bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
                        Everything in one place
                    </h2>
                    <p className="text-white/50 text-base max-w-2xl mx-auto">
                        A powerful suite of tools to manage every aspect of your projects
                    </p>
                </motion.div>

                {/* Clean 3x2 Grid Layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((item, idx) => (
                        <BentoCard
                            key={idx}
                            {...item}
                            isInView={isInView}
                            delay={idx * 0.05}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default BentoGrid