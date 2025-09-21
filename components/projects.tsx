import React from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Github,
  Smartphone,
  Globe,
  Database,
  Zap,
} from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "SERP Suggest Web Master Tools",
      description:
        "Comprehensive SEO and web master tools platform featuring keyword research, Google Business Profile management, and meta audience research capabilities.",
      image:
        "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: [
        "React.js",
        "Node.js",
        "MongoDB",
        "Express.js",
        "SEO APIs",
      ],
      category: "Web Application",
      icon: Globe,
      features: [
        "Keyword Research",
        "Google Business Profile",
        "Meta Audience Research",
        "SEO Analytics",
      ],
    },
    {
      title: "WA BOT - WhatsApp API",
      description:
        "Free WhatsApp API key provider service enabling businesses to integrate WhatsApp messaging capabilities into their applications.",
      image:
        "https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Node.js", "WhatsApp API", "Express.js", "MongoDB"],
      category: "API Service",
      icon: Zap,
      features: [
        "Free API Keys",
        "WhatsApp Integration",
        "Message Automation",
        "Business Solutions",
      ],
    },
    {
      title: "U-Prepare - PWD Department MIS App",
      description:
        "Management Information System for PWD Department streamlining administrative processes and data management.",
      image:
        "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React Native", "Node.js", "MySQL", "Express.js"],
      category: "Mobile App",
      icon: Smartphone,
      features: [
        "Admin Dashboard",
        "Data Management",
        "Report Generation",
        "User Management",
      ],
    },
    {
      title: "Education Masters Postal App",
      description:
        "Government exam preparation application providing comprehensive study materials and practice tests for postal service examinations.",
      image:
        "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React Native", "Firebase", "Node.js", "MongoDB"],
      category: "Mobile App",
      icon: Smartphone,
      features: [
        "Practice Tests",
        "Study Materials",
        "Progress Tracking",
        "Exam Simulation",
      ],
    },
    {
      title: "SERP-Zen AI Tool",
      description:
        "Integrated multiple AI models in one platform for comprehensive SEO and content optimization solutions.",
      image:
        "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: [
        "React.js",
        "AI/ML APIs",
        "Node.js",
        "Python",
        "TensorFlow",
      ],
      category: "AI Platform",
      icon: Database,
      features: [
        "Multiple AI Models",
        "Content Optimization",
        "SEO Analysis",
        "Automated Reports",
      ],
    },
    {
      title: "Venture Limo iOS App",
      description:
        "Chauffeur Management Information System for luxury transportation services with real-time tracking and booking management.",
      image:
        "https://images.pexels.com/photos/3729557/pexels-photo-3729557.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React Native", "iOS", "Node.js", "MongoDB", "GPS APIs"],
      category: "Mobile App",
      icon: Smartphone,
      features: [
        "Real-time Tracking",
        "Booking Management",
        "Driver Management",
        "Payment Integration",
      ],
    },
  ];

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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-40 right-20 w-64 h-64 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-full blur-3xl opacity-40"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-40 left-20 w-48 h-48 bg-gradient-to-r from-secondary-100 to-primary-100 rounded-full blur-3xl opacity-40"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="max-w-7xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Featured <span className="text-primary-600">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A showcase of my recent work, demonstrating expertise in
              full-stack development, mobile applications, and innovative
              solutions.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -10 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <project.icon className="w-5 h-5 text-primary-600" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary-500/90 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">
                      Key Features:
                    </h4>
                    <div className="grid grid-cols-2 gap-1">
                      {project.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-center text-sm text-gray-600"
                        >
                          <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      Technologies:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1 bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xs rounded-full font-medium"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors duration-300"
                    >
                      <ExternalLink size={16} className="mr-2" />
                      View Project
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center justify-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors duration-300"
                    >
                      <Github size={16} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="text-center mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              View All Projects
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
