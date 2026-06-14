import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { showError, showLoading, dismissToast } from '../utils/toastConfig'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import ProjectHeader from '../components/project/ProjectHeader'
import ProjectInfoCard from '../components/project/ProjectInfoCard'
import ProjectProgressCard from '../components/project/ProjectProgressCard'
import ProjectFinancialCard from '../components/project/ProjectFinancialCard'
import ProjectNotesCard from '../components/project/ProjectNotesCard'
import EditProjectModal from '../components/project/EditProjectModal'
import DeleteProjectModal from '../components/project/DeleteProjectModal'
import api from '../utils/api'

const ProjectDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const [project, setProject] = useState(null)
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/login')
            return
        }

        let ignore = false
        const loadingToast = showLoading('Loading project...')

        const fetchProject = async () => {
            try {
                const response = await api.get(`/projects/${id}`)
                if (!ignore && response.data.success) {
                    setProject(response.data.project)
                }
                dismissToast(loadingToast)
            } catch (error) {
                if (!ignore) {
                    dismissToast(loadingToast)
                    showError(error.response?.data?.message || 'Failed to load project')
                    navigate('/projects')
                }
            } finally {
                if (!ignore) {
                    setLoading(false)
                }
            }
        }

        fetchProject()

        return () => {
            ignore = true
            dismissToast(loadingToast)
        }
    }, [id, navigate])

    const handleUpdate = (updatedProject) => {
        setProject(updatedProject)
    }

    const handleDelete = () => {
        navigate('/projects')
    }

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
                        <p className="text-white/60">Loading project...</p>
                    </div>
                </div>
                <Footer />
            </div>
        )
    }

    if (!project) return null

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
                <ProjectHeader
                    project={project}
                    onEdit={() => setIsEditModalOpen(true)}
                    onDelete={() => setIsDeleteModalOpen(true)}
                />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-6">
                        <ProjectInfoCard project={project} delay={0.2} />
                        <ProjectNotesCard project={project} delay={0.4} />
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                        <ProjectProgressCard project={project} delay={0.3} />
                        <ProjectFinancialCard project={project} delay={0.35} />
                    </div>
                </div>
            </div>

            <Footer />

            {/* Modals */}
            <EditProjectModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                project={project}
                onUpdate={handleUpdate}
            />
            <DeleteProjectModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                project={project}
                onDelete={handleDelete}
            />
        </div>
    )
}

export default ProjectDetail