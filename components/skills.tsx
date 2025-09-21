import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Smartphone,
  Database,
  Globe,
  PenTool as Tool,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Server, Cloud, Cpu, Key } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Front-End",
      icon: Globe,
      color: "from-blue-500 to-cyan-500",
      skills: [
        "React.js",
        "Next.js",
        "HTML",
        "CSS",
        "JavaScript",
        "MUI",
        "Bootstrap",
        "Tailwind CSS",
      ],
    },
    {
      title: "Back-End",
      icon: Server,
      color: "from-green-500 to-emerald-500",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "GraphQL",
        "Microservices",
      ],
    },
    {
      title: "App Development",
      icon: Smartphone,
      color: "from-purple-500 to-pink-500",
      skills: [
        "React Native",
        "iOS Development",
        "Android Development",
        "Cross-platform",
      ],
    },
    {
      title: "Database",
      icon: Database,
      color: "from-orange-500 to-red-500",
      skills: ["MongoDB", "MySQL", "PostgreSQL", "Firebase", "Redis"],
    },
    {
      title: "Languages",
      icon: Code,
      color: "from-indigo-500 to-purple-500",
      skills: ["JavaScript", "TypeScript", "Python", "Java", "C++"],
    },
    {
      title: "Others",
      icon: Tool,
      color: "from-teal-500 to-blue-500",
      skills: [
        "Git/GitHub",
        "Firebase",
        "Google WorkSpace",
        "Firebase Studio",
        "Docker",
        "AWS",
      ],
    },
  ];

  const techStack = [
    { name: "Docker", icon: <Server className="w-4 h-4" /> },
    { name: "Kubernetes", icon: <Server className="w-4 h-4" /> },
    { name: "AWS", icon: <Cloud className="w-4 h-4" /> },
    { name: "Machine Learning", icon: <Cpu className="w-4 h-4" /> },
    { name: "Blockchain", icon: <Key className="w-4 h-4" /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const skillVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-br from-gray-900 via-primary-900 to-secondary-900 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M20%2020c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10zm10%200c0-5.5-4.5-10-10-10s-10%204.5-10%2010%204.5%2010%2010%2010%2010-4.5%2010-10z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] animate-pulse-slow"></div>

        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-20 left-10 w-64 h-64 bg-gradient-to-r from-secondary-500/10 to-primary-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Technical <span className="text-primary-400">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A comprehensive overview of my technical expertise and the
              technologies I work with.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:border-primary-400/50 transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <div
                    className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mr-4`}
                  >
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {category.title}
                  </h3>
                </div>

                <motion.div
                  variants={containerVariants}
                  className="flex flex-wrap gap-2"
                >
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      variants={skillVariants}
                      whileHover={{ scale: 1.1, rotate: 2 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-3 py-2 bg-white/20 backdrop-blur-sm text-white text-sm rounded-lg font-medium border border-white/30 hover:border-primary-400/50 hover:bg-primary-500/20 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Certifications Section */}
          <motion.div variants={itemVariants} className="mt-16">
            {/* <h3 className="text-2xl font-bold mb-4 gradient-text">
              Always Learning
            </h3> */}
            {/* <div className="grid md:grid-cols-3 gap-6">
              {[
                "RHCSA (RedHat Certified System Administrator) by RedHat",
                "MongoDB Certification",
                "Full-Stack Developer Internship Training - Numeric Infosystem Pvt. Ltd.",
              ].map((cert, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:border-primary-400/50 transition-all duration-300"
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center mb-4">
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      ⭐
                    </motion.div>
                  </div>
                  <p className="text-white font-medium leading-relaxed">
                    {cert}
                  </p>
                </motion.div>
              ))}
            </div> */}
            {/* Additional Info */}
            <motion.div variants={itemVariants} className="mt-16 text-center" >
              <Card className="bg-gradient-to-r from-primary/10 to-blue-500/10 border-primary/20">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4 gradient-text">
                    <motion.span
                      className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mr-1"
                      animate={{ rotate: [0, 360] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      ⭐
                    </motion.span>
                    Always Learning
                  </h3>
                  <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
                    Technology evolves rapidly, and I'm committed to continuous
                    learning. Currently exploring advanced React patterns, cloud
                    architecture, and AI integration to stay at the forefront of
                    modern development practices.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 mt-6">
                    {techStack.map((tech, index) => (
                      <motion.div
                        key={tech.name}
                        initial={{ y: 0 }}
                        // animate={{ y: [0, -5, 0] }} // move up 5px, down to 0
                        transition={{
                          duration: 3 + index * 0.3, // stagger slightly
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Badge
                          variant="secondary"
                          className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-primary hover:text-white transition-colors duration-200"
                        >
                          {tech.icon}
                          {tech.name} (Learning)
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
