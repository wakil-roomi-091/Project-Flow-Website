import PageLayout from '../components/common/PageLayout'
import { Cookie, Settings, BarChart, Shield } from 'lucide-react'

const Cookies = () => {
    const cookies = [
        { icon: Settings, name: 'Essential Cookies', description: 'Required for authentication and basic functionality' },
        { icon: BarChart, name: 'Analytics Cookies', description: 'Help us understand how users interact with our platform' },
        { icon: Shield, name: 'Preference Cookies', description: 'Remember your settings and preferences' },
    ]

    return (
        <PageLayout title="Cookie Policy" description="How we use cookies">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6 mb-6">
                    <div className="flex items-center gap-3 mb-4">
                        <Cookie className="w-8 h-8 text-purple-400" />
                        <h2 className="text-xl font-semibold text-white">What Are Cookies?</h2>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">
                        Cookies are small text files stored on your device that help us provide 
                        and improve our services. They help with authentication, remember preferences, 
                        and give us insights about platform usage.
                    </p>
                </div>

                <div className="space-y-4">
                    {cookies.map((cookie, index) => (
                        <div key={index} className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <cookie.icon className="w-5 h-5 text-blue-400" />
                                <h3 className="text-white font-semibold">{cookie.name}</h3>
                            </div>
                            <p className="text-white/40 text-sm">{cookie.description}</p>
                        </div>
                    ))}
                </div>

                <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6 mt-6">
                    <h2 className="text-xl font-semibold text-white mb-3">Managing Cookies</h2>
                    <p className="text-white/50 text-sm leading-relaxed">
                        You can control cookies through your browser settings. However, disabling 
                        essential cookies may affect platform functionality.
                    </p>
                </div>
            </div>
        </PageLayout>
    )
}

export default Cookies