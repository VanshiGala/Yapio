import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, Settings, User } from "lucide-react";

function Navbar() {
  const { authUser, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login"); // Redirect to login after logout
  };

  return (
    <nav className="bg-white shadow-md border-b border-gray-200">
      <div className=" px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Logo - Always visible */}
          <Link
            to={authUser ? "/" : "/"}
            className="flex items-center space-x-3 group"
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:bg-indigo-700 transition-colors">
              Y
            </div>
            <span className="text-2xl font-bold text-gray-900">Yapio</span>
          </Link>

          {/* Right side - Conditional rendering */}
          {authUser ? (
            <div className="flex items-center space-x-6">
              {/* Profile */}
              <Link
                to="/profile"
                className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 transition-colors"
              >
                <User size={20} />
                <span className="hidden sm:inline font-medium">
                  {authUser.fullName?.split(" ")[0] || "Profile"}
                </span>
              </Link>

              {/* Settings */}
              <Link
                to="/settings"
                className="text-gray-700 hover:text-indigo-600 transition-colors hidden sm:block"
              >
                <Settings size={20} />
              </Link>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors"
              >
                <LogOut size={20} />
                <span className="hidden sm:inline font-medium">Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              {/* Sign In Button */}
              <Link
                to="/login"
                className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
              >
                Sign In
              </Link>

              {/* Sign Up Button */}
              <Link
                to="/sign-up"
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-md transition-all duration-200 hover:shadow-lg"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;