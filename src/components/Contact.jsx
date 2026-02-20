import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send, Phone } from "lucide-react";
import { useState } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [focused, setFocused] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const mailtoLink = `mailto:abdultanveer8861@gmail.com?subject=Contact from Portfolio - ${encodeURIComponent(formData.name)}&body=${encodeURIComponent("Name: " + formData.name + "\nEmail: " + formData.email + "\n\n" + formData.message)}`;
        window.location.href = mailtoLink;
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <section id="contact" className="relative w-full py-24 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-0"></div>

            <div className="max-w-5xl mx-auto px-6 w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white tracking-wide">
                        Let's <span className="neon-gradient-text">Connect</span>
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-neonBlue to-neonPurple mx-auto mt-6 rounded-full"></div>
                    <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
                        Ready to build the future? Reach out and let's discuss your next AI/ML project or development opportunity.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col gap-6 justify-center"
                    >
                        <a href="mailto:abdultanveer8861@gmail.com" className="glass-card p-6 flex items-center gap-6 hover:border-neonBlue transition-colors group cursor-pointer">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neonBlue/20 transition-colors border border-white/10">
                                <Mail className="w-8 h-8 text-neonBlue" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-white mb-2">Email</h4>
                                <span className="text-gray-300 group-hover:text-neonBlue transition-colors">
                                    abdultanveer8861@gmail.com
                                </span>
                            </div>
                        </a>

                        <a href="tel:+918904162401" className="glass-card p-6 flex items-center gap-6 hover:border-green-400 transition-colors group cursor-pointer">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-green-400/20 transition-colors border border-white/10">
                                <Phone className="w-8 h-8 text-green-400" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-white mb-2">Phone</h4>
                                <span className="text-gray-300 group-hover:text-green-400 transition-colors">
                                    +91 8904162401
                                </span>
                            </div>
                        </a>

                        <a href="https://github.com/TanveerAbdul" target="_blank" rel="noreferrer" className="glass-card p-6 flex items-center gap-6 hover:border-neonPurple transition-colors group cursor-pointer">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-neonPurple/20 transition-colors border border-white/10">
                                <Github className="w-8 h-8 text-neonPurple" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-white mb-2">GitHub</h4>
                                <span className="text-gray-300 group-hover:text-neonPurple transition-colors">
                                    github.com/TanveerAbdul
                                </span>
                            </div>
                        </a>

                        <a href="https://www.linkedin.com/in/abdul-tanveer-j-214784284/" target="_blank" rel="noreferrer" className="glass-card p-6 flex items-center gap-6 hover:border-pink-400 transition-colors group cursor-pointer">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-pink-400/20 transition-colors border border-white/10">
                                <Linkedin className="w-8 h-8 text-pink-400" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-white mb-2">LinkedIn</h4>
                                <span className="text-gray-300 group-hover:text-pink-400 transition-colors">
                                    Abdul Tanveer J
                                </span>
                            </div>
                        </a>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <form onSubmit={handleSubmit} className="glass-card p-8 flex flex-col gap-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-neonPurple/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-neonBlue/10 rounded-full blur-3xl -z-10 animate-pulse"></div>

                            <div className="relative">
                                <label className={`absolute left-4 transition-all duration-300 ${(focused === 'name' || formData.name) ? '-top-3 text-xs text-neonBlue bg-darkBg px-2 py-0.5 rounded border border-white/10' : 'top-4 text-gray-500 pointer-events-none'}`}>
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    onFocus={() => setFocused('name')}
                                    onBlur={() => setFocused(null)}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neonBlue transition-colors"
                                    required
                                />
                            </div>

                            <div className="relative">
                                <label className={`absolute left-4 transition-all duration-300 ${(focused === 'email' || formData.email) ? '-top-3 text-xs text-neonBlue bg-darkBg px-2 py-0.5 rounded border border-white/10' : 'top-4 text-gray-500 pointer-events-none'}`}>
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    onFocus={() => setFocused('email')}
                                    onBlur={() => setFocused(null)}
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neonBlue transition-colors"
                                    required
                                />
                            </div>

                            <div className="relative">
                                <label className={`absolute left-4 transition-all duration-300 ${(focused === 'message' || formData.message) ? '-top-3 text-xs text-neonPurple bg-darkBg px-2 py-0.5 rounded border border-white/10' : 'top-4 text-gray-500 pointer-events-none'}`}>
                                    Message
                                </label>
                                <textarea
                                    onFocus={() => setFocused('message')}
                                    onBlur={() => setFocused(null)}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-neonPurple transition-colors resize-none h-32"
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="w-full py-4 bg-gradient-to-r hover:bg-gradient-to-l from-neonBlue to-neonPurple text-white rounded-xl font-bold tracking-wide flex items-center justify-center gap-2 group transition-all duration-500 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] mt-2 hover:scale-[1.02]">
                                <Send className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" /> Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
