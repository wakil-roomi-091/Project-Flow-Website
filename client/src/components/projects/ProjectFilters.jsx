import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Grid3x3, Table2, ArrowUpDown, ChevronDown } from 'lucide-react'

const ProjectFilters = ({
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    viewMode,
    setViewMode,
    sortBy,
    setSortBy,
    totalProjects
}) => {
    const [openDropdown, setOpenDropdown] = useState(null)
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

    // Force grid view when switching to mobile
    useEffect(() => {
        if (isMobile && viewMode === 'table') {
            setViewMode('grid')
        }
    }, [isMobile, viewMode, setViewMode])

    const statuses = ['All', 'Ongoing', 'Completed', 'Upcoming', 'On Hold']
    const sortOptions = [
        { value: 'latest', label: 'Latest First' },
        { value: 'oldest', label: 'Oldest First' },
        { value: 'deadline', label: 'Deadline' },
        { value: 'progress', label: 'Progress' }
    ]

    const getStatusLabel = (status) => {
        const labels = {
            'All': 'All Status',
            'Ongoing': 'Ongoing',
            'Completed': 'Completed',
            'Upcoming': 'Upcoming',
            'On Hold': 'On Hold'
        }
        return labels[status] || 'All Status'
    }

    const getSortLabel = (sort) => {
        const option = sortOptions.find(opt => opt.value === sort)
        return option ? option.label : 'Latest First'
    }

    const handleClickOutside = () => {
        setOpenDropdown(null)
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6"
            onClick={handleClickOutside}
        >
            <div className="flex flex-col lg:flex-row gap-4">
                {/* Search Bar */}
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                        type="text"
                        placeholder="Search projects by name or client..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-white/30 focus:outline-none focus:border-blue-500 transition-all"
                    />
                </div>

                {/* Status Filter Dropdown */}
                <div className="relative">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation()
                            setOpenDropdown(openDropdown === 'status' ? null : 'status')
                        }}
                        className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm hover:border-white/20 transition-all min-w-[140px] justify-between"
                    >
                        <span className="flex items-center gap-2">
                            <Filter className="w-4 h-4 text-white/40" />
                            {getStatusLabel(statusFilter)}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-white/40 transition-transform ${openDropdown === 'status' ? 'rotate-180' : ''}`} />
                    </button>
                    {openDropdown === 'status' && (
                        <div className="absolute top-full left-0 right-0 mt-1 bg-[#1a1a2e] border border-white/10 rounded-xl overflow-hidden z-10">
                            {statuses.map(status => (
                                <button
                                    key={status}
                                    type="button"
                                    onClick={() => {
                                        setStatusFilter(status)
                                        setOpenDropdown(null)
                                    }}
                                    className={`w-full px-4 py-2.5 text-left text-sm transition-all ${statusFilter === status
                                        ? 'bg-blue-500/20 text-blue-400'
                                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    {getStatusLabel(status)}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Sort By Dropdown */}
                <div className="relative">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation()
                            setOpenDropdown(openDropdown === 'sort' ? null : 'sort')
                        }}
                        className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm hover:border-white/20 transition-all min-w-[150px] justify-between"
                    >
                        <span className="flex items-center gap-2">
                            <ArrowUpDown className="w-4 h-4 text-white/40" />
                            Sort: {getSortLabel(sortBy)}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-white/40 transition-transform ${openDropdown === 'sort' ? 'rotate-180' : ''}`} />
                    </button>
                    {openDropdown === 'sort' && (
                        <div className="absolute top-full left-0 right-0 mt-1 bg-[#1a1a2e] border border-white/10 rounded-xl overflow-hidden z-10">
                            {sortOptions.map(option => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => {
                                        setSortBy(option.value)
                                        setOpenDropdown(null)
                                    }}
                                    className={`w-full px-4 py-2.5 text-left text-sm transition-all ${sortBy === option.value
                                        ? 'bg-blue-500/20 text-blue-400'
                                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* View Toggle - Hide Table button on mobile */}
                <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded-lg transition-all ${viewMode === 'grid'
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                            : 'text-white/40 hover:text-white'
                            }`}
                    >
                        <Grid3x3 className="w-4 h-4" />
                    </button>
                    {/* Only show table view button on desktop (not mobile) */}
                    {!isMobile && (
                        <button
                            onClick={() => setViewMode('table')}
                            className={`p-2 rounded-lg transition-all ${viewMode === 'table'
                                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                                : 'text-white/40 hover:text-white'
                                }`}
                        >
                            <Table2 className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Results Count */}
            <div className="mt-3 text-xs text-white/40">
                Showing {totalProjects} projects
            </div>
        </motion.div>
    )
}

export default ProjectFilters