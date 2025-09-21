import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Target, Heart, Sparkle } from "lucide-react";
import { Badge } from "./ui/badge";

const About = () => {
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
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const education = [
    {
      degree: "Master of Computer Application (MCA)",
      institution: "Madhav Institute of Technology & Science, Gwalior",
      university: "Jiwaji University, Gwalior",
      period: "2021 - 2023",
      icon: GraduationCap,
    },
    {
      degree: "Bachelor of Science (BSc) in Computer Science",
      institution: "Jiwaji University, Gwalior",
      period: "2017 - 2020",
      icon: Award,
    },
  ];

  const highlights = [
    {
      icon: Target,
      title: "Professional Experience",
      description:
        "Currently working as Software Engineer at AdxVenture, developing React Native applications and web solutions.",
      items: false,
    },
    {
      icon: Heart,
      title: "Passion for Technology",
      description:
        "Enthusiastic learner with exposure to multiple programming languages and modern development frameworks.",
      items: false,
    },
    {
      icon: Sparkle,
      title: "Interests",
      description: "",
      items: true,
    },
  ];

  return (
    <section
      id="about"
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
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-full blur-3xl opacity-30"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-20 left-10 w-48 h-48 bg-gradient-to-r from-secondary-100 to-primary-100 rounded-full blur-3xl opacity-30"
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
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-primary-600">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Get to know me better and my journey in software development
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                My Story
              </h3>
              <p className="text-gray-600 leading-relaxed">
                I'm a passionate Full Stack Developer with an MCA degree from
                Madhav Institute of Technology & Science, Gwalior. My journey in
                software development began during my undergraduate studies, and
                I've been continuously learning and growing in this field.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Currently working as a Software Engineer at AdxVenture, I
                specialize in MERN stack development and React Native mobile
                applications. I've had the privilege to work on various exciting
                projects including classified ad platforms, government job
                preparation apps, and news applications.
              </p>
              <p className="text-gray-600 leading-relaxed">
                I believe in writing clean, maintainable code and staying
                updated with the latest technologies. My goal is to create
                impactful applications that solve real-world problems and
                provide excellent user experiences.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                      <highlight.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {highlight.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {highlight.description}
                    </p>
                    {highlight?.items && (
                      <div className="flex flex-wrap gap-3">
                        {[
                          "Web Development",
                          "Mobile Apps",
                          "Open Source",
                          "Cloud Computing",
                          "AI/ML",
                          "DevOps",
                        ].map((interest) => (
                          <motion.div
                            key={interest}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Badge
                              variant="secondary"
                              // className="bg-lime-400"
                              className="cursor-pointer bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center"
                            >
                              {interest}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
