import { useState, useEffect } from 'react'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem('authUser')
    const storedToken = localStorage.getItem('authToken')
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const signup = async (email, password) => {
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      const result = await response.json()
      
      if (result.error) {
        return { data: null, error: result.error }
      }

      // Store user and token
      localStorage.setItem('authUser', JSON.stringify(result.data.user))
      localStorage.setItem('authToken', result.data.token)
      setUser(result.data.user)
      
      return { data: result.data, error: null }
    } catch (error) {
      return { data: null, error: { message: 'Network error occurred' } }
    }
  }

  const login = async (email, password) => {
    try {
      console.log('Attempting login with:', { email, password })
      
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      console.log('Response status:', response.status)
      console.log('Response ok:', response.ok)
      
      if (!response.ok) {
        console.error('HTTP error:', response.status, response.statusText)
        return { data: null, error: { message: `HTTP ${response.status}: ${response.statusText}` } }
      }

      const result = await response.json()
      console.log('Login response:', result)
      
      if (result.error) {
        return { data: null, error: result.error }
      }

      // Store user and token
      localStorage.setItem('authUser', JSON.stringify(result.data.user))
      localStorage.setItem('authToken', result.data.token)
      setUser(result.data.user)
      
      console.log('Login successful, user set:', result.data.user)
      return { data: result.data, error: null }
    } catch (error) {
      console.error('Login error:', error)
      return { data: null, error: { message: 'Network error occurred' } }
    }
  }

  const logout = async () => {
    localStorage.removeItem('authUser')
    localStorage.removeItem('authToken')
    setUser(null)
    return { error: null }
  }

  return {
    user,
    loading,
    signup,
    login,
    logout,
  }
}
