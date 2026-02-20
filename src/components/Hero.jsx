import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Float } from "@react-three/drei";
import { BrainModel } from "./3d/BrainModel";
import { ParticlesBackground } from "./3d/ParticlesBackground";
import { useState, useEffect } from "react";
import { Github, FileText, ArrowRight, Linkedin } from "lucide-react";

const Typewriter = ({ text }) => {
    const [displayText, setDisplayText] = useState("");

    useEffect(() => {
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                setDisplayText(text.slice(0, i + 1));
                i++;
            } else {
                clearInterval(timer);
            }
        }, 100);
        return () => clearInterval(timer);
    }, [text]);

    return <span>{displayText}</span>;
}

export default function Hero() {
    return (
        <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* 3D Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={2} color="#00f0ff" />
                    <pointLight position={[-10, -10, -10]} intensity={2} color="#b026ff" />
                    <ParticlesBackground />
                    <Float speed={2} rotationIntensity={1} floatIntensity={2} position={[4, 0, -2]}>
                        <BrainModel />
                    </Float>
                    <Environment preset="city" />
                </Canvas>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-center md:items-start text-center md:text-left pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-neonBlue font-semibold tracking-wider uppercase mb-2">Welcome to the Future</h2>
                    <h1 className="text-5xl md:text-7xl font-bold mb-4 font-sans text-white drop-shadow-lg">
                        Hi, I'm <br className="hidden md:block" />
                        <span className="neon-gradient-text px-1">Abdul Tanveer J</span>
                    </h1>

                    <h3 className="text-xl md:text-2xl text-gray-300 font-light mb-6">
                        Web Developer
                    </h3>

                    <div className="text-lg md:text-xl text-gray-400 min-h-[40px] mb-10 font-mono italic flex items-center justify-center md:justify-start">
                        <span className="text-neonPurple mr-2">{'>'}</span>
                        <Typewriter text="Building Intelligent Systems. Designing the Future." />
                        <span className="animate-pulse bg-neonBlue w-2 h-6 ml-1 inline-block"></span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <a href="#projects" className="group relative px-6 py-3 bg-neonBlue/10 hover:bg-neonBlue/20 text-neonBlue border border-neonBlue/50 rounded-full font-medium transition-all duration-300 overflow-hidden flex items-center justify-center">
                            <span className="relative z-10 flex items-center">
                                View Projects <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 h-full w-full bg-neonBlue/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full"></div>
                        </a>

                        <a href="/Abdul_Tanveer_J_Resume.pdf" download="Abdul_Tanveer_J_Resume.pdf" className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/20 rounded-full font-medium transition-all duration-300 flex items-center justify-center backdrop-blur-sm">
                            <FileText className="mr-2 w-4 h-4" /> Download Resume
                        </a>

                        <div className="flex gap-4">
                            <a href="https://github.com/TanveerAbdul" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300 hover:text-neonPurple">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="https://www.linkedin.com/in/abdul-tanveer-j-214784284/" target="_blank" rel="noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300 hover:text-pink-400">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>



            {/* Floating abstract element */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce flex flex-col items-center">
                <span className="text-xs text-gray-500 uppercase tracking-widest mb-2">Scroll</span>
                <div className="w-[1px] h-10 bg-gradient-to-b from-neonBlue to-transparent"></div>
            </div>
        </section>
    );
}
