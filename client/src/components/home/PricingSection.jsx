import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Check, ArrowRight, Zap, Crown, Rocket, Gift } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const PricingSection = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })
    const [isAnnual, setIsAnnual] = useState(true)
    const { isAuthenticated } = useAuth()
    const navigate = useNavigate()

    const pricingPlans = [
        {
            name: 'Free',
            icon: Gift,
            price: { monthly: 0, annual: 0 },
            description: 'Perfect for getting started',
            features: [
                'Up to 3 active projects',
                'Basic analytics',
                '100MB storage',
                'Community support',
                'API access (limited)',
                'Single user'
            ],
            gradient: 'from-gray-500 to-gray-600',
            isFree: true
        },
        {
            name: 'Starter',
            icon: Zap,
            price: { monthly: 9, annual: 7 },
            description: 'Perfect for freelancers and small projects',
            features: [
                'Up to 10 active projects',
                'Basic analytics',
                '5GB storage',
                'Email support',
                'API access',
                'Single user'
            ],
            gradient: 'from-gray-500 to-gray-600',
            isFree: false
        },
        {
            name: 'Professional',
            icon: Crown,
            price: { monthly: 29, annual: 23 },
            description: 'Best for growing teams and agencies',
            features: [
                'Unlimited projects',
                'Advanced analytics',
                '50GB storage',
                'Priority support',
                'Team collaboration (up to 10)',
                'Custom branding',
                'Export reports'
            ],
            gradient: 'from-blue-500 to-purple-600',
            popular: true,
            isFree: false
        },
        {
            name: 'Enterprise',
            icon: Rocket,
            price: { monthly: 99, annual: 79 },
            description: 'For large organizations with custom needs',
            features: [
                'Unlimited everything',
                'Custom analytics',
                'Unlimited storage',
                '24/7 dedicated support',
                'Unlimited team members',
                'SLA guarantee',
                'SSO & advanced security',
                'Custom integrations'
            ],
            gradient: 'from-purple-600 to-pink-600',
            isFree: false
        }
    ]

    const handleGetStarted = (plan) => {
        const planName = plan.name.toLowerCase()
        const billing = isAnnual ? 'yearly' : 'monthly'

        if (isAuthenticated) {
            navigate(`/checkout?plan=${planName}&billing=${billing}`)
        } else {
            localStorage.setItem('checkoutIntent', JSON.stringify({
                plan: planName,
                billing: billing
            }))
            navigate('/login')
        }
    }

    const currentPrice = (price) => isAnnual ? price.annual : price.monthly
    const priceSuffix = isAnnual ? '/month' : '/month'

    return (
        <section ref={ref} className="py-24 px-4 relative">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-10"
                >
                    <span className="text-sm text-blue-400 font-semibold uppercase tracking-wider">Pricing</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3">Simple, transparent pricing</h2>
                    <p className="text-white/50 text-base max-w-2xl mx-auto">
                        Choose the plan that works best for you. Start free, upgrade as you grow.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.1, duration: 0.4 }}
                    className="flex justify-center mb-10"
                >
                    <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-1">
                        <button
                            onClick={() => setIsAnnual(false)}
                            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${!isAnnual
                                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                                : 'text-white/60 hover:text-white'
                                }`}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setIsAnnual(true)}
                            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 ${isAnnual
                                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                                : 'text-white/60 hover:text-white'
                                }`}
                        >
                            Annual
                            <span className="text-xs bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded">Save up to 20%</span>
                        </button>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {pricingPlans.map((plan, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2 + idx * 0.1, duration: 0.5 }}
                            whileHover={{ y: -8 }}
                            className={`relative rounded-2xl transition-all duration-300 flex flex-col h-full ${plan.popular
                                    ? 'bg-gradient-to-b from-white/10 to-white/5 border border-white/20 shadow-2xl shadow-purple-500/10'
                                    : 'bg-white/5 border border-white/10 hover:border-white/20'
                                } ${plan.isFree ? 'border-green-500/30' : ''}`}
                        >
                            {plan.isFree && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                    <span className="px-4 py-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full text-xs font-semibold text-white">
                                        Forever Free
                                    </span>
                                </div>
                            )}
                            {plan.popular && !plan.isFree && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                    <span className="px-4 py-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-xs font-semibold text-white">
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center`}>
                                        <plan.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                                </div>

                                <div className="mb-4">
                                    {plan.isFree ? (
                                        <span className="text-4xl font-bold text-white">$0</span>
                                    ) : (
                                        <span className="text-4xl font-bold text-white">${currentPrice(plan.price)}</span>
                                    )}
                                    {!plan.isFree && <span className="text-white/40 text-sm ml-1">{priceSuffix}</span>}
                                    {isAnnual && !plan.isFree && (
                                        <p className="text-xs text-green-400 mt-1">
                                            Billed annually (${plan.price.annual * 12}/year)
                                        </p>
                                    )}
                                    {plan.isFree && (
                                        <p className="text-xs text-green-400 mt-1">No credit card required</p>
                                    )}
                                </div>

                                <p className="text-white/50 text-sm mb-6">{plan.description}</p>

                                <div className="space-y-3 flex-grow mb-8">
                                    {plan.features.map((feature, i) => (
                                        <div key={i} className="flex items-start gap-2">
                                            <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span className="text-white/70 text-sm">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Get Started button for ALL paid plans (Starter, Professional, Enterprise) */}
                                {!plan.isFree && (
                                    <button
                                        onClick={() => handleGetStarted(plan)}
                                        className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 mt-auto ${plan.popular
                                                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:scale-105 shadow-lg shadow-purple-500/20'
                                                : 'bg-white/10 border border-white/20 text-white hover:bg-white/20'
                                            }`}
                                    >
                                        Get Started
                                        <ArrowRight className="inline-block w-4 h-4 ml-2" />
                                    </button>
                                )}

                                {/* Show "Current Plan" for free plan when logged in */}
                                {plan.isFree && isAuthenticated && (
                                    <div className="mt-auto pt-4">
                                        <div className="w-full py-3 rounded-xl text-center font-semibold text-sm bg-green-500/20 border border-green-500/30 text-green-400">
                                            ✓ Your Current Plan
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="text-center mt-10 pt-6 border-t border-white/10"
                >
                    <p className="text-white/40 text-sm">
                        All paid plans include a 14-day free trial. No credit card required.
                        <br />
                        Need a custom plan? <a href="/contact" className="text-blue-400 hover:text-blue-300">Contact our sales team</a>
                    </p>
                </motion.div>
            </div>
        </section>
    )
}

export default PricingSection