import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import AddSchool from './pages/AddSchool';
import ShowSchools from './pages/ShowSchools';
import './App.css';

// Navbar Component
const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">🏫</span>
              <span className="ml-2 text-xl font-semibold text-gray-800">
                School Management
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link
                to="/showSchools"
                className={`px-3 py-2 rounded-md text-sm font-medium transition duration-200 ${
                  isActive('/showSchools')
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                View Schools
              </Link>
              <Link
                to="/addSchool"
                className={`px-3 py-2 rounded-md text-sm font-medium transition duration-200 ${
                  isActive('/addSchool')
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                Add School
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <div className="flex space-x-2">
              <Link
                to="/showSchools"
                className={`px-2 py-1 rounded text-xs font-medium transition duration-200 ${
                  isActive('/showSchools')
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                View
              </Link>
              <Link
                to="/addSchool"
                className={`px-2 py-1 rounded text-xs font-medium transition duration-200 ${
                  isActive('/addSchool')
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Add
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Home Component
const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-4xl mx-auto text-center px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-6xl mb-6">🏫</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            School Management System
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Manage and showcase educational institutions with ease
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <Link
              to="/showSchools"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 flex items-center justify-center space-x-2"
            >
              <span>📚</span>
              <span>View All Schools</span>
            </Link>
            
            <Link
              to="/addSchool"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 flex items-center justify-center space-x-2"
            >
              <span>➕</span>
              <span>Add New School</span>
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="font-semibold text-blue-600 mb-1">✨ Easy Management</div>
              <div>Add and manage school information effortlessly</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="font-semibold text-green-600 mb-1">🖼️ Image Support</div>
              <div>Upload and display school images beautifully</div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="font-semibold text-purple-600 mb-1">📱 Responsive</div>
              <div>Works perfectly on all devices and screen sizes</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/addSchool" element={<AddSchool />} />
          <Route path="/showSchools" element={<ShowSchools />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
