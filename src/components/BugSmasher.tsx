import { useState, useEffect, useRef } from 'react';
import { Bug, CheckCircle2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

interface BugItem {
    id: number;
    x: number;
    y: number;
    isSquashed: boolean;
}

const BugSmasher = () => {
    const [bugs, setBugs] = useState<BugItem[]>([]);
    const [score, setScore] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const startGame = () => {
        setIsPlaying(true);
        setScore(0);
        setBugs([]);
    };

    useEffect(() => {
        if (!isPlaying) return;

        const interval = setInterval(() => {
            if (containerRef.current) {
                const { width, height } = containerRef.current.getBoundingClientRect();
                const newBug = {
                    id: Date.now(),
                    x: Math.random() * (width - 40),
                    y: Math.random() * (height - 40),
                    isSquashed: false,
                };
                setBugs((prev) => [...prev, newBug]);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [isPlaying]);

    const squashBug = (id: number) => {
        setBugs((prev) =>
            prev.map((bug) =>
                bug.id === id ? { ...bug, isSquashed: true } : bug
            )
        );
        setScore((prev) => prev + 1);

        // Remove squashed bug after animation
        setTimeout(() => {
            setBugs((prev) => prev.filter((bug) => bug.id !== id));
        }, 500);
    };

    return (
        <div className="w-full h-[400px] bg-zinc-900 rounded-xl border border-zinc-800 relative overflow-hidden flex flex-col items-center justify-center">
            {!isPlaying ? (
                <div className="text-center z-10">
                    <h3 className="text-2xl font-bold text-white mb-2">Bug Smasher</h3>
                    <p className="text-zinc-400 mb-6">Prove your attention to detail!</p>
                    <Button onClick={startGame} size="lg" className="bg-green-500 hover:bg-green-600 text-black font-bold">
                        Start Debugging
                    </Button>
                </div>
            ) : (
                <>
                    <div className="absolute top-4 right-4 bg-black/50 px-4 py-2 rounded-full border border-zinc-700 text-white font-mono z-10">
                        Bugs Fixed: <span className="text-green-400">{score}</span>
                    </div>
                    <div ref={containerRef} className="absolute inset-0">
                        <AnimatePresence>
                            {bugs.map((bug) => (
                                <motion.div
                                    key={bug.id}
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                    style={{ left: bug.x, top: bug.y }}
                                    className="absolute cursor-pointer"
                                    onClick={() => !bug.isSquashed && squashBug(bug.id)}
                                >
                                    {bug.isSquashed ? (
                                        <CheckCircle2 className="w-8 h-8 text-green-500" />
                                    ) : (
                                        <Bug className="w-8 h-8 text-red-500 animate-bounce" />
                                    )}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </>
            )}
        </div>
    );
};

export default BugSmasher;
