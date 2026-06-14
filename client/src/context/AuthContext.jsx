import { createContext, useContext, useState, useEffect } from 'react'
import api from '../utils/api'

const AuthContext = createContext()

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }
    return context
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [isAuthenticated, setIsAuthenticated] = useState(false)

    useEffect(() => {
        let isMounted = true

        const loadUser = async () => {
            const token = localStorage.getItem('token')

            if (!token) {
                if (isMounted) {
                    setLoading(false)
                    setIsAuthenticated(false)
                    setUser(null)
                }
                return
            }

            try {
                const response = await api.get('/auth/profile')
                if (response.data.success && isMounted) {
                    setUser(response.data.user)
                    setIsAuthenticated(true)
                }
            } catch (error) {
                if (isMounted) {
                    console.error('Auth error:', error)
                    localStorage.removeItem('token')
                    setIsAuthenticated(false)
                    setUser(null)
                }
            } finally {
                if (isMounted) {
                    setLoading(false)
                }
            }
        }

        loadUser()

        return () => {
            isMounted = false
        }
    }, [])

    const login = (token, userData) => {
        localStorage.setItem('token', token)
        setUser(userData)
        setIsAuthenticated(true)
    }

    const logout = () => {
        localStorage.removeItem('token')
        setUser(null)
        setIsAuthenticated(false)
    }

    const updateUser = (updatedData) => {
        setUser(prev => ({ ...prev, ...updatedData }))
    }

    const value = {
        user,
        loading,
        isAuthenticated,
        login,
        logout,
        updateUser,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}