# 🏫 School Management System

A full-stack web application for managing school information with image uploads. Built with **Express.js**, **Prisma**, **MySQL** on the backend and **React**, **Vite**, **Tailwind CSS** on the frontend.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Contributing](#contributing)

## ✨ Features

- **Add Schools**: Form with validation to add new schools with image upload
- **View Schools**: Responsive grid layout displaying all schools
- **Image Management**: Upload and display school images
- **Form Validation**: Client-side validation using Zod and React Hook Form
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Database Integration**: MySQL database with Prisma ORM
- **Real-time Feedback**: Loading states, success/error messages

## 🛠️ Tech Stack

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Prisma** - Database ORM
- **MySQL** - Database
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing

### Frontend

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Axios** - HTTP client
- **React Router DOM** - Client-side routing

## 📁 Project Structure

```
Assignment/
├── backend/                 # Express.js API server
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── migrations/     # Database migrations
│   ├── schoolImages/       # Uploaded images storage
│   ├── index.js            # Main server file
│   ├── package.json
│   └── .env               # Environment variables
│
├── frontend/               # React application
│   ├── src/
│   │   ├── pages/
│   │   │   ├── AddSchool.jsx    # Add school form
│   │   │   └── ShowSchools.jsx  # Schools grid display
│   │   ├── App.jsx         # Main app with routing
│   │   └── index.css       # Tailwind CSS imports
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md
```

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v8 or higher)
- **MySQL** (v8 or higher)
- **Git**

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd Assignment
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create MySQL database
# Make sure MySQL is running and create a database named 'school'

# Configure environment variables
# Create .env file and add your database connection:
DATABASE_URL="mysql://your_username:your_password@localhost:3306/school"

# Run database migrations
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install
```

## 🏃‍♂️ Running the Application

### Start Backend Server (Port 3000)

```bash
# From backend directory
cd backend
npm run dev
```

The backend server will start at: **http://localhost:3000**

### Start Frontend Development Server (Port 5173)

```bash
# From frontend directory (in a new terminal)
cd frontend
npm run dev
```

The frontend application will start at: **http://localhost:5173**

## 🌐 API Endpoints

The backend API runs on **http://localhost:3000** and provides the following endpoints:

| Method | Endpoint                  | Description                             |
| ------ | ------------------------- | --------------------------------------- |
| `GET`  | `/`                       | Welcome message and API info            |
| `GET`  | `/health`                 | Health check endpoint                   |
| `POST` | `/schools`                | Create a new school (with image upload) |
| `GET`  | `/schools`                | Get all schools                         |
| `GET`  | `/schoolImages/:filename` | Serve uploaded images                   |

### Example API Usage

#### Create a School

```bash
POST http://localhost:3000/schools
Content-Type: multipart/form-data

Form Data:
- name: "ABC School"
- address: "123 Main Street"
- city: "Mumbai"
- state: "Maharashtra"
- contact: "9876543210"
- email_id: "contact@abcschool.com"
- image: [file upload]
```

#### Get All Schools

```bash
GET http://localhost:3000/schools
```

## 🔧 Environment Variables

Create a `.env` file in the backend directory:

```env
# Database connection
DATABASE_URL="mysql://username:password@localhost:3306/school"

# Server port (optional, defaults to 3000)
PORT=3000
```

## 📸 Features Overview

### 🏠 Home Page

- Welcome screen with navigation to main features
- Clean, professional design with feature highlights

### ➕ Add School Page

- **Form validation** with real-time error messages
- **Image upload** with preview functionality
- **Loading states** with "Saving..." indicator
- **Success/error feedback** after submission

### 📚 View Schools Page

- **Responsive grid layout** (1-5 columns based on screen size)
- **School cards** with images, details, and contact info
- **Statistics** showing total schools, states, and cities
- **Loading and error states**

## 🎨 Styling Features

- **Tailwind CSS** for utility-first styling
- **Responsive design** for all screen sizes
- **Smooth animations** and hover effects
- **Professional color scheme** and typography
- **Loading spinners** and state indicators

## 🔒 Form Validation

- **Name**: 2-100 characters required
- **Address**: 5-200 characters required
- **City/State**: 2-50 characters required
- **Contact**: Valid 10-digit Indian mobile number
- **Email**: Valid email format required
- **Image**: Required, max 5MB, jpg/jpeg/png/webp only

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Error**

   - Ensure MySQL is running
   - Check DATABASE_URL in .env file
   - Verify database exists

2. **Image Upload Issues**

   - Check if `schoolImages` folder exists in backend
   - Verify file size is under 5MB
   - Ensure file format is supported

3. **CORS Errors**
   - Make sure backend is running on port 3000
   - Frontend should run on port 5173

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with modern web technologies
- Responsive design principles
- Clean code architecture
- User-friendly interface design

---

**Happy Coding! 🚀**

For any questions or issues, please create an issue in the repository.
