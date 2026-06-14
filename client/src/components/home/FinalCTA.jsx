import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'

const FinalCTA = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section ref={ref} className="py-24 px-4 relative overflow-hidden">
            {/* Aurora Background Effect */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-500/20 via-purple-600/20 to-pink-500/20 blur-3xl rounded-full animate-pulse" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[300px] bg-gradient-to-r from-cyan-500/10 to-blue-500/10 blur-3xl rounded-full" />
                <div className="absolute bottom-0 right-0 w-[600px] h-[300px] bg-gradient-to-r from-purple-500/10 to-pink-500/10 blur-3xl rounded-full" />
            </div>

            <div className="max-w-3xl mx-auto text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-6">
                        <Sparkles className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm text-white/70">Limited Time Offer</span>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-bold mb-5 bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent">
                        Ready To Build Better?
                    </h2>

                    <p className="text-lg text-white/60 mb-8 max-w-2xl mx-auto">
                        Join thousands of developers who ship faster with ProjectFlow.
                    </p>

                    <Link to="/register">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-10 py-5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold text-white text-lg hover:shadow-2xl transition-all duration-300 flex items-center gap-3 mx-auto shadow-lg shadow-purple-500/25"
                        >
                            Get Started Now
                            <ArrowRight className="w-5 h-5" />
                        </motion.button>
                    </Link>

                    <p className="text-white/40 text-sm mt-6">
                        No credit card required • Free 14-day trial
                    </p>
                </motion.div>
            </div>
        </section>
    )
}

export default FinalCTA