import { useState } from 'react'
import { Star, X, Send } from 'lucide-react'
import { showSuccess, showError, showLoading, dismissToast } from '../../utils/toastConfig'
import api from '../../utils/api'

const RatingModal = ({ isOpen, onClose, projectId, projectName }) => {
    const [rating, setRating] = useState(0)
    const [hoverRating, setHoverRating] = useState(0)
    const [feedback, setFeedback] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    // ✅ DO NOT auto-close - modal stays open until user action
    if (!isOpen) return null

    const handleSubmit = async () => {
        if (rating === 0) {
            showError('Please select a rating')
            return
        }

        setIsSubmitting(true)
        const loadingToast = showLoading('Submitting...')

        try {
            const response = await api.post('/ratings', {
                projectId,
                rating,
                feedback: feedback.trim()
            })

            if (response.data.success) {
                dismissToast(loadingToast)
                showSuccess('Thank you for your feedback! ❤️')
                // ✅ ONLY close after successful submission
                onClose()
            }
        } catch (error) {
            dismissToast(loadingToast)
            showError(error.response?.data?.message || 'Failed to submit')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/20 rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl">

                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-white">How was your experience?</h3>
                        <p className="text-white/50 text-sm mt-1">Project: {projectName}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-white/40 hover:text-white/80 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Stars */}
                <div className="flex justify-center gap-3 my-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            className="transition-transform hover:scale-110"
                        >
                            <Star
                                className={`w-10 h-10 transition-all ${(hoverRating || rating) >= star
                                        ? 'fill-yellow-500 text-yellow-500'
                                        : 'text-white/20'
                                    }`}
                            />
                        </button>
                    ))}
                </div>

                {/* Feedback */}
                <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="What did you love? What could be better? (optional)"
                    rows="4"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-blue-500/50 resize-none"
                    maxLength="500"
                />

                {/* Buttons */}
                <div className="flex gap-3 mt-6">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:bg-white/10"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={isSubmitting || rating === 0}
                        className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                        {isSubmitting ? 'Submitting...' : <><Send className="w-4 h-4" /> Submit</>}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default RatingModal