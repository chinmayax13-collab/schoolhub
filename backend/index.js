const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { PrismaClient } = require('@prisma/client');

const app = express();
const PORT = process.env.PORT || 3000;
const prisma = new PrismaClient();

// Create schoolImages directory if it doesn't exist
const uploadDir = path.join(__dirname, 'schoolImages');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'schoolImages/');
  },
  filename: function (req, file, cb) {
    // Generate unique filename with timestamp
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'school-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: function (req, file, cb) {
    // Accept only image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from schoolImages directory
app.use('/schoolImages', express.static(path.join(__dirname, 'schoolImages')));

// POST /schools - Create a new school with image upload
app.post('/schools', upload.single('image'), async (req, res) => {
  try {
    const { name, address, city, state, contact, email_id } = req.body;
    
    // Validate required fields
    if (!name || !address || !city || !state || !contact || !email_id) {
      return res.status(400).json({ 
        error: 'All fields are required: name, address, city, state, contact, email_id' 
      });
    }

    // Get image path if file was uploaded
    const imagePath = req.file ? `/schoolImages/${req.file.filename}` : '';

    // Save school to database
    const school = await prisma.school.create({
      data: {
        name,
        address,
        city,
        state,
        contact,
        image: imagePath,
        email_id
      }
    });

    res.status(201).json({
      message: 'School created successfully',
      school: school
    });

  } catch (error) {
    console.error('Error creating school:', error);
    res.status(500).json({ 
      error: 'Failed to create school',
      details: error.message 
    });
  }
});

// GET /schools - Fetch all schools
app.get('/schools', async (req, res) => {
  try {
    const schools = await prisma.school.findMany({
      orderBy: {
        id: 'desc' // Latest schools first
      }
    });

    res.json({
      message: 'Schools fetched successfully',
      count: schools.length,
      schools: schools
    });

  } catch (error) {
    console.error('Error fetching schools:', error);
    res.status(500).json({ 
      error: 'Failed to fetch schools',
      details: error.message 
    });
  }
});

// Basic route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to the School Management API!',
    endpoints: {
      'POST /schools': 'Create a new school (with image upload)',
      'GET /schools': 'Get all schools',
      'GET /schoolImages/:filename': 'Access uploaded images'
    }
  });
});

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Maximum size is 5MB.' });
    }
  }
  res.status(500).json({ error: error.message });
});

// Handle 404 routes
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📁 Static files served from: ${uploadDir}`);
  console.log(`🌐 API Base URL: http://localhost:${PORT}`);
});
