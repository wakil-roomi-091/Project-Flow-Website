import PageLayout from '../components/common/PageLayout'
import { motion } from 'framer-motion'
import { Key } from 'lucide-react'

const ApiReference = () => {
    const endpoints = [
        { method: 'GET', path: '/api/projects', description: 'Get all projects' },
        { method: 'GET', path: '/api/projects/:id', description: 'Get a specific project' },
        { method: 'POST', path: '/api/projects', description: 'Create a new project' },
        { method: 'PUT', path: '/api/projects/:id', description: 'Update a project' },
        { method: 'DELETE', path: '/api/projects/:id', description: 'Delete a project' },
        { method: 'GET', path: '/api/projects/stats', description: 'Get dashboard statistics' },
        { method: 'POST', path: '/api/auth/register', description: 'Register a new user' },
        { method: 'POST', path: '/api/auth/login', description: 'Login user' },
    ]

    return (
        <PageLayout title="API Reference" description="Build integrations with ProjectFlow API">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6 sticky top-28">
                        <Key className="w-6 h-6 text-purple-400 mb-3" />
                        <h3 className="text-white font-semibold mb-2">Authentication</h3>
                        <p className="text-white/40 text-sm mb-4">All API requests require a valid JWT token</p>
                        <code className="block bg-black/50 rounded-lg p-3 text-white/70 text-xs font-mono">
                            Authorization: Bearer YOUR_JWT_TOKEN
                        </code>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <div className="space-y-3">
                        {endpoints.map((endpoint, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10"
                            >
                                <span className={`px-2 py-1 rounded text-xs font-mono ${endpoint.method === 'GET' ? 'bg-green-500/20 text-green-400' :
                                        endpoint.method === 'POST' ? 'bg-blue-500/20 text-blue-400' :
                                            endpoint.method === 'PUT' ? 'bg-yellow-500/20 text-yellow-400' :
                                                'bg-red-500/20 text-red-400'
                                    }`}>
                                    {endpoint.method}
                                </span>
                                <code className="text-white/70 text-sm font-mono">{endpoint.path}</code>
                                <span className="text-white/40 text-sm">{endpoint.description}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </PageLayout>
    )
}

export default ApiReference