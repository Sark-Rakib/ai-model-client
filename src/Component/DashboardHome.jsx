import React from "react";
import { motion } from "framer-motion";
import {
  AiOutlineUser,
  AiOutlineDatabase,
  AiOutlineRobot,
} from "react-icons/ai";

export default function DashboardHome() {
  const stats = [
    { id: 1, name: "Models", value: 128, icon: <AiOutlineRobot /> },
    { id: 2, name: "Users", value: 542, icon: <AiOutlineUser /> },
    { id: 3, name: "Requests", value: 876, icon: <AiOutlineDatabase /> },
  ];

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-8 text-center"
      >
        <h1 className="text-4xl font-bold mb-2">
          Welcome to AI Model Dashboard
        </h1>
        <p className="text-gray-300 text-lg">
          Manage your models, users, and requests seamlessly
        </p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: stat.id * 0.2 }}
            className="flex items-center space-x-4 bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition"
          >
            <div className="text-4xl text-purple-400">{stat.icon}</div>
            <div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-gray-400">{stat.name}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Optional Loader */}
      <div className="mt-12 flex justify-center items-center">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-purple-500 border-opacity-50 animate-spin"></div>
          <div className="absolute inset-3 rounded-full border-4 border-pink-500 border-opacity-70 animate-spin-reverse"></div>
        </div>
      </div>
    </div>
  );
}
