
import React from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, Upload, BarChart3, ClipboardCheck } from "lucide-react";

import UploadPage from "./pages/Upload";
import Dashboard from "./pages/Dashboard";
import Review from "./pages/Review";
import Students from "./pages/Students";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        {/* Navbar */}
        <motion.nav 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center justify-between bg-indigo-600 px-6 py-4 shadow-lg"
        >
          <h1 className="text-white font-bold text-xl">EduScan AI</h1>
          <div className="flex gap-6 text-white">
            <Link className="flex items-center gap-2 hover:text-yellow-300" to="/students"><Users size={18}/>Students</Link>
            <Link className="flex items-center gap-2 hover:text-yellow-300" to="/upload"><Upload size={18}/>Upload</Link>
            <Link className="flex items-center gap-2 hover:text-yellow-300" to="/review"><ClipboardCheck size={18}/>Review</Link>
            <Link className="flex items-center gap-2 hover:text-yellow-300" to="/dashboard"><BarChart3 size={18}/>Dashboard</Link>
          </div>
        </motion.nav>

        {/* Content */}
        <main className="flex-1 p-8">
          <Routes>
            <Route path="/" element={<Navigate to="/students" replace />} />
            <Route path="/students" element={<Students />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/review" element={<Review />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-200 text-center p-3 text-sm">
          © {new Date().getFullYear()} EduScan AI • Hackathon Demo
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;