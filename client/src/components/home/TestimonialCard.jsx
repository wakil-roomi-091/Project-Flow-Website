import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Quote, Maximize2 } from 'lucide-react'

const TestimonialCard = ({ name, role, quote, avatar, rating, company, index, isInView }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)

    const truncateText = (text, maxLength = 120) => {
        if (text.length <= maxLength) return text
        return text.slice(0, maxLength) + '...'
    }

    const isLongText = quote.length > 120

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileHover={{ y: -4 }}
                onClick={() => isLongText && setIsModalOpen(true)}
                className={`bg-white/5 border border-white/10 rounded-xl p-5 transition-all duration-300 
                           hover:border-white/20 hover:bg-white/10 flex flex-col h-full
                           ${isLongText ? 'cursor-pointer' : ''}`}
            >
                {/* Quote Icon */}
                <Quote className="w-6 h-6 text-white/20 mb-3 flex-shrink-0" />

                {/* Quote Text - Truncated with fixed height */}
                <div className="flex-grow">
                    <p className="text-white/80 text-sm leading-relaxed line-clamp-4">
                        "{truncateText(quote)}"
                    </p>
                    {isLongText && (
                        <div className="flex items-center gap-1 mt-2 text-blue-400 text-xs">
                            <Maximize2 className="w-3 h-3" />
                            <span>Click to read more</span>
                        </div>
                    )}
                </div>

                {/* Rating - Always visible */}
                <div className="flex gap-1 my-4 flex-shrink-0">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${i < rating ? 'fill-yellow-500 text-yellow-500' : 'text-white/20'}`}
                        />
                    ))}
                </div>

                {/* User Info - ALWAYS at bottom */}
                <div className="flex items-center gap-3 pt-3 border-t border-white/10 mt-auto flex-shrink-0">
                    <img
                        src={avatar}
                        alt={name}
                        className="w-10 h-10 rounded-full object-cover border border-white/20"
                    />
                    <div>
                        <h4 className="font-semibold text-white text-sm">{name}</h4>
                        <p className="text-white/40 text-xs">{role}</p>
                        <p className="text-white/30 text-xs mt-0.5">{company}</p>
                    </div>
                </div>
            </motion.div>

            {/* Modal for full feedback - appears when clicking long card */}
            {isModalOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    onClick={() => setIsModalOpen(false)}
                >
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/20 rounded-2xl p-6 max-w-md w-full shadow-2xl"
                    >
                        {/* Quote Icon */}
                        <Quote className="w-8 h-8 text-white/20 mb-4" />

                        {/* Full Quote */}
                        <p className="text-white/80 text-base leading-relaxed mb-6">
                            "{quote}"
                        </p>

                        {/* Rating */}
                        <div className="flex gap-1 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-4 h-4 ${i < rating ? 'fill-yellow-500 text-yellow-500' : 'text-white/20'}`}
                                />
                            ))}
                        </div>

                        {/* User Info */}
                        <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                            <img
                                src={avatar}
                                alt={name}
                                className="w-12 h-12 rounded-full object-cover border border-white/20"
                            />
                            <div>
                                <h4 className="font-semibold text-white">{name}</h4>
                                <p className="text-white/40 text-sm">{role}</p>
                                <p className="text-white/30 text-xs">{company}</p>
                            </div>
                        </div>

                        {/* Close button */}
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 text-white/40 hover:text-white/80 transition-colors"
                        >
                            ✕
                        </button>
                    </motion.div>
                </div>
            )}
        </>
    )
}

export default TestimonialCard