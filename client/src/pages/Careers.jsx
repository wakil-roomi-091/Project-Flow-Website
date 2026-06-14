import PageLayout from '../components/common/PageLayout'
import { motion } from 'framer-motion'
import { Briefcase, MapPin, Clock, Heart } from 'lucide-react'

const Careers = () => {
    const positions = [
        {
            title: 'Senior Frontend Developer',
            department: 'Engineering',
            location: 'Remote',
            type: 'Full-time',
            experience: '5+ years'
        },
        {
            title: 'Product Manager',
            department: 'Product',
            location: 'San Francisco, CA',
            type: 'Full-time',
            experience: '3+ years'
        },
        {
            title: 'UX/UI Designer',
            department: 'Design',
            location: 'Remote',
            type: 'Full-time',
            experience: '3+ years'
        },
        {
            title: 'Customer Success Manager',
            department: 'Support',
            location: 'Remote',
            type: 'Full-time',
            experience: '2+ years'
        }
    ]

    const benefits = [
        { icon: Heart, title: 'Health & Wellness', description: 'Comprehensive health, dental, and vision coverage' },
        { icon: Clock, title: 'Flexible Hours', description: 'Work when you\'re most productive' },
        { icon: MapPin, title: 'Remote First', description: 'Work from anywhere in the world' },
        { icon: Briefcase, title: '401(k) Matching', description: 'Plan for your future with company match' },
    ]

    return (
        <PageLayout title="Join Our Team" description="Help us build the future of project management">
            {/* Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {benefits.map((benefit, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="text-center p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10"
                    >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-3">
                            <benefit.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-white font-semibold mb-1">{benefit.title}</h3>
                        <p className="text-white/40 text-xs">{benefit.description}</p>
                    </motion.div>
                ))}
            </div>

            {/* Open Positions */}
            <h2 className="text-2xl font-bold text-white mb-6">Open Positions</h2>
            <div className="space-y-4">
                {positions.map((position, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-white/20 transition-all"
                    >
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-1">{position.title}</h3>
                            <div className="flex flex-wrap gap-3 text-xs text-white/40">
                                <span>{position.department}</span>
                                <span>•</span>
                                <span>{position.location}</span>
                                <span>•</span>
                                <span>{position.type}</span>
                                <span>•</span>
                                <span>{position.experience}</span>
                            </div>
                        </div>
                        <button className="mt-4 md:mt-0 px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-white text-sm transition-all">
                            Apply Now
                        </button>
                    </motion.div>
                ))}
            </div>
        </PageLayout>
    )
}

export default Careers