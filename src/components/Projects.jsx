import { motion } from "framer-motion";
import { Github, ExternalLink, Activity, Target, Search } from "lucide-react";
import React, { useRef, useState } from "react";

const TiltCard = ({ children, project }) => {
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        setRotateX(rotateX);
        setRotateY(rotateY);
    };

    const handleMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{
                rotateX,
                rotateY,
                transformPerspective: 1000,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="glass-card flex flex-col items-center justify-between p-8 relative overflow-hidden group cursor-pointer transition-all h-[400px]"
            style={{ transformStyle: 'preserve-3d' }}
        >
            <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
                style={{
                    background: `linear-gradient(135deg, #00f0ff, #b026ff)`,
                }}
            />

            {/* 3D Content Container */}
            <div className="flex flex-col h-full w-full z-10" style={{ transform: 'translateZ(50px)' }}>
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-neonBlue/50 group-hover:bg-neonBlue/10 transition-colors">
                    {project.icon}
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-md">{project.title}</h3>

                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 text-xs rounded-full border border-white/10 bg-white/5 text-gray-300">
                            {tag}
                        </span>
                    ))}
                </div>

                <ul className="text-gray-400 space-y-2 mb-6 flex-1 text-sm list-disc pl-4">
                    {project.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                    ))}
                </ul>

                <div className="flex gap-4 mt-auto">
                    {project.demoUrl && (
                        <a href={project.demoUrl} target="_blank" rel="noreferrer" className="flex-1 px-4 py-2 rounded-xl border border-white/20 hover:border-neonBlue text-sm font-medium transition-colors flex items-center justify-center gap-2 hover:bg-neonBlue/10 text-white">
                            <ExternalLink className="w-4 h-4" /> Demo
                        </a>
                    )}
                    {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer" className={project.demoUrl ? "flex-1 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors flex items-center justify-center gap-2 text-white" : "w-full px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors flex items-center justify-center gap-2 text-white"}>
                            <Github className="w-4 h-4" /> Code
                        </a>
                    )}
                </div>
            </div>

            {/* Animated Border Glow */}
            <div className="absolute -inset-[1px] bg-gradient-to-r from-neonBlue to-neonPurple rounded-2xl opacity-0 group-hover:opacity-100 -z-10 blur-md transition-opacity duration-500"></div>
        </motion.div>
    );
};

export default function Projects() {
    const projects = [
        {
            title: "Project MR Learnings (AI-Powered E-Learning Platform)",
            icon: <Activity className="w-8 h-8 text-neonBlue" />,
            tags: ["Python", "scikit-learn", "Flask", "HTML/CSS"],
            features: [
                "Designed a personalized learning platform"
            ],
            githubUrl: "https://github.com/TanveerAbdul/MR-Learning",
            demoUrl: "https://mrlearnings.com/"
        },
        {
            title: "Market Basket Analysis System",
            icon: <Target className="w-8 h-8 text-neonPurple" />,
            tags: ["Python", "mlxtend", "Streamlit", "Apriori & FP-Growth"],
            features: [
                "Implemented association rule mining to identify product correlations",
                "Analyzed purchasing patterns for business insights"
            ],
            githubUrl: "https://github.com/TanveerAbdul/Market-Basket-Analysis",
            demoUrl: "https://marketbasketanalysissuite.streamlit.app/"
        },
        {
            title: "Image Search Engine using Unsplash API",
            icon: <Search className="w-8 h-8 text-pink-400" />,
            tags: ["HTML/CSS", "JavaScript", "PHP", "MySQL"],
            features: [
                "Developed an Image Search Engine",
                "Authentication system integration",
                "Search and download features"
            ],
            githubUrl: "https://github.com/TanveerAbdul/Image-Search-Engine",
            demoUrl: null
        }
    ];

    return (
        <section id="projects" className="relative w-full py-24 bg-darkBg overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 w-full relative z-10 py-16">

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-3">
                        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-wide">
                            Featured <span className="neon-gradient-text">Projects</span>
                        </h2>
                    </div>
                    <div className="h-1 w-32 bg-gradient-to-r from-neonBlue to-neonPurple mx-auto mt-6 rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
                    {projects.map((proj, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.2 }}
                        >
                            <TiltCard project={proj} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
