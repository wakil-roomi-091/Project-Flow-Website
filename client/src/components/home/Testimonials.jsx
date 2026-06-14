import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import TestimonialCard from './TestimonialCard'
import api from '../../utils/api'

const Testimonials = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [ratings, setRatings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const fetchRatings = async () => {
      try {
        const response = await api.get('/ratings/public')
        if (response.data.success && isMounted) {
          setRatings(response.data.ratings)
        }
      } catch (error) {
        console.error('Failed to fetch ratings:', error)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchRatings()

    return () => {
      isMounted = false
    }
  }, [])

  // If no ratings yet, show placeholder
  if (!loading && ratings.length === 0) {
    return null // Or show a "Be the first to rate!" message
  }

  return (
    <section ref={ref} className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-sm text-blue-400 font-semibold uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3">Loved by our users</h2>
          <p className="text-white/50 text-base">Real feedback from real project managers</p>
        </motion.div>

        {/* Testimonials Grid - FROM DATABASE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ratings.slice(0, 8).map((rating, idx) => (
            <TestimonialCard
              key={rating._id}
              name={rating.userSnapshot.name}
              role="Project Manager"
              quote={rating.feedback}
              avatar={`https://ui-avatars.com/api/?name=${encodeURIComponent(rating.userSnapshot.name)}&background=3b82f6&color=fff`}
              rating={rating.rating}
              company={rating.projectName}
              index={idx}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t border-white/10"
        >
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg key={i} className="w-4 h-4 text-yellow-500 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-white/60">4.8/5 average rating</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-white/60">Based on {ratings.length} real user reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials