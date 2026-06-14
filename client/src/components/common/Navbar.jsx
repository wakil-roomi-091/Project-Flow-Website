import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FiMenu, FiX, FiUser, FiLogOut, FiShield } from 'react-icons/fi'
import { FaChevronDown } from 'react-icons/fa'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/login'
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? 'bg-[#0a0a1a]/95 backdrop-blur-md border-b border-white/5'
        : 'bg-transparent border-b border-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              ProjectFlow
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            <Link
              to="/"
              className="text-white/70 hover:text-white transition-colors duration-300 font-medium text-sm tracking-wide"
            >
              Home
            </Link>
            <Link
              to="/projects"
              className="text-white/70 hover:text-white transition-colors duration-300 font-medium text-sm tracking-wide"
            >
              Projects
            </Link>
            <Link
              to="/dashboard"
              className="text-white/70 hover:text-white transition-colors duration-300 font-medium text-sm tracking-wide"
            >
              Dashboard
            </Link>

            {token ? (
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {user.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <span className="text-white/80 text-sm font-medium">{user.name?.split(' ')[0] || 'User'}</span>
                  <FaChevronDown className="w-3 h-3 text-white/50" />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-[#0f0f23]/95 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
                    <Link
                      to="/profile"
                      className="flex items-center gap-3 px-4 py-3 text-white/70 hover:bg-white/10 transition-colors duration-300 text-sm"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <FiUser className="w-4 h-4" />
                      Profile
                    </Link>
                    {/* 👇 ADD ADMIN PANEL LINK - Only shows if user is admin */}
                    {user.isAdmin === true && (
                      <Link
                        to="/admin"
                        className="flex items-center gap-3 px-4 py-3 text-purple-400 hover:bg-white/10 transition-colors duration-300 text-sm"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        <FiShield className="w-4 h-4" />
                        Admin Panel
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        setIsDropdownOpen(false)
                        handleLogout()
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-white/10 transition-colors duration-300 text-sm"
                    >
                      <FiLogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login">
                  <button className="px-4 py-2 text-white/70 hover:text-white transition-colors duration-300 text-sm font-medium">
                    Sign In
                  </button>
                </Link>
                <Link to="/register">
                  <button className="px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold text-white hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/20 text-sm">
                    Sign Up
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10"
          >
            {isMobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0a0a1a]/95 backdrop-blur-md border-b border-white/5">
          <div className="px-4 py-4 space-y-3">
            <Link
              to="/"
              className="block px-4 py-2 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors duration-300 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/projects"
              className="block px-4 py-2 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors duration-300 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Projects
            </Link>
            <Link
              to="/dashboard"
              className="block px-4 py-2 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors duration-300 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Dashboard
            </Link>

            {token ? (
              <>
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors duration-300 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Profile
                </Link>
                {/* 👇 ADD ADMIN PANEL LINK FOR MOBILE */}
                {user.isAdmin === true && (
                  <Link
                    to="/admin"
                    className="block px-4 py-2 text-purple-400 hover:bg-white/5 rounded-lg transition-colors duration-300 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Admin Panel
                  </Link>
                )}
                <button
                  onClick={() => {
                    handleLogout()
                    setIsMobileMenuOpen(false)
                  }}
                  className="w-full text-left px-4 py-2 text-red-400 hover:bg-white/5 rounded-lg transition-colors duration-300 font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2 pt-2">
                <Link
                  to="/login"
                  className="block px-4 py-2 text-center text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors duration-300 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-2 text-center bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold text-white"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar