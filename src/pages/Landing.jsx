// src/pages/Landing.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Background from '../components/Background';

const Landing = () => {
  const navigate = useNavigate();

  const handleCardClick = (path) => {
    navigate('/login');
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <Background />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 px-4"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg mb-4 bg-clip-text bg-gradient-to-r from-white to-purple-200">
          Choose Your Path
        </h1>
        <p className="text-xl text-white/80 max-w-2xl mx-auto">
          Unlock your digital future with cutting-edge solutions
        </p>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-8 mt-16 z-10 px-4 w-full max-w-5xl mx-auto">
        {/* Card 1: Web Development - No reusable component, written directly */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
          onClick={() => handleCardClick('web')}
          className="flex-1 cursor-pointer backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 text-center hover:bg-white/20 transition-all duration-300"
        >
          <div className="w-20 h-20 mx-auto bg-gradient-to-tr from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">Web Development</h3>
          <p className="text-white/70">Build stunning websites and modern web apps with latest technologies</p>
        </motion.div>

        {/* Card 2: Marketing - Written directly */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
          onClick={() => handleCardClick('marketing')}
          className="flex-1 cursor-pointer backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-8 text-center hover:bg-white/20 transition-all duration-300"
        >
          <div className="w-20 h-20 mx-auto bg-gradient-to-tr from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">Marketing</h3>
          <p className="text-white/70">Grow your business digitally with data-driven strategies</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Landing;