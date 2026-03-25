import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Background from '../components/Background';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    companyName: '',
    username: '',
    phone: '',
    email: '',
    place: '',
    scope: 'Web Development',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.companyName) tempErrors.companyName = 'Required';
    if (!formData.username) tempErrors.username = 'Required';
    if (!formData.phone) tempErrors.phone = 'Required';
    if (!formData.email) tempErrors.email = 'Required';
    if (!formData.place) tempErrors.place = 'Required';
    if (!formData.password) tempErrors.password = 'Required';
    if (formData.password !== formData.confirmPassword) tempErrors.confirmPassword = 'Passwords do not match';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const newUser = {
        name: formData.username,
        username: formData.username,
        email: formData.email,
        company: formData.companyName,
        phone: formData.phone,
        place: formData.place,
        scope: formData.scope
      };
      register(newUser);
      navigate('/dashboard');
    }
  };

  return (
    <div className="relative min-h-screen overflow-y-auto py-8 md:py-12">
      <Background />
      <div className="container mx-auto px-4 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-6 sm:p-8 my-6"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-6">Create Account</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Company Name */}
            <div>
              <label className="block text-white/80 text-sm mb-1">Company Name</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white text-base focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
              {errors.companyName && <p className="text-red-300 text-xs mt-1">{errors.companyName}</p>}
            </div>

            {/* Username */}
            <div>
              <label className="block text-white/80 text-sm mb-1">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white text-base focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
              {errors.username && <p className="text-red-300 text-xs mt-1">{errors.username}</p>}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-white/80 text-sm mb-1">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white text-base focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
              {errors.phone && <p className="text-red-300 text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-white/80 text-sm mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white text-base focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
              {errors.email && <p className="text-red-300 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Place */}
            <div>
              <label className="block text-white/80 text-sm mb-1">Place</label>
              <input
                type="text"
                name="place"
                value={formData.place}
                onChange={handleChange}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white text-base focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
              {errors.place && <p className="text-red-300 text-xs mt-1">{errors.place}</p>}
            </div>

            {/* Scope */}
            <div>
              <label className="block text-white/80 text-sm mb-1">Scope</label>
              <select
                name="scope"
                value={formData.scope}
                onChange={handleChange}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white text-base focus:outline-none focus:ring-2 focus:ring-purple-400"
              >
                <option className="bg-gray-800">Web Development</option>
                <option className="bg-gray-800">Marketing</option>
                <option className="bg-gray-800">Design</option>
                <option className="bg-gray-800">Other</option>
              </select>
            </div>

            {/* Password */}
            <div>
              <label className="block text-white/80 text-sm mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white text-base focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
              {errors.password && <p className="text-red-300 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-white/80 text-sm mb-1">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full bg-white/20 border border-white/30 rounded-xl px-4 py-3 text-white text-base focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
              {errors.confirmPassword && <p className="text-red-300 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 rounded-xl transition-all shadow-lg hover:scale-105 active:scale-95"
            >
              Register & Continue
            </button>
          </form>
          <p className="text-center text-white/70 mt-5 text-sm sm:text-base">
            Already have an account?{' '}
            <a href="/login" className="text-purple-200 hover:text-white transition">
              Login
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
