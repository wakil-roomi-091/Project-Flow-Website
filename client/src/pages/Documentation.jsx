import PageLayout from '../components/common/PageLayout'
import { motion } from 'framer-motion'
import { Book, Code, Settings, Users, Zap, Shield } from 'lucide-react'

const Documentation = () => {
    const docs = [
        { icon: Book, name: 'Getting Started', description: 'Learn the basics of ProjectFlow', pages: ['Introduction', 'Quick Start', 'Key Concepts'] },
        { icon: Settings, name: 'Project Setup', description: 'Create and configure your projects', pages: ['Creating Projects', 'Adding Team Members', 'Setting Deadlines'] },
        { icon: Users, name: 'Team Collaboration', description: 'Work together effectively', pages: ['Assigning Tasks', 'Comments & Feedback', 'Notifications'] },
        { icon: Code, name: 'API Reference', description: 'Integrate with our API', pages: ['Authentication', 'Endpoints', 'Webhooks'] },
        { icon: Zap, name: 'Best Practices', description: 'Tips for maximizing productivity', pages: ['Workflow Optimization', 'Time Management', 'Reporting'] },
        { icon: Shield, name: 'Security', description: 'Keep your data safe', pages: ['Data Encryption', 'Backup & Recovery', 'Compliance'] },
    ]

    return (
        <PageLayout title="Documentation" description="Everything you need to know about ProjectFlow">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {docs.map((doc, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                    >
                        <div className="p-6">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                                <doc.icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-lg font-semibold text-white mb-2">{doc.name}</h3>
                            <p className="text-white/40 text-sm mb-4">{doc.description}</p>
                            <ul className="space-y-2">
                                {doc.pages.map((page, idx) => (
                                    <li key={idx} className="text-white/50 text-xs hover:text-white transition-colors">
                                        • {page}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </div>
        </PageLayout>
    )
}

export default Documentation