import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  Building2,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";

const Experience2 = () => {
  const experiences = [
    {
      title: "Software Engineer | MERN Developer",
      company: "AdxVenture - Web/App Development Designing Company",
      location: "Dehradun, Uttarakhand",
      period: "09/2023 - Present",
      type: "Full-time",
      description:
        "Working on React-Native projects and full-stack web applications.",
      projects: [
        "Address Guru Singapore App - Classified and Post Ads",
        "Education Masters - Government Jobs Preparation And Quiz App",
        "DSOM LMS App & DSOM CRM App - Quiz And MCQ Test App",
        "Meri Gram Panchayat App - Uttarakhand 1st Gram Panchayat App",
        "Apna Rajya News, ParvatJan News App, Sayam Sakshya News App",
      ],
      technologies: [
        "React Native",
        "JavaScript",
        "Node.js",
        "MongoDB",
        "Express.js",
      ],
    },
    {
      title: "MERN Stack Intern",
      company: "Numeric InfoSystems Pvt. Ltd, Software Development Company",
      location: "Gwalior, Madhya Pradesh",
      period: "07/2022 - 12/2022",
      type: "Internship",
      description:
        "Worked on live projects and gained hands-on experience in full-stack development.",
      projects: [
        "Canteen Automation System in React JS, Node JS, JavaScript, MUI",
        "GMart - Choose and Buy an Online Grocery Store System",
        "Home Services and Daily Services App in React-Native",
      ],
      technologies: [
        "React.js",
        "Node.js",
        "JavaScript",
        "MUI",
        "MongoDB",
        "React Native",
      ],
    },
    {
      title: "Full | MERN Stack Intern",
      company: "Stallion Archisys Ltd, Software Development Company",
      location: "Ahmedabad, Gujarat",
      period: "01/2023 - 06/2023",
      type: "Internship",
      description:
        "Developed full-stack applications and worked on React-Native projects.",
      projects: [
        "Home Services and Daily Services Platform in React JS, Node JS, JavaScript MySQL",
        "React-Native mobile applications",
      ],
      technologies: [
        "React.js",
        "Node.js",
        "JavaScript",
        "MySQL",
        "React Native",
      ],
    },
  ];

  const education = [
    {
      degree: "Master of Computer Application (MCA)",
      institution: "Madhav Institute of Technology & Science, Gwalior",
      period: "2021-2023",
      description: "Specialized in software engineering and development",
    },
    {
      degree: "Bachelor of Science (BSc) in Computer Science",
      institution: "Jiwaji University, Gwalior",
      period: "2017-2020",
      description: "Foundation in computer science and programming",
    },
  ];

  const certifications = [
    "RHCSA (RedHat Certified System Administrator) by RedHat",
    "Full-Stack Developer Internship Training - Numeric Infosystem Pvt. Ltd.",
    "MongoDB Certification",
    "Google Student/Developer Club Member",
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
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="experience"
      className="py-20 bg-gradient-to-br from-secondary-50 to-primary-50 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-40 left-20 w-32 h-32 bg-primary-200/30 rounded-full blur-2xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-40 right-20 w-40 h-40 bg-secondary-200/30 rounded-full blur-2xl"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              My <span className="text-primary-600">Journey</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Professional experience, education, and achievements
            </p>
          </motion.div>

          {/* Work Experience */}
          <div className="space-y-12">
            <motion.h3
              variants={itemVariants}
              className="text-2xl text-gray-900 font-bold mb-8 flex items-center"
            >
              <Building2 className="h-6 w-6 text-gray-900  mr-3" />
              Work Experience
            </motion.h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-secondary-500 hidden md:block"></div>

              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  //   whileHover={{ scale: 1.02 }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 w-4 h-4 bg-primary-500 rounded-full border-4 border-white shadow-lg hidden md:block"></div>

                  <div className="md:ml-20 mb-8 hover:translate-x-2 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {exp.title}
                        </h3>
                        <p className="text-lg text-primary-600 font-semibold mb-2">
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex flex-col lg:items-end space-y-2">
                        <div className="flex items-center text-gray-600">
                          <Calendar size={16} className="mr-2" />
                          <span className="text-sm">{exp.period}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <MapPin size={16} className="mr-2" />
                          <span className="text-sm">{exp.location}</span>
                        </div>
                        <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                        <Briefcase
                          size={18}
                          className="mr-2 text-primary-600"
                        />
                        Key Projects
                      </h4>
                      <ul className="space-y-2">
                        {exp.projects.map((project, projectIndex) => (
                          <li key={projectIndex} className="flex items-start">
                            <ChevronRight
                              size={16}
                              className="mr-2 mt-1 text-primary-500 flex-shrink-0"
                            />
                            <span className="text-gray-600">{project}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">
                        Technologies Used:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={techIndex}
                            whileHover={{ scale: 1.05 }}
                            className="px-3 py-1 bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-sm rounded-full font-medium shadow-sm"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
        {/* Education */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Education</h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <Card
                  key={index}
                  className="hover:shadow-md transition-shadow duration-300 bg-white rounded-xl shadow-lg p-2 border border-gray-100"
                >
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-gray-900 text-lg mb-2">
                      {edu.degree}
                    </h4>
                    <p className="text-primary font-medium text-primary-700 mb-1">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-gray-700 mb-2">{edu.period}</p>
                    <p className="text-sm text-gray-700">{edu.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold text-gray-900 mb-6 ">
              Certifications
            </h3>
            <div className="space-y-3">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-start p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-all duration-300 bg-white shadow-lg hover:shadow-xl  border-gray-100"
                >
                  {/* <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span> */}
                  <span className="text-sm text-gray-900 font-semibold">
                    {cert}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Activities */}
        <motion.div variants={itemVariants}>
          <Card className="bg-gradient-to-r from-primary/10 to-blue-500/10 border-primary/20">
            <CardContent className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100">
              <h3 className="text-xl font-bold mb-4 gradient-text">
                Extra-Curricular Activities
              </h3>
              <p className="text-gray-800 font-semibold">
                Member of Google Student/Developer Club. Participated in Google
                Cloud Program and won goodies. Completed 6 months of Google Home
                Internship during COVID-19, gaining valuable experience in
                remote collaboration and project management.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience2;
