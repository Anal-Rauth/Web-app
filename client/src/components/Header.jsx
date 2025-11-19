import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/dashboard" className="text-xl font-bold text-primary">
          TaskPilot
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-slate-700">
          <Link to="/dashboard" className="hover:text-primary">
            Dashboard
          </Link>
          <Link to="/profile" className="hover:text-primary">
            Profile
          </Link>
          <span className="hidden text-xs text-slate-500 sm:inline">
            {user?.email}
          </span>
          <button
            onClick={handleLogout}
            className="rounded-md bg-primary px-4 py-2 text-white transition hover:bg-blue-600"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
