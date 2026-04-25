import jwt from 'jsonwebtoken'

export const signup = async (req, res) => {
  try {
    const { email, password } = req.body
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    // Mock user database - in production use real database
    const mockUsers = [
      { id: '1', email: 'admin@test.com', password: 'password', created_at: new Date().toISOString() },
      { id: '2', email: 'user@test.com', password: 'password', created_at: new Date().toISOString() }
    ]

    // Check if user already exists
    const existingUser = mockUsers.find(user => user.email === email)
    
    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' })
    }

    // Create new user
    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      password, // In production, hash this password
      created_at: new Date().toISOString()
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '24h' }
    )

    res.status(201).json({
      data: { user: { id: newUser.id, email: newUser.email }, token },
      error: null
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const login = async (req, res) => {
  try {
    console.log('Login request received:', req.body)
    
    const { email, password } = req.body
    
    if (!email || !password) {
      console.log('Missing email or password')
      return res.status(400).json({ error: 'Email and password are required' })
    }

    console.log('Processing login for:', email)

    // Mock user database
    const mockUsers = [
      { id: '1', email: 'admin@test.com', password: 'password', created_at: new Date().toISOString() },
      { id: '2', email: 'user@test.com', password: 'password', created_at: new Date().toISOString() }
    ]

    // Find user by email or create new user
    let user = mockUsers.find(u => u.email === email)
    
    if (!user) {
      console.log('Creating new user for:', email)
      // Create new user if doesn't exist
      user = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        password,
        created_at: new Date().toISOString()
      }
    } else {
      console.log('Found existing user:', email)
    }

    // Generate JWT token
    console.log('Generating JWT token...')
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '24h' }
    )

    console.log('Token generated successfully')

    const response = {
      data: { user: { id: user.id, email: user.email }, token },
      error: null
    }

    console.log('Sending login response:', response)
    res.json(response)
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: error.message })
  }
}
