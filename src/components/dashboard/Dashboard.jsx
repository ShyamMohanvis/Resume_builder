import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaFileAlt, FaEnvelope, FaHistory, FaStar, FaChartLine, FaCog, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
};

const DashboardCard = ({ icon: Icon, title, description, link, gradient }) => (
  <motion.div
    variants={itemVariants}
    whileHover={{ y: -5, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className="relative group"
  >
    <div className={`absolute inset-0 rounded-2xl ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur`} />
    <Link
      to={link}
      className="block p-8 bg-gray-800/50 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl relative z-10 h-full transform transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-6">
        <div className={`p-4 rounded-xl ${gradient}`}>
          <Icon className="h-8 w-8 text-white" />
        </div>
        <motion.div
          className="h-1.5 w-16 bg-gradient-to-r from-transparent to-blue-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: 64 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-300 text-lg">{description}</p>
      <div className="mt-6">
        <span className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors">
          Get Started
          <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </span>
      </div>
    </Link>
  </motion.div>
);

const ProfileCard = ({ user, onLogout }) => (
  <motion.div
    variants={itemVariants}
    className="bg-gray-800/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 p-4">
      <button
        onClick={onLogout}
        className="text-gray-400 hover:text-red-400 transition-colors"
        title="Sign Out"
      >
        <FaSignOutAlt className="h-5 w-5" />
      </button>
    </div>
    <div className="flex items-center space-x-4">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 rounded-xl">
        <FaUser className="h-6 w-6 text-white" />
      </div>
      <div>
        <h3 className="text-xl font-bold text-white">{user?.email?.split('@')[0] || 'User'}</h3>
        <p className="text-gray-400">{user?.email}</p>
      </div>
    </div>
  </motion.div>
);

export default function Dashboard() {
  const { currentUser, logout } = useAuth();

  const dashboardCards = [
    {
      icon: FaFileAlt,
      title: 'Resume Builder',
      description: 'Create and customize your professional resume with our AI-powered tools',
      link: '/resume',
      gradient: 'bg-blue-600'
    }
  ];

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center mb-10">
          <h1 className="text-4xl font-bold text-blue-900 mb-2 tracking-wide">Welcome to Your Dashboard</h1>
          <p className="text-lg text-blue-700 mb-4">Manage your resumes and applications with ease</p>
          <div className="flex items-center gap-4">
            <span className="text-base text-gray-700 font-medium bg-white px-4 py-2 rounded-lg shadow">{currentUser?.email}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition"
            >
              <FaSignOutAlt /> Logout
            </button>
      </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {dashboardCards.map((card, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative group"
            >
              <Link
                to={card.link}
                className="block p-8 bg-white border border-blue-100 rounded-2xl shadow-lg h-full transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="p-4 rounded-xl bg-blue-600">
                    <card.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-3">{card.title}</h3>
                <p className="text-gray-700 text-lg">{card.description}</p>
                <div className="mt-6">
                  <span className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors">
                    Get Started
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
