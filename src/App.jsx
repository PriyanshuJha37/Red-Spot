import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useCallback } from 'react';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';
import Planet from './components/Planet';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [selectedFile, setSelectedFile] = useState(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useTransform(mouseY, [-300, 300], [15, -15]);
  const rotateY = useTransform(mouseX, [-300, 300], [-15, 15]);
  
  const springConfig = { damping: 20, stiffness: 300 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  const particlesLoaded = useCallback(async (container) => {
    console.log('Particles loaded:', container);
  }, []);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      setMousePosition({ x: clientX, y: clientY });
      mouseX.set(clientX - centerX);
      mouseY.set(clientY - centerY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
  };

  const handleAnalyze = () => {
    if (selectedFile) {
      console.log('Analyzing file:', selectedFile.name);
      // Add your analysis logic here
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-space-bg">
      {/* Animated Starfield Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        loaded={particlesLoaded}
        options={{
          background: {
            color: {
              value: "transparent",
            },
          },
          fpsLimit: 120,
          interactivity: {
            events: {
              onClick: {
                enable: true,
                mode: "push",
              },
              onHover: {
                enable: true,
                mode: "repulse",
              },
              resize: true,
            },
            modes: {
              push: {
                quantity: 4,
              },
              repulse: {
                distance: 200,
                duration: 0.4,
              },
            },
          },
          particles: {
            color: {
              value: ["#00f7ff", "#ff3c6f", "#ffd166"],
            },
            links: {
              color: "#00f7ff",
              distance: 150,
              enable: true,
              opacity: 0.3,
              width: 1,
            },
            collisions: {
              enable: true,
            },
            move: {
              direction: "none",
              enable: true,
              outModes: {
                default: "bounce",
              },
              random: false,
              speed: 1,
              straight: false,
            },
            number: {
              density: {
                enable: true,
                area: 800,
              },
              value: 80,
            },
            opacity: {
              value: 0.5,
            },
            shape: {
              type: "circle",
            },
            size: {
              value: { min: 1, max: 3 },
            },
          },
          detectRetina: true,
        }}
        className="absolute inset-0 z-0"
      />

      {/* Nebula Overlay */}
      <div className="absolute inset-0 nebula-overlay z-10"></div>

      {/* Main Content */}
      <div className="relative z-20">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center relative">
          <motion.div
            className="text-center space-y-8 px-4"
            style={{
              transformStyle: "preserve-3d",
              rotateX: springRotateX,
              rotateY: springRotateY,
            }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Floating Planet */}
            <motion.div
              className="flex justify-center mb-8"
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
            >
              <Planet />
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              className="text-6xl md:text-8xl font-orbitron font-bold gradient-text"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              SPACE
              <span className="block text-space-pink neon-text">ANALYZER</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              className="text-xl md:text-2xl text-space-cyan/80 font-orbitron max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              Explore the depths of data with our advanced AI-powered analysis platform
            </motion.p>

            {/* CTA Button */}
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-space-cyan to-space-pink text-white font-orbitron font-bold rounded-full text-lg animate-pulse-glow hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              START EXPLORING
            </motion.button>
          </motion.div>
        </section>

        {/* Upload/Analyze Panel */}
        <section className="py-20 px-4">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <div className="glass-panel neon-border p-8 md:p-12">
              <motion.h2
                className="text-4xl md:text-5xl font-orbitron font-bold text-center mb-8 gradient-text"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                UPLOAD & ANALYZE
              </motion.h2>

              <div className="space-y-8">
                {/* File Upload Area */}
                <motion.div
                  className="border-2 border-dashed border-space-cyan/50 rounded-xl p-8 text-center hover:border-space-cyan transition-colors duration-300"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="space-y-4">
                    <div className="text-6xl text-space-cyan">📁</div>
                    <p className="text-lg text-space-cyan/80">
                      {selectedFile ? `Selected: ${selectedFile.name}` : 'Drop your file here or click to browse'}
                    </p>
                    <input
                      type="file"
                      onChange={handleFileChange}
                      className="hidden"
                      id="file-upload"
                      accept=".csv,.json,.txt,.xlsx"
                    />
                    <label
                      htmlFor="file-upload"
                      className="inline-block px-6 py-3 bg-space-cyan/10 border border-space-cyan/50 rounded-lg cursor-pointer hover:bg-space-cyan/20 transition-colors duration-300"
                    >
                      Choose File
                    </label>
                  </div>
                </motion.div>

                {/* Analyze Button */}
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <button
                    onClick={handleAnalyze}
                    disabled={!selectedFile}
                    className={`px-12 py-4 font-orbitron font-bold rounded-full text-lg transition-all duration-300 ${
                      selectedFile
                        ? 'bg-gradient-to-r from-space-pink to-space-purple text-white animate-neon-flicker hover:scale-105'
                        : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    }`}
                    whileHover={selectedFile ? { scale: 1.05 } : {}}
                    whileTap={selectedFile ? { scale: 0.95 } : {}}
                  >
                    ANALYZE NOW
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 border-t border-space-cyan/20">
          <motion.div
            className="max-w-6xl mx-auto text-center space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center space-x-8 text-space-cyan/60">
              <span className="hover:text-space-cyan transition-colors duration-300 cursor-pointer">
                About
              </span>
              <span className="hover:text-space-cyan transition-colors duration-300 cursor-pointer">
                Features
              </span>
              <span className="hover:text-space-cyan transition-colors duration-300 cursor-pointer">
                Contact
              </span>
            </div>
            
            <div className="text-space-cyan/40 text-sm">
              © 2024 Space Analyzer. Built with cutting-edge technology.
            </div>
          </motion.div>
        </footer>
      </div>
    </div>
  );
}

export default App;
