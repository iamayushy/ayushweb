import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const experiences = [
    {
        company: "Presolv360",
        role: "Senior Frontend Engineer",
        period: "July 2025 - Present",
        description: "Leading the frontend architecture for the core product. Migrated legacy codebase to Next.js, improving performance by 40%.",
        skills: ["React", "Node", "Tailwindcss", "Remix"],
        link: "https://presolv360.com"
    },
    {
        company: "Fynd (Boltic.io)",
        role: "SDE - 1",
        period: "September 2022 - July 2025",
        description: "Built Boltic.io, a no-code automation platform. Engineered the entire playground workflow builder using React Flow, developed an AI workflow generator, and created a dynamic app integration library.",
        skills: ["Vue.js", "React.js", "Strapi", "Next.js", "Drizzle", "OpenAI", "Tailwindcss", "React Flow"],
        link: "https://boltic.io"
    },
];

const ExperienceSection = () => {
    return (
        <section className="py-20 px-6 bg-black text-white min-h-screen flex flex-col justify-center">
            <div className="max-w-5xl mx-auto w-full">
                <motion.h2
                    className="text-4xl md:text-6xl font-bold mb-16 text-center tracking-tighter"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Work <span className="text-zinc-500">Experience</span>
                </motion.h2>

                <div className="relative border-l border-zinc-800 ml-4 md:ml-12 space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            className="relative pl-8 md:pl-12"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-pink-500 ring-4 ring-black" />

                            <Card className="bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 transition-colors">
                                <CardHeader>
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                                        <CardTitle className="text-xl md:text-2xl font-bold text-white">{exp.role}</CardTitle>
                                        <span className="text-zinc-500 font-mono text-sm">{exp.period}</span>
                                    </div>
                                    <div className="text-lg text-pink-500 font-medium">
                                        {exp.link ? (
                                            <a href={exp.link} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-pink-400 transition-colors">
                                                {exp.company}
                                            </a>
                                        ) : (
                                            exp.company
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-zinc-400 mb-6 leading-relaxed">
                                        {exp.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {exp.skills.map((skill) => (
                                            <Badge key={skill} variant="secondary" className="bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white border-zinc-700">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExperienceSection;
