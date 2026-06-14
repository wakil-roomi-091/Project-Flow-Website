import PageLayout from '../components/common/PageLayout'
import { Shield, Lock, Key, Server, Eye, FileCheck } from 'lucide-react'

const Security = () => {
    const features = [
        { icon: Lock, title: 'Encryption at Rest', description: 'All data is encrypted using AES-256' },
        { icon: Key, title: 'Encryption in Transit', description: 'TLS 1.3 for all data transmission' },
        { icon: Shield, title: 'Authentication', description: 'JWT tokens with secure password hashing' },
        { icon: Server, title: 'Data Isolation', description: 'User data is strictly isolated' },
        { icon: Eye, title: 'Audit Logs', description: 'Track all important actions' },
        { icon: FileCheck, title: 'Backup & Recovery', description: 'Automated daily backups' },
    ]

    return (
        <PageLayout title="Security" description="Your data security is our priority">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {features.map((feature, index) => (
                    <div key={index} className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6 text-center">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-3">
                            <feature.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                        <p className="text-white/40 text-sm">{feature.description}</p>
                    </div>
                ))}
            </div>

            <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                <h2 className="text-xl font-semibold text-white mb-3">Security Compliance</h2>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                    ProjectFlow follows industry best practices for security and data protection.
                    We regularly conduct security audits and vulnerability assessments to ensure
                    your data remains safe.
                </p>
                <div className="flex flex-wrap gap-3 pt-3">
                    <span className="px-3 py-1 bg-white/10 rounded-full text-white/60 text-xs">GDPR Ready</span>
                    <span className="px-3 py-1 bg-white/10 rounded-full text-white/60 text-xs">SOC 2 Type II</span>
                    <span className="px-3 py-1 bg-white/10 rounded-full text-white/60 text-xs">ISO 27001</span>
                </div>
            </div>
        </PageLayout>
    )
}

export default Security