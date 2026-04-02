import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar glass">
      <div className="container flex justify-between">
        <Link to="/" className="brand flex gap-12">
          <span className="brand-name">LeadTasks</span>
        </Link>
        <div className="nav-links flex gap-24">
          {user ? (
            <>
              <div className="user-profile flex gap-12">
                <User size={18} />
                <span className="user-name">{user.name}</span>
              </div>
              <button onClick={handleLogout} className="btn-logout flex gap-12">
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
      <style>{`
        .navbar {
          padding: 16px 0;
          margin-bottom: 32px;
          border-radius: 0 0 24px 24px;
        }
        .brand { font-size: 1.5rem; font-weight: 700; font-family: 'Outfit', sans-serif; color: var(--text-primary); }
        .nav-link { color: var(--text-secondary); transition: var(--transition); }
        .nav-link:hover { color: var(--text-primary); }
        .btn-primary { 
          background: var(--primary-color); 
          color: white; 
          padding: 8px 20px; 
          border-radius: 10px; 
          font-weight: 500;
        }
        .btn-primary:hover { background: var(--primary-hover); }
        .user-name { font-weight: 500; color: var(--text-primary); }
        .btn-logout { background: transparent; color: var(--accent-high); font-weight: 500; transition: var(--transition); cursor: pointer; }
        .btn-logout:hover { opacity: 0.8; }
      `}</style>
    </nav>
  );
};

export default Navbar;
