import { useState } from 'react'
import PageLayout from '../components/common/PageLayout'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { showSuccess, showLoading, dismissToast } from '../utils/toastConfig'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })

    const handleSubmit = async (e) => {
        e.preventDefault()
        const loadingToast = showLoading('Sending message...')

        setTimeout(() => {
            dismissToast(loadingToast)
            showSuccess('Message sent successfully! We\'ll get back to you soon.')
            setFormData({ name: '', email: '', subject: '', message: '' })
        }, 1500)
    }

    const contactInfo = [
        { icon: Mail, label: 'Email', value: 'hello@projectflow.com', href: 'mailto:hello@projectflow.com' },
        { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
        { icon: MapPin, label: 'Office', value: 'San Francisco, CA', href: '#' },
    ]

    return (
        <PageLayout title="Contact Us" description="Get in touch with our team">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Contact Info */}
                <div className="space-y-4">
                    {contactInfo.map((info, index) => (
                        <motion.a
                            key={index}
                            href={info.href}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 hover:border-white/20 transition-all"
                        >
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                                <info.icon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <p className="text-white/40 text-xs">{info.label}</p>
                                <p className="text-white text-sm">{info.value}</p>
                            </div>
                        </motion.a>
                    ))}
                </div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="lg:col-span-2"
                >
                    <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-white/60 text-sm mb-2">Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50"
                                    placeholder="Your name"
                                />
                            </div>
                            <div>
                                <label className="block text-white/60 text-sm mb-2">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50"
                                    placeholder="your@email.com"
                                />
                            </div>
                        </div>
                        <div className="mb-4">
                            <label className="block text-white/60 text-sm mb-2">Subject</label>
                            <input
                                type="text"
                                required
                                value={formData.subject}
                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50"
                                placeholder="How can we help?"
                            />
                        </div>
                        <div className="mb-6">
                            <label className="block text-white/60 text-sm mb-2">Message</label>
                            <textarea
                                required
                                rows={5}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 resize-none"
                                placeholder="Tell us more..."
                            />
                        </div>
                        <button
                            type="submit"
                            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:opacity-90 transition-all"
                        >
                            <Send className="w-4 h-4" />
                            Send Message
                        </button>
                    </form>
                </motion.div>
            </div>
        </PageLayout>
    )
}

export default Contact