import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const SkillCategory = ({ title, skills, colorClass }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="glass-card p-6 border-t-2 border-t-white/10 hover:border-t-neonBlue transition-colors"
        >
            <h3 className={`text-xl font-bold mb-6 ${colorClass} tracking-wide`}>{title}</h3>
            <div className="space-y-4">
                {skills.map((skill, idx) => (
                    <div key={idx} className="relative">
                        <div className="flex justify-between text-sm mb-1 font-medium">
                            <span className="text-gray-200 flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-neonBlue opacity-70" /> {skill.name}
                            </span>
                            <span className="text-gray-500">{skill.level}%</span>
                        </div>
                        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.2 + idx * 0.1, ease: "easeOut" }}
                                className={`h-full rounded-full shadow-[0_0_10px_rgba(0,240,255,0.5)] ${colorClass.includes('neonPurple') ? 'bg-neonPurple' : 'bg-neonBlue'}`}
                                style={{ background: skill.gradient ? `linear-gradient(90deg, #00f0ff, #b026ff)` : undefined }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

export default function Skills() {
    const categories = [
        {
            title: "Programming & Web",
            colorClass: "text-neonBlue",
            skills: [
                { name: "JavaScript / ReactJs", level: 90, gradient: true },
                { name: "HTML / CSS", level: 95 },
                { name: "Python", level: 90 },
                { name: "Java / C", level: 80 },
                { name: "WordPress", level: 75 }
            ]
        },
        {
            title: "AI & Data Science",
            colorClass: "text-neonPurple",
            skills: [
                { name: "AI / Machine Learning", level: 85, gradient: true },
                { name: "Generative AI / Vertex AI", level: 85 },
                { name: "Data Analysis", level: 80 },
                { name: "Prompt Engineering", level: 90 },
                { name: "Streamlit", level: 95 }
            ]
        },
        {
            title: "Core Skills & Languages",
            colorClass: "text-pink-400",
            skills: [
                { name: "SQL & AWS fundamentals", level: 80 },
                { name: "GitHub / Tools", level: 90 },
                { name: "OOP & Problem Solving", level: 85 },
                { name: "Vibe coding", level: 100, gradient: true },
                { name: "English / Hindi / Kannada / Urdu", level: 100 }
            ]
        }
    ];

    return (
        <section id="skills" className="relative w-full py-24 bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto px-6 w-full relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white tracking-wide">
                        Technical <span className="neon-gradient-text">Arsenal</span>
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-neonBlue to-neonPurple mx-auto mt-6 rounded-full"></div>
                    <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
                        A comprehensive overview of my technical capabilities spanning Artificial Intelligence,
                        Machine Learning, Web Development, and Cloud Technologies.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((cat, i) => (
                        <SkillCategory key={i} {...cat} />
                    ))}
                </div>
            </div>
        </section>
    );
}
