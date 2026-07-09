import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/authSlice';
import { FiLogOut, FiUser, FiHeart } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link 
            to="/" 
            className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 tracking-tight hover:opacity-90 transition"
          >
            SmartServe
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6 text-gray-700 dark:text-gray-300 font-medium">
            <Link 
              to="/services" 
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              Services
            </Link>
            
            {user ? (
              <>
                <Link 
                  to="/profile" 
                  className="flex items-center gap-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <FiUser className="text-lg" /> 
                  <span className="hidden sm:inline">{user.name}</span>
                </Link>

                <Link 
                  to="/favorites" 
                  className="flex items-center hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <FiHeart className="text-lg" />
                </Link>

                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-500 hover:text-red-600 transition-colors font-medium"
                >
                  <FiLogOut className="text-lg" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-indigo-600 text-white px-5 py-2 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
                >
                  Register
                </Link>
              </>
            )}

            {/* Theme Toggle */}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
