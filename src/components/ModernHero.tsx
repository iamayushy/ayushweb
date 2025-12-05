import { motion, useMotionValue } from "framer-motion";
import {  Github, Linkedin, Mail } from "lucide-react";

const ModernHero = () => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        x.set(clientX - centerX);
        y.set(clientY - centerY);
    };

    return (
        <div
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black text-white selection:bg-cyan-500 selection:text-black"
            onMouseMove={handleMouseMove}
        >
            {/* Background Grid (Vercel Style) */}
            <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

            {/* Glowing Gradient Orbs (Cyan/Green/Yellow) */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[120px] animate-pulse delay-1000" />
            <div className="absolute top-[20%] left-[50%] transform -translate-x-1/2 w-[300px] h-[300px] bg-green-500/10 rounded-full blur-[100px] animate-pulse delay-500" />

            {/* Content Container */}
            <div className="relative z-10 max-w-5xl w-full px-6 flex flex-col items-center text-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-zinc-900 border border-zinc-800 text-sm text-zinc-400 mb-8 hover:border-cyan-500/50 transition-colors cursor-default">
                        Frontend Engineer
                    </span>
                </motion.div>

                <motion.h1
                    className="text-6xl md:text-9xl font-bold tracking-tighter mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    Ayush Yadav
                </motion.h1>

                <motion.h2
                    className="text-2xl md:text-4xl font-medium tracking-tight mb-8 text-zinc-400"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    Building the <span className="text-cyan-400">Web of Tomorrow</span>.
                </motion.h2>

                <motion.div
                    className="flex flex-col md:flex-row items-center justify-center gap-6 mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                   

                    <div className="flex items-center gap-6">
                        <a target="_blank" href="https://github.com/iamayushy" className="text-zinc-400 hover:text-cyan-400 hover:scale-110 transition-all"><Github className="w-8 h-8" /></a>
                        <a target="_blank" href="https://linkedin.com/in/ayushbbm" className="text-zinc-400 hover:text-cyan-400 hover:scale-110 transition-all"><Linkedin className="w-8 h-8" /></a>
                        <a target="_blank" href="mailto:ayushhuns@gmail.com" className="text-zinc-400 hover:text-cyan-400 hover:scale-110 transition-all"><Mail className="w-8 h-8" /></a>
                    </div>
                </motion.div>

                {/* Tech Stack Logos */}
                <motion.div
                    className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    {/* React */}

                    {/* JavaScript */}
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-yellow-400 rounded flex items-end justify-end p-1 font-bold text-black text-xs leading-none">JS</div>

                    {/* TypeScript */}
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600 rounded flex items-end justify-end p-1 font-bold text-white text-xs leading-none">TS</div>

                    {/* Tailwind */}
                    <svg viewBox="0 0 24 24" className="w-10 h-10 md:w-12 md:h-12 fill-cyan-400"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" /></svg>

                    {/* Next.js */}
                    <svg viewBox="0 0 24 24" className="w-10 h-10 md:w-12 md:h-12 fill-white"><path d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z" /></svg>

                    {/* Remix */}
                    <svg viewBox="0 0 24 24" className="w-10 h-10 md:w-12 md:h-12 fill-white"><path d="M21.511 18.508c.216 2.773.216 4.073.216 5.492H15.31c0-.309.006-.592.011-.878.018-.892.036-1.821-.109-3.698-.19-2.747-1.374-3.358-3.55-3.358H1.574v-5h10.396c2.748 0 4.122-.835 4.122-3.049 0-1.946-1.374-3.125-4.122-3.125H1.573V0h11.541c6.221 0 9.313 2.938 9.313 7.632 0 3.511-2.176 5.8-5.114 6.182 2.48.497 3.93 1.909 4.198 4.694ZM1.573 24v-3.727h6.784c1.133 0 1.379.84 1.379 1.342V24Z" /></svg>

                </motion.div>
            </div>
        </div>
    );
};

export default ModernHero;
