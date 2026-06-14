import PageLayout from '../components/common/PageLayout'
import { motion } from 'framer-motion'
import { Target, Heart, Globe } from 'lucide-react'

const About = () => {
    const values = [
        { icon: Target, name: 'Mission', description: 'To empower teams to deliver exceptional results through intuitive project management tools.' },
        { icon: Heart, name: 'Values', description: 'We believe in transparency, collaboration, and continuous improvement.' },
        { icon: Globe, name: 'Vision', description: 'A world where every team can achieve their full potential without management overhead.' },
    ]

    const stats = [
        { value: '10K+', label: 'Active Users' },
        { value: '50K+', label: 'Projects Managed' },
        { value: '99.9%', label: 'Uptime' },
        { value: '24/7', label: 'Support' },
    ]

    return (
        <PageLayout title="About ProjectFlow" description="We're on a mission to transform how teams work together">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="text-center p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10"
                    >
                        <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
                        <p className="text-white/40 text-sm mt-1">{stat.label}</p>
                    </motion.div>
                ))}
            </div>

            {/* Values */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                {values.map((value, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10"
                    >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                            <value.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">{value.name}</h3>
                        <p className="text-white/40 text-sm">{value.description}</p>
                    </motion.div>
                ))}
            </div>

            {/* Story */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="p-8 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 text-center"
            >
                <h2 className="text-2xl font-bold text-white mb-4">Our Story</h2>
                <p className="text-white/50 leading-relaxed max-w-3xl mx-auto">
                    Founded in 2024, ProjectFlow was built by developers for developers.
                    We saw the need for a simple, powerful project management tool that
                    doesn't get in the way of getting work done. Today, we're proud to
                    help thousands of teams ship better software, faster.
                </p>
            </motion.div>
        </PageLayout>
    )
}

export default About