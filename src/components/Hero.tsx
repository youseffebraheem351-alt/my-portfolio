import { motion } from "framer-motion";
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react";
import profileImage from "@/assets/WhatsApp Image 2026-04-27 at 3.25.21 AM.jpeg";


const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 bg-cyber-grid bg-grid opacity-30" />

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] animate-pulse-glow delay-500" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Hi, I'm{" "}
              <span className="text-gradient">
                Youssef
              </span>
              <br />
              <span className="text-gradient">Ebraheem Ahmed</span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-muted-foreground mb-4 font-body"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Front-end developer, Angular and TypeScript
            </motion.p>

            <motion.p
              className="text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              I'm a front-end developer from Damietta, Egypt. I studied Information Systems at Assiut University and graduated in 2026, then spent eight months at Route Academy building interfaces instead of reading about them.
              <span className="mt-4 block">
                Most of what I know came from shipping something and then fixing what broke: an e-commerce app with login, a cart and an admin page; a movies app pulling from a public API; a games portal. I also built and delivered a gym's website for a paying client, which taught me more about requirements than any course did.
              </span>
              <span className="mt-4 block">
                I work in Angular and TypeScript, I'm comfortable in plain HTML and CSS, and I'm learning React.
              </span>
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <a
                href="#projects"
                className="bg-gradient-primary px-8 py-4 rounded-full text-primary-foreground font-semibold hover:opacity-90 transition-all hover:scale-105"
              >
                View My Work
              </a>
              <a
                href="https://wa.me/201029363208"
                target="_blank"
                rel="noopener noreferrer"
                className="glass px-8 py-4 rounded-full font-semibold hover-glow transition-all"
              >
                Contact Me
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex items-center justify-center lg:justify-start gap-6 mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <a
                href="https://github.com/youseffebraheem351-alt"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform"
                aria-label="GitHub profile"
              >
                <Github size={28} />
              </a>
              <a
                href="https://www.linkedin.com/in/youssef-ebraheem-4bb30038b"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={28} />
              </a>
              <a
                href="mailto:youseffebraheem351@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 transform"
                aria-label="Send an email"
              >
                <Mail size={28} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right - Profile Image */}
          <motion.div
            className="flex-1 flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              {/* Glowing Border */}
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-xl opacity-50 animate-pulse-glow" />
              
              {/* Profile Image */}
              <motion.div
                className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/30"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src={profileImage}
                  alt="Youssef Ebraheem Ahmed"
                  className="w-full h-full object-cover"
                  decoding="async"
                />
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -top-4 -right-4 glass px-4 py-2 rounded-lg"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-primary font-display font-bold">Angular</span>
              </motion.div>
              
              <motion.div
                className="absolute -bottom-4 -left-4 glass px-4 py-2 rounded-lg"
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <span className="text-secondary font-display font-bold">React</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="text-primary" size={32} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
