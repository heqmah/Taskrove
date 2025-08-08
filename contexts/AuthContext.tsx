'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

// Use serializable types only
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  walletAddress?: string
  role: 'freelancer' | 'client' | 'admin'
  isVerified: boolean
  createdAt: string // Always string, never Date object
  updatedAt?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (userData: RegisterData) => Promise<void>
  logout: () => void
  updateUser: (userData: Partial<User>) => void
}

interface RegisterData {
  name: string
  email: string
  password?: string
  role: 'freelancer' | 'client'
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored auth data on mount
    const checkAuth = async () => {
      try {
        const storedUser = localStorage.getItem('taskrove_user')
        if (storedUser) {
          const userData = JSON.parse(storedUser) as User
          // Ensure dates are strings
          if (userData.createdAt && typeof userData.createdAt !== 'string') {
            userData.createdAt = new Date(userData.createdAt).toISOString()
          }
          setUser(userData)
        }
      } catch (error) {
        console.error('Error checking auth:', error)
        localStorage.removeItem('taskrove_user')
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Mock login - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockUser: User = {
        id: '1',
        name: 'Jane Doe',
        email,
        avatar: '/placeholder.svg?height=40&width=40',
        role: 'freelancer',
        isVerified: true,
        createdAt: new Date().toISOString(), // Always string
        updatedAt: new Date().toISOString()
      }
      
      setUser(mockUser)
      localStorage.setItem('taskrove_user', JSON.stringify(mockUser))
    } catch (error) {
      throw new Error('Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (userData: RegisterData) => {
    setIsLoading(true)
    try {
      // Mock registration - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newUser: User = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        role: userData.role,
        isVerified: false,
        createdAt: new Date().toISOString(), // Always string
        updatedAt: new Date().toISOString()
      }
      
      setUser(newUser)
      localStorage.setItem('taskrove_user', JSON.stringify(newUser))
    } catch (error) {
      throw new Error('Registration failed')
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('taskrove_user')
  }

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser: User = { 
        ...user, 
        ...userData,
        updatedAt: new Date().toISOString() // Always string
      }
      setUser(updatedUser)
      localStorage.setItem('taskrove_user', JSON.stringify(updatedUser))
    }
  }

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    updateUser
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
