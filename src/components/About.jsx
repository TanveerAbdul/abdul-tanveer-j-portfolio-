import { motion } from "framer-motion";
import { Brain, Code, Database, Cloudy, Terminal } from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Box, Sphere, MeshDistortMaterial } from "@react-three/drei";

function FloatingShapes() {
    return (
        <>
            <ambientLight intensity={1} />
            <directionalLight position={[10, 10, 5]} intensity={2} color="#00f0ff" />
            <directionalLight position={[-10, -10, -5]} intensity={2} color="#b026ff" />
            <Float speed={2} rotationIntensity={2} floatIntensity={1}>
                <mesh position={[-2, 1, -3]}>
                    <octahedronGeometry args={[1, 0]} />
                    <meshStandardMaterial color="#00f0ff" wireframe />
                </mesh>
            </Float>
            <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
                <mesh position={[2, -1, -5]}>
                    <torusGeometry args={[1, 0.3, 16, 100]} />
                    <meshStandardMaterial color="#b026ff" wireframe />
                </mesh>
            </Float>
            <Float speed={3} rotationIntensity={1} floatIntensity={1}>
                <Sphere args={[1, 64, 64]} position={[0, 0, -8]}>
                    <MeshDistortMaterial
                        color="#0f0f0f"
                        attach="material"
                        distort={0.5}
                        speed={2}
                        roughness={0}
                        metalness={1}
                        wireframe
                    />
                </Sphere>
            </Float>
        </>
    );
}

export default function About() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section id="about" className="relative w-full min-h-screen py-24 flex items-center overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
                <Canvas>
                    <FloatingShapes />
                </Canvas>
            </div>

            <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neonBlue to-neonPurple inline-block">
                        About Me
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-neonBlue to-neonPurple mx-auto mt-4 rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="lg:col-span-1 space-y-6">
                        <motion.div variants={item} className="glass-card p-8 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Brain className="w-24 h-24 text-neonBlue" />
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-white/90 z-10 relative">Education</h3>
                            <p className="text-neonBlue font-medium mb-1 z-10 relative">MCA (2024–2025)</p>
                            <p className="text-gray-400 text-sm z-10 relative mb-4">MIT Thandavapura</p>
                            <p className="text-neonBlue font-medium mb-1 z-10 relative mt-4 border-t border-white/10 pt-4">BCA (2020–2023)</p>
                            <p className="text-gray-400 text-sm z-10 relative">PES Degree College, Mandya</p>
                        </motion.div>

                        <motion.div variants={item} className="glass-card p-8 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Terminal className="w-24 h-24 text-neonPurple" />
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-white/90 z-10 relative">Experience</h3>
                            <p className="text-neonPurple font-medium mb-1 z-10 relative">Web Development & Digital Marketing Intern</p>
                            <p className="text-gray-400 text-sm z-10 relative mt-2">
                                Learner’s Digital Pvt Ltd | Mysore <br />
                                <span className="text-xs text-neonPurple/70">Nov 2024 – Jan 2025</span>
                            </p>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-2 glass-card p-8 md:p-12 border-l-4 border-l-neonBlue flex flex-col justify-center"
                    >
                        <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white leading-tight">
                            Committed to <span className="text-neonBlue">Innovation</span> and <span className="text-neonPurple">Best Practices</span>
                        </h3>
                        <p className="text-lg text-gray-300 leading-relaxed mb-8">
                            As an MCA graduate with a strong foundation in computer science, I am eager to leverage my skills in environments where I can contribute to meaningful projects, drive impactful results, and continue to grow professionally.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10 hover:border-white/20 transition-colors">
                                <Cloudy className="text-neonBlue w-6 h-6" />
                                <span className="font-medium text-gray-200">Vertex AI & Cloud AI</span>
                            </div>
                            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10 hover:border-white/20 transition-colors">
                                <Database className="text-neonPurple w-6 h-6" />
                                <span className="font-medium text-gray-200">Market Basket Analysis</span>
                            </div>
                            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10 hover:border-white/20 transition-colors">
                                <Brain className="text-pink-400 w-6 h-6" />
                                <span className="font-medium text-gray-200">AI-Powered Apps</span>
                            </div>
                            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10 hover:border-white/20 transition-colors">
                                <Code className="text-green-400 w-6 h-6" />
                                <span className="font-medium text-gray-200">Streamlit Dashboards</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
