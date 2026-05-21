import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { LayoutDashboard, FolderKanban, LogOut, ReceiptText, Users, Menu, X, Moon, Sun } from 'lucide-react';
import Button from '../common/Button';

const Sidebar = () => {
  const { logout, dbUser } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Projects', path: '/projects', icon: <FolderKanban size={20} /> },
    { name: 'Materials', path: '/materials', icon: <ReceiptText size={20} /> },
  ];

  if (dbUser?.role === 'engineer') {
    navItems.push({ name: 'Manage Users', path: '/manage-users', icon: <Users size={20} /> });
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 hover:bg-gray-200 dark:hover:bg-dark-surface rounded-lg"
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:relative w-64 min-h-screen bg-corp-blue-600 dark:bg-dark-surface text-white flex flex-col p-4 shadow-xl 
        transition-all duration-300 z-40
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8 mt-4 px-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-corp-accent-blue to-corp-accent-teal flex items-center justify-center font-bold text-white shadow-lg">
            MW
          </div>
          <h1 className="text-xl font-bold tracking-tight">MyWorkPlace</h1>
        </div>
        
        {/* User Info */}
        <div className="px-2 mb-6 pb-6 border-b border-corp-blue-500 dark:border-dark-border">
          <p className="text-xs text-corp-blue-200 dark:text-gray-400 uppercase tracking-widest mb-2 font-semibold">
            Account
          </p>
          <p className="font-semibold text-white">{dbUser?.name || 'User'}</p>
          <p className="text-xs text-corp-blue-100 dark:text-gray-400 mt-1 capitalize">
            {dbUser?.role === 'engineer' ? '👨‍💼 Engineer' : '👤 Site Manager'}
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-corp-accent-blue shadow-lg text-white' 
                    : 'text-corp-blue-100 dark:text-gray-300 hover:bg-corp-blue-700 dark:hover:bg-dark-border'
                }`
              }
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Theme & Logout */}
        <div className="space-y-2 pt-4 border-t border-corp-blue-500 dark:border-dark-border">
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-corp-blue-100 dark:text-gray-300 hover:bg-corp-blue-700 dark:hover:bg-dark-border"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
            <span className="font-medium text-sm">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          <Button 
            variant="danger" 
            className="w-full justify-start gap-3 bg-red-500/20 hover:bg-red-500/30 text-red-300 border-none shadow-none"
            onClick={handleLogout}
          >
            <LogOut size={20} />
            <span>Log Out</span>
          </Button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;

