import PageLayout from '../components/common/PageLayout'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight } from 'lucide-react'

const Blog = () => {
    const posts = [
        {
            title: '10 Tips for Better Project Management',
            excerpt: 'Learn how to streamline your workflow and boost team productivity...',
            date: 'Dec 15, 2024',
            author: 'Sarah Johnson',
            readTime: '5 min read'
        },
        {
            title: 'How to Prioritize Tasks Like a Pro',
            excerpt: 'Master the art of task prioritization with these proven techniques...',
            date: 'Dec 10, 2024',
            author: 'Mike Chen',
            readTime: '4 min read'
        },
        {
            title: 'The Future of Remote Team Collaboration',
            excerpt: 'Explore emerging trends in remote work and collaboration tools...',
            date: 'Dec 5, 2024',
            author: 'Emma Watson',
            readTime: '6 min read'
        },
        {
            title: 'Maximizing ROI with Project Management Tools',
            excerpt: 'Calculate and optimize your return on investment with ProjectFlow...',
            date: 'Nov 28, 2024',
            author: 'David Kim',
            readTime: '7 min read'
        },
        {
            title: 'Agile vs Waterfall: Which is Right for You?',
            excerpt: 'Compare these two popular methodologies and choose the best fit...',
            date: 'Nov 20, 2024',
            author: 'Lisa Martinez',
            readTime: '8 min read'
        },
        {
            title: '5 Common Project Mistakes and How to Avoid Them',
            excerpt: 'Learn from common pitfalls and keep your projects on track...',
            date: 'Nov 15, 2024',
            author: 'Tom Wilson',
            readTime: '5 min read'
        }
    ]

    return (
        <PageLayout title="Blog" description="Latest insights and updates from ProjectFlow">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post, index) => (
                    <motion.article
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="group bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-white/20 overflow-hidden cursor-pointer transition-all"
                    >
                        <div className="p-6">
                            <div className="flex items-center gap-4 text-xs text-white/40 mb-3">
                                <span className="flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    {post.date}
                                </span>
                                <span className="flex items-center gap-1">
                                    <User className="w-3 h-3" />
                                    {post.author}
                                </span>
                            </div>
                            <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                                {post.title}
                            </h3>
                            <p className="text-white/40 text-sm mb-4">{post.excerpt}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-white/30 text-xs">{post.readTime}</span>
                                <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                            </div>
                        </div>
                    </motion.article>
                ))}
            </div>
        </PageLayout>
    )
}

export default Blog