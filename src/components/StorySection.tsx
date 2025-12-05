import { motion } from "framer-motion";
import BugSmasher from "@/components/BugSmasher";

const StorySection = () => {
    return (
        <section className="py-20 px-6 bg-black text-white min-h-screen flex flex-col justify-center">
            <motion.div
                className="max-w-6xl mx-auto w-full"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter">
                            More Than Just <br />
                            <span className="text-zinc-500">Code.</span>
                        </h2>
                        <p className="text-xl text-zinc-400 leading-relaxed mb-8">
                            I believe the best digital experiences are playful, intuitive, and robust.
                            Whether I'm squashing bugs or stacking tech, I bring a sense of fun and precision to my work.
                        </p>
                    </div>
                    <div className="relative">
                        {/* Abstract decoration */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl blur-lg opacity-20" />
                        <div className="relative bg-zinc-900 p-8 rounded-xl border border-zinc-800">
                            <h3 className="text-2xl font-bold mb-2">The Developer's Playground</h3>
                            <p className="text-zinc-400">Interact with the elements below to see how I work.</p>
                        </div>
                    </div>
                </div>

                <div>
                    <BugSmasher />

                </div>
            </motion.div>
        </section>
    );
};

export default StorySection;