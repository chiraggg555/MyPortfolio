"use client";

import { useState, useEffect } from "react";
import Header from "@/components/header";
import Hero from "@/components/hero";
import About from "@/components/about";
import Experience from "@/components/experience";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import useScrollSpy from "@/hooks/useScrollSpy";
import Experience2 from "@/components/experience2";

export default function Home() {
  const [loading, setLoading] = useState(true);

  // list IDs in the exact same order as nav
  const ids = ["home", "about", "experience", "skills", "projects", "contact"];
  const activeSection = useScrollSpy(ids);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
        >
          <div className="flex flex-col items-center space-y-4">
            <motion.div
              animate={{
                rotate: 360,
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
              className="relative"
            >
              <Loader2 className="h-12 w-12 text-primary" />
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "200px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-1 bg-gradient-to-r from-primary to-blue-500 rounded-full"
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground font-medium"
            >
              Welcome to Chirag's Portfolio
            </motion.p>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen bg-background"
        >
          <Header activeSection={activeSection} />
          <main>
            <section id="home" className="scroll-mt-20">
              <Hero />
            </section>
            <section id="about" className="scroll-mt-20">
              <About />
            </section>
            <section id="experience" className="scroll-mt-20">
              {/* <Experience /> */}
              <Experience2 />
            </section>
            <section id="skills" className="scroll-mt-20">
              <Skills />
            </section>
            <section id="projects" className="scroll-mt-20">
              <Projects />
            </section>
            <section id="contact" className="scroll-mt-20">
              <Contact />
            </section>
          </main>
          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
