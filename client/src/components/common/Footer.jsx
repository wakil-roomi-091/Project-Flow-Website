import { Link } from 'react-router-dom'
import { FaGithub, FaInstagram, FaLinkedin, FaEnvelope } from 'react-icons/fa'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const footerLinks = {
        Product: [
            { name: 'Features', href: '/features' },
            { name: 'Pricing', href: '/pricing' },
            { name: 'Dashboard', href: '/dashboard' },
            { name: 'Projects', href: '/projects' },
        ],
        Company: [
            { name: 'About', href: '/about' },
            { name: 'Blog', href: '/blog' },
            { name: 'Careers', href: '/careers' },
            { name: 'Contact', href: '/contact' },
        ],
        Resources: [
            { name: 'Documentation', href: '/docs' },
            { name: 'API Reference', href: '/api' },
            { name: 'Support', href: '/support' },
            { name: 'Status', href: '/status' },
        ],
        Legal: [
            { name: 'Privacy Policy', href: '/privacy' },
            { name: 'Terms of Service', href: '/terms' },
            { name: 'Security', href: '/security' },
            { name: 'GDPR', href: '/gdpr' },
        ],
    }

    const socialLinks = [
        { icon: FaGithub, href: 'https://github.com/wakil-roomi-091', label: 'GitHub', target: '_blank', rel: 'noopener noreferrer' },
        { icon: FaInstagram, href: 'https://www.instagram.com/wakilroomi/', label: 'Instagram', target: '_blank', rel: 'noopener noreferrer' },
        { icon: FaLinkedin, href: 'https://www.linkedin.com/in/wakil-roomi-5b576b39b/', label: 'LinkedIn', target: '_blank', rel: 'noopener noreferrer' },
        { icon: FaEnvelope, href: 'mailto:wakila971@gmail.com', label: 'Email' },
    ]

    return (
        <footer className="relative border-t border-white/10 bg-gradient-to-b from-transparent to-[#0a0a1a]/50">
            {/* Subtle top glow */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Main Footer Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-16">
                    {/* Brand Column - More space from links */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <div className="w-9 h-9 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
                                <span className="text-white font-bold text-base">P</span>
                            </div>
                            <span className="font-bold text-xl bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                                ProjectFlow
                            </span>
                        </Link>
                        <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
                            The modern project management platform for teams who ship fast.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.href}
                                    aria-label={social.label}
                                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                                >
                                    <social.icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns - Reduced gap between links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h3 className="text-white font-semibold text-sm mb-5 tracking-wide">
                                {category}
                            </h3>
                            <ul className="space-y-2.5">
                                {links.map((link, idx) => (
                                    <li key={idx}>
                                        <Link
                                            to={link.href}
                                            className="text-white/40 hover:text-white text-sm transition-colors duration-200"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar - Centered */}
                <div className="pt-8 border-t border-white/10 text-center">
                    <div className="flex flex-wrap justify-center gap-8 mb-4">
                        <Link to="/privacy" className="text-white/40 hover:text-white/60 text-xs transition-colors">
                            Privacy
                        </Link>
                        <Link to="/terms" className="text-white/40 hover:text-white/60 text-xs transition-colors">
                            Terms
                        </Link>
                        <Link to="/cookies" className="text-white/40 hover:text-white/60 text-xs transition-colors">
                            Cookies
                        </Link>
                    </div>

                    <p className="text-white/30 text-xs">
                        © {currentYear} ProjectFlow. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer