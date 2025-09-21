"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TypeAnimation } from "react-type-animation";
import Link from "next/link";
import DeveloperIllustration from "./ui/develop";
import { ChevronDown, Download, MapPin, Phone, Mail } from "lucide-react";
import { HEROSUMMARY, JOBPROFILETILE } from "@/lib/constant";
import { useEffect, useState } from "react";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const itemVariants2 = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HEROSUMMARY.length);
    }, 5000); // switch every 5s
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900"
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] animate-pulse-slow"></div>

        {/* Floating Elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 left-10 w-20 h-20 bg-primary-400/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-40 right-20 w-32 h-32 bg-secondary-400/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            y: [0, -15, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-40 left-1/4 w-16 h-16 bg-primary-300/20 rounded-full blur-xl"
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20 flex items-center min-h-screen">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-4xl mx-auto text-center text-white"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 bg-primary-500/20 backdrop-blur-sm rounded-full text-primary-200 text-sm font-medium border border-primary-400/30">
              <motion.span
                animate={{ rotate: [0, 20, -10, 20, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatDelay: 1,
                  ease: "easeInOut",
                }}
                className="inline-block origin-bottom-right mr-1"
              >
                👋
              </motion.span>
              Welcome to my portfolio
            </span>
          </motion.div>

          <motion.div variants={itemVariants2} className="mb-1">
            <motion.h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-white"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              Hi, I'm <span className="gradient-text">Chirag Soni</span>
            </motion.h1>

            <div className="text-2xl sm:text-3xl lg:text-4xl font-medium text-gray-200 h-20">
              <TypeAnimation
                sequence={JOBPROFILETILE}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="gradient-text"
              />
            </div>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-primary-100 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            <TypeAnimation
              sequence={HEROSUMMARY}
              wrapper="span"
              speed={60}
              repeat={Infinity}
            />
          </motion.p>

          {/* <motion.p className="text-lg md:text-xl text-primary-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            <AnimatePresence mode="wait">
              <motion.span
                key={index}
                initial={animation.initial}
                animate={animation.animate}
                exit={animation.exit}
                transition={animation.transition}
                className="inline-block"
              >
                {text}
              </motion.span>
            </AnimatePresence>
          </motion.p> */}

          {/* <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={HEROSUMMARY[index].animation.initial}
              animate={HEROSUMMARY[index].animation.animate}
              exit={HEROSUMMARY[index].animation.exit}
              transition={HEROSUMMARY[index].animation.transition}
              className="text-lg md:text-xl text-primary-100 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              <TypeAnimation
                sequence={[HEROSUMMARY[index].text, 10000]}
                speed={80}
                wrapper="span"
                repeat={0}
              />
            </motion.div>
          </AnimatePresence> */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Get In Touch
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-transparent border-2 border-primary-400 text-primary-200 hover:bg-primary-400 hover:text-white font-semibold rounded-full transition-all duration-300 flex items-center gap-2"
            >
              <Download size={20} />
              Download CV
            </motion.button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex justify-center space-x-8"
          >
            {[
              { label: "Years Experience", value: "2+" },
              { label: "Projects Completed", value: "15+" },
              { label: "Technologies", value: "10+" },
              { label: "Happy Clients", value: "5+" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.1 }}
                className="text-center"
              >
                <div className="text-2xl md:text-3xl font-bold text-primary-300 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-200">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      {/* <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center text-primary-300 cursor-pointer"
          onClick={() =>
            document
              .querySelector("#about")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <ChevronDown size={24} />
        </motion.div>
      </motion.div> */}
    </section>
  );
};

export default Hero;
