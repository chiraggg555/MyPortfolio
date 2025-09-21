'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Building2 } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Software Engineer | MERN Developer',
      company: 'AdxVenture',
      location: 'Dehradun, Uttarakhand',
      period: '09/2023 - Present',
      description: 'Web/App Development & Designing Company',
      achievements: [
        'Developed React-Native applications for various domains',
        'Built Address Guru Singapore App - Classified and Post Ads platform',
        'Created Education Masters - Government Jobs Preparation and Quiz App',
        'Developed DSOM LMS App & DSOM CRM App for quiz and MCQ testing',
        'Built Meri Gram Panchayat App - Uttarakhand\'s first Gram Panchayat App',
        'Created multiple news applications including Apna Rajya News, ParvatJan News, and Sayam Sakshya News',
      ],
      technologies: ['React Native', 'Node.js', 'MongoDB', 'Express.js', 'React.js', 'JavaScript'],
      current: true,
    },
    {
      title: 'MERN Stack Intern',
      company: 'Numeric InfoSystems Pvt. Ltd',
      location: 'Gwalior, Madhya Pradesh',
      period: '2023',
      description: 'Software Development Company',
      achievements: [
        'Worked on live MERN stack projects',
        'Developed Canteen Automation System using React JS, Node JS, JavaScript, and MUI',
        'Created GMart - Online Grocery Store System with React JS and Node JS',
        'Built Home Services and Daily Services App using React-Native',
      ],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'MUI', 'React Native'],
      current: false,
    },
    {
      title: 'Full | MERN Stack Intern',
      company: 'Stallion Archisys Ltd',
      location: 'Ahmedabad, Gujarat',
      period: '01/2023 - 06/2023',
      description: 'Software Development Company',
      achievements: [
        'Developed Home Services and Daily Services Platform using React JS, Node JS, JavaScript, and MySQL',
        'Worked on React-Native mobile applications',
        'Gained experience in full-stack development lifecycle',
      ],
      technologies: ['React.js', 'Node.js', 'JavaScript', 'MySQL', 'React Native'],
      current: false,
    },
  ];

  const education = [
    {
      degree: 'Master of Computer Application (MCA)',
      institution: 'Madhav Institute of Technology & Science, Gwalior',
      period: '2021-2023',
      description: 'Specialized in software engineering and development',
    },
    {
      degree: 'Bachelor of Science (BSc) in Computer Science',
      institution: 'Jiwaji University, Gwalior',
      period: '2017-2020',
      description: 'Foundation in computer science and programming',
    },
  ];

  const certifications = [
    'RHCSA (RedHat Certified System Administrator) by RedHat',
    'Full-Stack Developer Internship Training - Numeric Infosystem Pvt. Ltd.',
    'MongoDB Certification',
    'Google Student/Developer Club Member',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              My <span className="gradient-text">Journey</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional experience, education, and achievements
            </p>
          </motion.div>

          {/* Work Experience */}
          <div className="mb-16">
            <motion.h3 variants={itemVariants} className="text-2xl font-bold mb-8 flex items-center">
              <Building2 className="h-6 w-6 text-primary mr-3" />
              Work Experience
            </motion.h3>
            
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className={`relative overflow-hidden transition-all duration-300 hover:shadow-lg ${exp.current ? 'border-primary glow' : ''}`}>
                    {exp.current && (
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-primary text-white">Current</Badge>
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-xl">{exp.title}</CardTitle>
                      <div className="space-y-2">
                        <div className="flex items-center text-muted-foreground">
                          <Building2 className="h-4 w-4 mr-2" />
                          <span className="font-medium">{exp.company}</span>
                          <span className="mx-2">•</span>
                          <span>{exp.description}</span>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span>{exp.location}</span>
                          <span className="mx-2">•</span>
                          <Calendar className="h-4 w-4 mr-1" />
                          <span>{exp.period}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 mb-4">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <span className="text-sm text-muted-foreground">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-6">Education</h3>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow duration-300">
                    <CardContent className="p-6">
                      <h4 className="font-semibold text-lg mb-2">{edu.degree}</h4>
                      <p className="text-primary font-medium mb-1">{edu.institution}</p>
                      <p className="text-sm text-muted-foreground mb-2">{edu.period}</p>
                      <p className="text-sm text-muted-foreground">{edu.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-6">Certifications</h3>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex items-start p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-all duration-300"
                  >
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-sm">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Activities */}
          <motion.div variants={itemVariants}>
            <Card className="bg-gradient-to-r from-primary/10 to-blue-500/10 border-primary/20">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 gradient-text">Extra-Curricular Activities</h3>
                <p className="text-muted-foreground">
                  Member of Google Student/Developer Club. Participated in Google Cloud Program and won goodies. 
                  Completed 6 months of Google Home Internship during COVID-19, gaining valuable experience in 
                  remote collaboration and project management.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;