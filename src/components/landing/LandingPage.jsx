import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FaRegLightbulb, FaMagic, FaRocket, FaRegClock, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import { HiOutlineTemplate, HiOutlineDocumentText } from 'react-icons/hi';
import { BsGoogle } from 'react-icons/bs';
import { useAuth } from '../../contexts/AuthContext';

const features = [
  {
    icon: <FaMagic className="h-8 w-8 text-white" />,
    title: 'Personalized Resume Guidance',
    description: 'Get personalized guidance and examples to craft a standout resume for any job.',
    color: 'from-blue-600 to-indigo-600',
    delay: 0.2
  },
  {
    icon: <HiOutlineTemplate className="h-8 w-8 text-white" />,
    title: 'Professional Templates',
    description: 'Choose from a variety of ATS-friendly templates designed by HR professionals.',
    color: 'from-indigo-600 to-purple-600',
    delay: 0.4
  },
  {
    icon: <FaRegClock className="h-8 w-8 text-white" />,
    title: 'Real-time Preview',
    description: 'See changes instantly as you edit, ensuring your resume looks perfect before export.',
    color: 'from-purple-600 to-pink-600',
    delay: 0.6
  },
  {
    icon: <FaRocket className="h-8 w-8 text-white" />,
    title: 'Quick Export',
    description: 'Export your resume in multiple formats including PDF and Word, ready for submission.',
    color: 'from-pink-600 to-rose-600',
    delay: 0.8
  }
];

const testimonials = [
  {
    name: 'Akash Singh',
    role: 'Frontend Developer',
    content: 'CVsnap made my resume look professional and helped me get more interview calls!',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    color: 'from-blue-600 to-indigo-600',
    delay: 0.2
  },
  {
    name: 'Prakher Praveen',
    role: 'Data Scientist',
    content: 'The templates and export options are fantastic. Highly recommended!',
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
    color: 'from-indigo-600 to-purple-600',
    delay: 0.4
  },
  {
    name: 'Vijay Kumar Yadav',
    role: 'Project Manager',
    content: 'Easy to use and very effective for job applications.',
    image: 'https://randomuser.me/api/portraits/men/65.jpg',
    color: 'from-purple-600 to-pink-600',
    delay: 0.6
  },
  {
    name: 'Pranav Rajput',
    role: 'Software Engineer',
    content: 'I loved the real-time preview and customization options!',
    image: 'https://randomuser.me/api/portraits/men/77.jpg',
    color: 'from-pink-600 to-rose-600',
    delay: 0.8
  }
];

export default function LandingPage() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  return (
    <div className="bg-white">
      {/* Navigation Bar */}
      <nav className="w-full flex items-center justify-between px-8 py-4 bg-white shadow-sm">
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">CVsnap</span>
        </div>
        <div className="flex items-center space-x-6">
          {!currentUser ? (
            <>
              <Link to="/login" className="text-gray-700 hover:text-blue-600 font-medium">Login</Link>
              <Link to="/signup" className="px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">My Account</Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium">Dashboard</Link>
              <button onClick={handleLogout} className="px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">Logout</button>
            </>
          )}
        </div>
      </nav>
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50" />
        </div>
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <motion.div 
                className="sm:text-center lg:text-left"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block">Create Your Perfect</span>
                  <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Resume
                  </span>
                </h1>
                <p className="mt-3 text-base text-gray-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Craft professional resumes in minutes with our AI-powered builder. 
                  Stand out from the crowd with modern templates and expert suggestions.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <motion.div
                    className="rounded-md shadow"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to="/signup"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10"
                    >
                      Get Started Free
                    </Link>
                  </motion.div>
                  <motion.div
                    className="mt-3 sm:mt-0 sm:ml-3"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to="/login"
                      className="w-full flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                    >
                      Sign In
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <motion.img
            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2850&q=80"
            alt="Person working on resume"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Everything you need to land your dream job
            </p>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
              Our AI-powered platform helps you create professional resumes that get noticed.
            </p>
          </motion.div>

          <div className="mt-20">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: feature.delay }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-2xl opacity-90 transform -rotate-2 scale-105 transition-transform group-hover:rotate-0 group-hover:scale-110`} />
                  <div className="relative p-8 bg-white rounded-2xl shadow-xl transform rotate-2 group hover:rotate-0 transition-transform">
                    <div className="flex items-center justify-between">
                      <div className={`inline-flex items-center justify-center p-3 bg-gradient-to-r ${feature.color} rounded-xl shadow-lg`}>
                        {feature.icon}
                      </div>
                      <motion.div
                        className="h-1 w-24 bg-gradient-to-r from-transparent to-blue-600 rounded"
                        initial={{ width: 0 }}
                        animate={{ width: 96 }}
                        transition={{ duration: 1, delay: feature.delay + 0.3 }}
                      />
                    </div>
                    <h3 className="mt-6 text-2xl font-bold text-gray-900 tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="mt-4 text-lg text-gray-600">
                      {feature.description}
                    </p>
                    <div className="mt-6 flex items-center space-x-4">
                      <div className="flex-1">
                        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full bg-gradient-to-r ${feature.color}`}
                            initial={{ width: '0%' }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 1.5, delay: feature.delay + 0.5 }}
                          />
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-600">100%</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Testimonials</h2>
            <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Trusted by professionals worldwide
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: testimonial.delay }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden"
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <img
                      className="h-12 w-12 rounded-full"
                      src={testimonial.image}
                      alt={testimonial.name}
                    />
                    <div className="ml-4">
                      <h4 className="text-lg font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">"{testimonial.content}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-gray-500">
              <FaLinkedin className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-500">
              <FaGithub className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-500">
              <FaTwitter className="h-6 w-6" />
            </a>
          </div>
          <p className="mt-8 text-center text-base text-gray-400">
            © 2024 CVsnap. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
