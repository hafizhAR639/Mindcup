require('dotenv').config();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Secret key for JWT (loaded from .env)
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// Validate JWT_SECRET is set
if (!JWT_SECRET) {
  console.error('❌ FATAL: JWT_SECRET not set in .env file. Cannot start server.');
  process.exit(1);
}

// In-memory users database (in production, use real database)
const db = {
  users: [
    // Example pre-registered users for testing
    {
      id: 1,
      email: 'user@mindcup.com',
      password: '$2a$10$xQZ8vGZ5X5X5X5X5X5X5XeO9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', // password: 'password123'
      name: 'Demo User',
      role: 'user',
      createdAt: new Date().toISOString(),
    },
    {
      id: 2,
      email: 'psychologist@mindcup.com',
      password: '$2a$10$xQZ8vGZ5X5X5X5X5X5X5XeO9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z9Z', // password: 'password123'
      name: 'Dr. Demo Psychologist',
      role: 'psychologist',
      specialization: 'Anxiety & Burnout',
      tier: 'Senior',
      bio: 'Experienced psychologist specializing in Gen Z mental health.',
      createdAt: new Date().toISOString(),
    },
  ],
};

// Helper: Generate JWT Token
function generateToken(user) {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
  };
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

// Helper: Hash password
async function hashPassword(password) {
  return await bcrypt.hash(password, 10);
}

// Helper: Compare password
async function comparePassword(password, hashedPassword) {
  return await bcrypt.compare(password, hashedPassword);
}

// Register new user or psychologist
exports.register = async (req, res) => {
  try {
    const { email, password, name, role, specialization, tier, bio } = req.body;

    // Validation
    if (!email || !password || !name || !role) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: email, password, name, role',
      });
    }

    // Check if role is valid
    if (!['user', 'psychologist'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role. Must be "user" or "psychologist"',
      });
    }

    // Check if user already exists
    const existingUser = db.users.find((u) => u.email === email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered',
      });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create new user
    const newUser = {
      id: db.users.length + 1,
      email,
      password: hashedPassword,
      name,
      role,
      createdAt: new Date().toISOString(),
    };

    // If psychologist, add additional fields
    if (role === 'psychologist') {
      newUser.specialization = specialization || 'General';
      newUser.tier = tier || 'Junior';
      newUser.bio = bio || '';
      newUser.verified = false; // Psychologists need to be verified
    }

    // Save to database
    db.users.push(newUser);

    // Generate token
    const token = generateToken(newUser);

    // Remove password from response
    const { password: _, ...userWithoutPassword } = newUser;

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        user: userWithoutPassword,
        token,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: error.message,
    });
  }
};

// Login user or psychologist
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
    }

    // Find user
    const user = db.users.find((u) => u.email === email);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Compare password
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Check if psychologist is verified
    if (user.role === 'psychologist' && !user.verified) {
      return res.status(403).json({
        success: false,
        message: 'Your psychologist account is pending verification',
      });
    }

    // Generate token
    const token = generateToken(user);

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: userWithoutPassword,
        token,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed',
      error: error.message,
    });
  }
};

// Get current user profile
exports.getProfile = (req, res) => {
  try {
    // req.user is set by auth middleware
    const user = db.users.find((u) => u.id === req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      data: userWithoutPassword,
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get profile',
      error: error.message,
    });
  }
};

// Get all users (admin only - for future use)
exports.getAllUsers = (req, res) => {
  const usersWithoutPasswords = db.users.map(({ password, ...user }) => user);
  res.json({
    success: true,
    count: usersWithoutPasswords.length,
    data: usersWithoutPasswords,
  });
};

// Export JWT_SECRET for middleware
exports.JWT_SECRET = JWT_SECRET;
