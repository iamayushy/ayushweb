import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";

const ContactSection = () => {
    const [copied, setCopied] = useState(false);
    const email = "ayushhuns@gmail.com";

    const handleCopy = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section id="contact" className="min-h-[50vh] flex flex-col items-center justify-center bg-black text-white px-6 py-20">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-center"
            >
                <h2 className="text-zinc-500 text-xl md:text-2xl font-medium mb-8">
                    Ready to start a project?
                </h2>

                <button
                    onClick={handleCopy}
                    className="group relative flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6"
                >
                    <span className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tighter text-white group-hover:text-zinc-300 transition-colors text-center break-all">
                        {email}
                    </span>

                    <div className="p-3 md:p-4 rounded-full bg-zinc-900 border border-zinc-800 group-hover:bg-zinc-800 transition-colors shrink-0">
                        {copied ? (
                            <Check className="w-6 h-6 md:w-8 md:h-8 text-green-500" />
                        ) : (
                            <Copy className="w-6 h-6 md:w-8 md:h-8 text-zinc-400 group-hover:text-white" />
                        )}
                    </div>
                </button>
            </motion.div>
        </section>
    );
};

export default ContactSection;
