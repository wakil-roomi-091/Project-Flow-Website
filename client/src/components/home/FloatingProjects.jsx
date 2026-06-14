import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import ProjectCard3D from './ProjectCard3D'

const FloatingProjects = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    const projects = [
        { name: 'Ecommerce Platform', progress: 82, status: 'Ongoing', color: 'from-blue-500 to-cyan-500' },
        { name: 'Mobile App', progress: 45, status: 'In Progress', color: 'from-purple-500 to-pink-500' },
        { name: 'SaaS Platform', progress: 95, status: 'Almost Done', color: 'from-green-500 to-emerald-500' },
        { name: 'Design System', progress: 30, status: 'Upcoming', color: 'from-orange-500 to-red-500' },
        { name: 'API Integration', progress: 67, status: 'Ongoing', color: 'from-indigo-500 to-blue-500' },
    ]

    return (
        <section ref={ref} className="py-32 px-4 relative overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Your projects, floating in space</h2>
                    <p className="text-white/60 text-lg">Cards that feel alive with depth and motion</p>
                </motion.div>

                <div className="relative min-h-[600px]">
                    {projects.map((project, idx) => (
                        <ProjectCard3D
                            key={idx}
                            {...project}
                            index={idx}
                            isInView={isInView}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FloatingProjects