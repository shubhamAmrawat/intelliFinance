import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { usePortfolio } from '../../context/PortfolioContext';
import { Sun, Moon, Menu, X, TrendingUp, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { getPortfolioSummary } = usePortfolio();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Compare FDs', href: '/compare-fd' },
    { name: 'Compare RDs', href: '/compare-rd' },
    { name: 'Invest Natively', href: '/invest-natively' },
    { name: 'Calculators', href: '/calculators' },
    { name: 'Dashboard', href: '/dashboard' },
  ];

  const isActive = (path: string) => location.pathname === path;

  // Calculate net worth (savings account cash + active investments)
  const portfolioValue = getPortfolioSummary().totalCurrentValue;
  const netWorth = (user ? user.savingsBalance : 0) + portfolioValue;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-100/60 dark:border-neutral-900/60 bg-white/70 dark:bg-neutral-950/70 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-950 dark:bg-neutral-100 text-white dark:text-neutral-950 shadow-sm">
              <TrendingUp className="h-5 w-5" />
            </div>
            <span className="text-base font-bold tracking-tight text-neutral-900 dark:text-white">
              IntelliFinance
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  isActive(item.href)
                    ? 'text-neutral-950 dark:text-white'
                    : 'text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200'
                }`}
              >
                {item.name}
                {isActive(item.href) && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-neutral-950 dark:bg-neutral-50 rounded-full"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            {/* Simulated Live User Account Pill or Sign In Button */}
            {user ? (
              <div className="flex items-center space-x-2.5">
                <Link
                  to="/dashboard"
                  className="flex items-center space-x-2 border border-neutral-200 dark:border-neutral-800 rounded-full py-1 pl-2 pr-3 bg-neutral-50 hover:bg-neutral-100 dark:bg-neutral-900 dark:hover:bg-neutral-850 transition-colors"
                >
                  <div className="h-5 w-5 rounded-full bg-neutral-950 dark:bg-neutral-100 text-white dark:text-neutral-950 flex items-center justify-center text-[10px] font-bold uppercase">
                    {user.avatar}
                  </div>
                  <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                    ₹{netWorth.toLocaleString('en-IN')}
                  </span>
                </Link>
                <button
                  onClick={logout}
                  title="Sign Out"
                  className="p-2 rounded-lg text-neutral-400 hover:text-rose-600 dark:text-neutral-500 dark:hover:text-rose-400 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                >
                  <LogOut className="h-4.5 w-4.5" />
                </button>
              </div>
            ) : (
              <Link to="/login">
                <button className="inline-flex items-center justify-center font-semibold rounded-lg transition-colors focus:outline-none bg-neutral-900 hover:bg-neutral-850 text-white dark:bg-neutral-100 dark:hover:bg-neutral-200 dark:text-neutral-900 text-xs px-3.5 py-1.5 cursor-pointer">
                  Login / Signup
                </button>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-neutral-100 dark:border-neutral-900 bg-white dark:bg-neutral-950 overflow-hidden"
          >
            <div className="space-y-1 px-4 py-3 pb-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-md px-3 py-2 text-base font-medium transition-colors ${
                    isActive(item.href)
                      ? 'bg-neutral-100 text-neutral-950 dark:bg-neutral-900 dark:text-white'
                      : 'text-neutral-500 hover:bg-neutral-55 dark:text-neutral-400 dark:hover:bg-neutral-900'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              
              {user ? (
                <div className="border-t border-neutral-100 dark:border-neutral-900 pt-3 mt-3 px-3 flex items-center justify-between">
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-3 py-1"
                  >
                    <div className="h-7 w-7 rounded-full bg-neutral-950 dark:bg-neutral-100 text-white dark:text-neutral-950 flex items-center justify-center text-xs font-bold uppercase">
                      {user.avatar}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-neutral-900 dark:text-white">{user.name}</div>
                      <div className="text-[10px] text-neutral-500">Balance: ₹{netWorth.toLocaleString('en-IN')}</div>
                    </div>
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="text-[10px] font-bold text-rose-600 hover:text-rose-700 cursor-pointer"
                  >
                    Log Out
                  </button>
                </div>
              ) : (
                <div className="border-t border-neutral-100 dark:border-neutral-900 pt-3 mt-3 px-3">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full"
                  >
                    <button className="w-full inline-flex items-center justify-center font-bold rounded-lg transition-colors focus:outline-none bg-neutral-900 hover:bg-neutral-850 text-white dark:bg-neutral-100 dark:hover:bg-neutral-200 dark:text-neutral-900 text-sm py-2 cursor-pointer">
                      Login / Signup
                    </button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
