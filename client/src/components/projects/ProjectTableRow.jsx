import { useNavigate } from 'react-router-dom'
import { Calendar } from 'lucide-react'

const ProjectTableRow = ({ project }) => {
    const navigate = useNavigate()

    const getStatusColor = (status) => {
        const colors = {
            'Ongoing': 'text-blue-400',
            'Completed': 'text-green-400',
            'Upcoming': 'text-yellow-400',
            'On Hold': 'text-gray-400'
        }
        return colors[status] || 'text-gray-400'
    }

    const getPriorityColor = (priority) => {
        const colors = {
            'High': 'text-red-400',
            'Medium': 'text-yellow-400',
            'Low': 'text-green-400'
        }
        return colors[priority] || 'text-gray-400'
    }

    return (
        <div
            onClick={() => navigate(`/project/${project._id}`)}
            className="grid grid-cols-12 gap-4 p-3 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-pointer group items-center"
        >
            <div className="col-span-4">
                <p className="text-white font-medium text-sm group-hover:text-blue-400 transition-colors">
                    {project.projectName}
                </p>
                {project.clientName && (
                    <p className="text-white/30 text-xs">{project.clientName}</p>
                )}
            </div>
            <div className="col-span-2">
                <span className={`text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status}
                </span>
            </div>
            <div className="col-span-2">
                <span className={`text-xs font-medium ${getPriorityColor(project.priority)}`}>
                    {project.priority}
                </span>
            </div>
            <div className="col-span-2">
                <div className="flex items-center gap-2">
                    <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                            style={{ width: `${project.progress}%` }}
                        />
                    </div>
                    <span className="text-xs text-white/40">{project.progress}%</span>
                </div>
            </div>
            <div className="col-span-2">
                <div className="flex items-center gap-2 text-xs text-white/40">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(project.deadline).toLocaleDateString()}</span>
                </div>
            </div>
        </div>
    )
}

export default ProjectTableRow