"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  email: string
  name: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  signup: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem("task-manager-user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true)
    // Mock authentication - in real app, this would call your API
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (email && password) {
      const mockUser = {
        id: "1",
        email,
        name: email.split("@")[0],
      }
      setUser(mockUser)
      localStorage.setItem("task-manager-user", JSON.stringify(mockUser))
      setLoading(false)
      return true
    }
    setLoading(false)
    return false
  }

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    setLoading(true)
    // Mock signup - in real app, this would call your API
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (email && password && name) {
      const mockUser = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
      }
      setUser(mockUser)
      localStorage.setItem("task-manager-user", JSON.stringify(mockUser))
      setLoading(false)
      return true
    }
    setLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("task-manager-user")
  }

  return <AuthContext.Provider value={{ user, login, signup, logout, loading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
