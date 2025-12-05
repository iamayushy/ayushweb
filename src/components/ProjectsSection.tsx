import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

const projects = [
    {
        title: "E-Commerce Dashboard",
        description: "A comprehensive analytics dashboard for online retailers. Features real-time data visualization and inventory management.",
        tags: ["Next.js", "Tremor", "PostgreSQL"],
        color: "bg-purple-500",
        colSpan: "md:col-span-2"
    },
    {
        title: "AI Chat Interface",
        description: "Modern chat UI with streaming responses and markdown support.",
        tags: ["React", "OpenAI API", "Tailwind"],
        color: "bg-yellow-500",
        colSpan: "md:col-span-1"
    },
    {
        title: "Task Master",
        description: "Collaborative task management tool with drag-and-drop kanban boards.",
        tags: ["Vue", "Firebase", "DnD"],
        color: "bg-cyan-500",
        colSpan: "md:col-span-1"
    },
    {
        title: "Portfolio v1",
        description: "My previous portfolio site built with Gatsby.",
        tags: ["Gatsby", "GraphQL"],
        color: "bg-pink-500",
        colSpan: "md:col-span-2"
    }
];

const ProjectsSection = () => {
    return (
        <section className="py-20 px-6 bg-zinc-950 text-white min-h-screen flex flex-col justify-center">
            <div className="max-w-6xl mx-auto w-full">
                <motion.h2
                    className="text-4xl md:text-6xl font-bold mb-16 text-center tracking-tighter"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Selected <span className="text-zinc-500">Projects</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className={`${project.colSpan}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full bg-zinc-900 border-zinc-800 hover:border-zinc-600 transition-all duration-300 group overflow-hidden relative">
                                <div className={`absolute top-0 right-0 w-24 h-24 ${project.color} blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity`} />

                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="text-2xl font-bold text-white mb-2">{project.title}</CardTitle>
                                        <ArrowUpRight className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors" />
                                    </div>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="text-xs font-mono text-zinc-400 border border-zinc-800 px-2 py-1 rounded-md">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-zinc-400 leading-relaxed">
                                        {project.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
