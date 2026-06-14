import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { showError, showLoading, dismissToast } from '../utils/toastConfig'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import ProjectCard from '../components/projects/ProjectCard'
import ProjectFilters from '../components/projects/ProjectFilters'
import ProjectTableRow from '../components/projects/ProjectTableRow'
import ProjectEmptyState from '../components/projects/ProjectEmptyState'
import api from '../utils/api'

const Projects = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const [projects, setProjects] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')
    const [viewMode, setViewMode] = useState('grid')
    const [sortBy, setSortBy] = useState('latest')
    const [isMobile, setIsMobile] = useState(false)

    // Detect mobile screen
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768)
        }
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    // Force grid view on mobile
    useEffect(() => {
        if (isMobile && viewMode === 'table') {
            const timer = setTimeout(() => {
                setViewMode('grid')
            }, 0)
            return () => clearTimeout(timer)
        }
    }, [isMobile, viewMode])

    const fetchProjects = async () => {
        const loadingToast = showLoading('Loading projects...')

        try {
            const response = await api.get('/projects')
            if (response.data.success) {
                setProjects(response.data.projects)
            }
            dismissToast(loadingToast)
        } catch (error) {
            dismissToast(loadingToast)
            showError(error.response?.data?.message || 'Failed to load projects')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/login')
            return
        }

        const timer = setTimeout(() => {
            fetchProjects()
        }, 0)

        return () => clearTimeout(timer)
    }, [navigate])

    const filteredProjects = useMemo(() => {
        let result = [...projects]

        if (statusFilter !== 'All') {
            result = result.filter(p => p.status === statusFilter)
        }

        if (searchTerm) {
            result = result.filter(p =>
                p.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.clientName?.toLowerCase().includes(searchTerm.toLowerCase())
            )
        }

        switch (sortBy) {
            case 'latest':
                result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                break
            case 'oldest':
                result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
                break
            case 'deadline':
                result.sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
                break
            case 'progress':
                result.sort((a, b) => b.progress - a.progress)
                break
            default:
                break
        }

        return result
    }, [projects, statusFilter, searchTerm, sortBy])

    if (loading) {
        return (
            <div className="relative min-h-screen">
                <div className="fixed inset-0 -z-10">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#0f0f23] to-[#05050f]" />
                </div>
                <Navbar />
                <div className="flex items-center justify-center h-screen">
                    <div className="text-center">
                        <div className="w-12 h-12 border-2 border-white/20 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-white/60">Loading projects...</p>
                    </div>
                </div>
                <Footer />
            </div>
        )
    }

    return (
        <div className="relative min-h-screen">
            {/* Background */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#0f0f23] to-[#05050f]" />
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl animate-slow-drift" />
                <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl animate-slow-drift" style={{ animationDelay: '3s' }} />
            </div>

            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-white">Projects</h1>
                        <p className="text-white/50 text-sm mt-1">Manage and track all your projects</p>
                    </div>
                    <button
                        onClick={() => navigate('/projects/new')}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-medium text-white hover:scale-105 transition-all duration-300"
                    >
                        <Plus className="w-4 h-4" />
                        New Project
                    </button>
                </div>

                {/* Filters - Pass isMobile to hide table toggle */}
                <ProjectFilters
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    statusFilter={statusFilter}
                    setStatusFilter={setStatusFilter}
                    viewMode={viewMode}
                    setViewMode={setViewMode}
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                    totalProjects={filteredProjects.length}
                />

                {/* Projects Grid/Table - Force grid view on mobile */}
                {filteredProjects.length === 0 ? (
                    <ProjectEmptyState />
                ) : viewMode === 'grid' || isMobile ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filteredProjects.map((project, idx) => (
                            <ProjectCard key={project._id} project={project} delay={idx * 0.05} />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 overflow-x-auto">
                        {/* Table Header */}
                        <div className="grid grid-cols-12 gap-4 pb-3 mb-2 border-b border-white/10 text-xs text-white/40 font-medium min-w-[600px]">
                            <div className="col-span-4">Project Name</div>
                            <div className="col-span-2">Status</div>
                            <div className="col-span-2">Priority</div>
                            <div className="col-span-2">Progress</div>
                            <div className="col-span-2">Deadline</div>
                        </div>
                        {/* Table Rows */}
                        <div className="space-y-2 min-w-[600px]">
                            {filteredProjects.map((project) => (
                                <ProjectTableRow key={project._id} project={project} />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <Footer />
        </div>
    )
}

export default Projects