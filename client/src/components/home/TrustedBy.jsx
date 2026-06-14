import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const TrustedBy = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    const companies = [
        { name: 'Linear', color: '#5E6AD2' },
        { name: 'Vercel', color: '#FFFFFF' },
        { name: 'Stripe', color: '#635BFF' },
        { name: 'Notion', color: '#FFFFFF' },
        { name: 'Figma', color: '#F24E1E' },
        { name: 'Raycast', color: '#FF6363' },
    ]

    return (
        <section ref={ref} className="py-16 px-4 relative">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-8"
                >
                    <p className="text-white/40 text-xs uppercase tracking-wider mb-6">
                        Trusted by teams at
                    </p>

                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
                        {companies.map((company, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0 }}
                                animate={isInView ? { opacity: 1 } : {}}
                                transition={{ delay: idx * 0.05, duration: 0.3 }}
                                className="group cursor-pointer"
                            >
                                <span
                                    className="text-xl md:text-2xl font-semibold transition-all duration-300 group-hover:scale-105 inline-block"
                                    style={{ color: company.color, opacity: 0.6 }}
                                >
                                    {company.name}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default TrustedBy