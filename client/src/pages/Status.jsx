import { useState } from 'react'
import PageLayout from '../components/common/PageLayout'
import { motion } from 'framer-motion'
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react'

const Status = () => {
    const [services] = useState([
        { name: 'API', status: 'operational', uptime: '99.99%' },
        { name: 'Database', status: 'operational', uptime: '99.99%' },
        { name: 'Authentication', status: 'operational', uptime: '99.95%' },
        { name: 'File Storage', status: 'operational', uptime: '99.97%' },
        { name: 'Email Service', status: 'operational', uptime: '99.90%' },
        { name: 'WebSocket', status: 'operational', uptime: '99.98%' },
    ])

    const getStatusIcon = (status) => {
        if (status === 'operational') return <CheckCircle className="w-5 h-5 text-green-400" />
        if (status === 'degraded') return <AlertCircle className="w-5 h-5 text-yellow-400" />
        return <XCircle className="w-5 h-5 text-red-400" />
    }

    return (
        <PageLayout title="System Status" description="Real-time status of ProjectFlow services">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-green-400 text-sm">All Systems Operational</span>
                    </div>
                </div>

                <div className="space-y-3">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-center justify-between p-4 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10"
                        >
                            <div className="flex items-center gap-3">
                                {getStatusIcon(service.status)}
                                <span className="text-white font-medium">{service.name}</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-white/40 text-sm">{service.uptime} uptime</span>
                                <span className="text-green-400 text-xs">✓ Operational</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-8 p-4 text-center text-white/30 text-xs">
                    Last updated: {new Date().toLocaleString()}
                </div>
            </div>
        </PageLayout>
    )
}

export default Status