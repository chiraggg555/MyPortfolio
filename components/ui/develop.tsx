"use client";

import { motion } from "framer-motion";

const FloatingTag = ({ text, delay, x, y }: { text: string; delay: number; x: number; y: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1, y: [0, -10, 0], x: [0, 5, 0] }}
    transition={{ duration: 3, delay, repeat: Infinity }}
    className="px-4 py-2 rounded-lg shadow-md bg-white text-blue-600 font-semibold border border-blue-200"
    style={{ position: "absolute", top: y, left: x }}
  >
    {text}
  </motion.div>
);

export default function DeveloperIllustration() {
  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-200 overflow-hidden">
      {/* Main Developer Illustration */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative flex flex-col items-center bg-white p-8 rounded-2xl shadow-xl"
      >
        {/* Placeholder Avatar */}
        <motion.div
          className="w-32 h-32 rounded-full bg-gradient-to-tr from-blue-500 to-blue-700 flex items-center justify-center text-white text-5xl font-bold shadow-lg"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          👨‍💻
        </motion.div>

        <h2 className="mt-6 text-xl font-bold text-blue-700">Full Stack Developer</h2>
        <p className="text-gray-500 text-sm text-center mt-2">
          Cloud · System Design · Software Development
        </p>
      </motion.div>

      {/* Floating Tags */}
      <FloatingTag text="React" delay={0.2} x={100} y={80} />
      <FloatingTag text="NodeJS" delay={0.4} x={-120} y={150} />
      <FloatingTag text="AWS" delay={0.6} x={150} y={250} />
      <FloatingTag text="SQL" delay={0.8} x={-150} y={-50} />
      <FloatingTag text="System Design" delay={1.0} x={200} y={-70} />
      <FloatingTag text="Cloud Infrastructure" delay={1.2} x={-200} y={50} />
      <FloatingTag text="Full-Stack" delay={1.4} x={0} y={300} />
    </div>
  );
}
