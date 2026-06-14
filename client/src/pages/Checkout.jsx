import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, ArrowLeft, CreditCard, Calendar, Lock } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { showSuccess, showError, showLoading, dismissToast } from '../utils/toastConfig'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import api from '../utils/api'

const Checkout = () => {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const { isAuthenticated, user } = useAuth()

    const plan = searchParams.get('plan') || 'starter'
    const billing = searchParams.get('billing') || 'monthly'

    const [isProcessing, setIsProcessing] = useState(false)
    const [cardDetails, setCardDetails] = useState({
        cardNumber: '',
        expiry: '',
        cvc: '',
        name: ''
    })

    const plans = {
        starter: { name: 'Starter', monthly: 9, yearly: 7 },
        pro: { name: 'Professional', monthly: 29, yearly: 23 },
        enterprise: { name: 'Enterprise', monthly: 99, yearly: 79 }
    }

    const currentPlan = plans[plan] || plans.starter
    const price = billing === 'yearly' ? currentPlan.yearly : currentPlan.monthly
    const totalPerYear = billing === 'yearly' ? price * 12 : price * 12
    const savings = billing === 'yearly' ? (currentPlan.monthly * 12) - (currentPlan.yearly * 12) : 0

    useEffect(() => {
        if (!isAuthenticated) {
            localStorage.setItem('checkoutIntent', JSON.stringify({ plan, billing }))
            navigate('/login')
        }
    }, [isAuthenticated, navigate, plan, billing])

    const handleCardInput = (field, value) => {
        if (field === 'cardNumber') {
            let cleaned = value.replace(/\s/g, '')
            let formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned
            setCardDetails(prev => ({ ...prev, [field]: formatted.slice(0, 19) }))
        } else if (field === 'expiry') {
            let cleaned = value.replace(/\D/g, '')
            if (cleaned.length >= 2) {
                cleaned = cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4)
            }
            setCardDetails(prev => ({ ...prev, [field]: cleaned.slice(0, 5) }))
        } else {
            setCardDetails(prev => ({ ...prev, [field]: value }))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (cardDetails.cardNumber.length < 19) {
            showError('Please enter a valid card number')
            return
        }
        if (cardDetails.expiry.length < 5) {
            showError('Please enter valid expiry date')
            return
        }
        if (cardDetails.cvc.length < 3) {
            showError('Please enter valid CVC')
            return
        }
        if (!cardDetails.name) {
            showError('Please enter cardholder name')
            return
        }

        setIsProcessing(true)
        const loadingToast = showLoading('Processing your subscription...')

        try {
            await new Promise(resolve => setTimeout(resolve, 2000))

            const response = await api.post('/subscriptions/create', {
                plan,
                billingCycle: billing,
                amount: price,
                paymentMethod: 'card'
            })

            if (response.data.success) {
                dismissToast(loadingToast)
                showSuccess(`Successfully subscribed to ${currentPlan.name} plan! 🎉`)
                setTimeout(() => {
                    navigate('/dashboard')
                }, 2000)
            }
        } catch (error) {
            dismissToast(loadingToast)
            showError(error.response?.data?.message || 'Payment failed. Please try again.')
        } finally {
            setIsProcessing(false)
        }
    }

    return (
        <div className="relative min-h-screen">
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#0f0f23] to-[#05050f]" />
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl animate-slow-drift" />
                <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl animate-slow-drift" />
            </div>

            <Navbar />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
                <button
                    onClick={() => navigate('/pricing')}
                    className="flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Pricing
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-1"
                    >
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sticky top-28">
                            <h2 className="text-xl font-bold text-white mb-4">Order Summary</h2>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between items-center pb-3 border-b border-white/10">
                                    <div>
                                        <p className="text-white font-medium">{currentPlan.name} Plan</p>
                                        <p className="text-white/40 text-sm capitalize">{billing} billing</p>
                                    </div>
                                    <p className="text-white font-bold">${price}/{billing === 'yearly' ? 'month' : 'month'}</p>
                                </div>

                                {billing === 'yearly' && (
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-white/60">Billed yearly total</span>
                                        <span className="text-white">${totalPerYear}/year</span>
                                    </div>
                                )}

                                {savings > 0 && (
                                    <div className="flex justify-between items-center text-sm text-green-400">
                                        <span>You save</span>
                                        <span>${savings}/year</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex justify-between items-center pt-4 border-t border-white/10">
                                <span className="text-white font-semibold">Total Due Today</span>
                                <span className="text-2xl font-bold text-white">
                                    ${billing === 'yearly' ? price * 12 : price}
                                </span>
                            </div>

                            <p className="text-white/30 text-xs text-center mt-4">
                                Includes 14-day free trial. Cancel anytime.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-2"
                    >
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                            <h2 className="text-xl font-bold text-white mb-6">Payment Details</h2>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-white/70 text-sm font-medium mb-2">
                                        Cardholder Name
                                    </label>
                                    <input
                                        type="text"
                                        value={cardDetails.name}
                                        onChange={(e) => handleCardInput('name', e.target.value)}
                                        placeholder="John Doe"
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-blue-500/50"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-white/70 text-sm font-medium mb-2">
                                        Card Number
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={cardDetails.cardNumber}
                                            onChange={(e) => handleCardInput('cardNumber', e.target.value)}
                                            placeholder="1234 5678 9012 3456"
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-blue-500/50"
                                            maxLength="19"
                                            required
                                        />
                                        <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-white/70 text-sm font-medium mb-2">
                                            Expiry Date
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                value={cardDetails.expiry}
                                                onChange={(e) => handleCardInput('expiry', e.target.value)}
                                                placeholder="MM/YY"
                                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-blue-500/50"
                                                maxLength="5"
                                                required
                                            />
                                            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-white/70 text-sm font-medium mb-2">
                                            CVC
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                value={cardDetails.cvc}
                                                onChange={(e) => handleCardInput('cvc', e.target.value)}
                                                placeholder="123"
                                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-blue-500/50"
                                                maxLength="4"
                                                required
                                            />
                                            <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <p className="text-white/50 text-sm mb-3 flex items-center gap-2">
                                        <Check className="w-4 h-4 text-green-500" />
                                        Account: {user?.email}
                                    </p>
                                    <p className="text-white/30 text-xs">
                                        Your subscription will start immediately after payment.
                                        You can cancel anytime from your dashboard.
                                    </p>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isProcessing}
                                    className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isProcessing ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Processing...
                                        </span>
                                    ) : (
                                        `Subscribe to ${currentPlan.name} - $${price}/${billing === 'yearly' ? 'month' : 'month'}`
                                    )}
                                </button>

                                <p className="text-white/30 text-xs text-center">
                                    By subscribing, you agree to our Terms of Service and Privacy Policy.
                                    Your payment information is securely processed.
                                </p>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </div>
    )
}

export default Checkout