import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const TerminalHero = () => {
    const [bootSequence, setBootSequence] = useState<string[]>([]);
    const [isBooting, setIsBooting] = useState(true);
    const [history, setHistory] = useState<{ command: string; output: React.ReactNode }[]>([]);
    const [input, setInput] = useState('');
    const bottomRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const bootLines = [
        "Initializing system...",
        "Loading kernel modules...",
        "Mounting file systems...",
        "Starting network services...",
        "Connecting to ayush@portfolio...",
        "Access granted.",
        "Welcome to Ayush Yadav's Portfolio v1.0.0",
        "Type 'help' to see available commands."
    ];

    useEffect(() => {
        let delay = 0;
        bootLines.forEach((line, index) => {
            delay += Math.random() * 300 + 100;
            setTimeout(() => {
                setBootSequence((prev) => [...prev, line]);
                if (index === bootLines.length - 1) {
                    setIsBooting(false);
                }
            }, delay);
        });
    }, []);

    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [bootSequence, history]);

    const handleCommand = (cmd: string) => {
        const cleanCmd = cmd.trim().toLowerCase();
        let output: React.ReactNode;

        switch (cleanCmd) {
            case 'help':
                output = (
                    <div className="grid grid-cols-2 gap-2 text-yellow-400">
                        <span>about</span> <span>- Who am I?</span>
                        <span>projects</span> <span>- View my work</span>
                        <span>contact</span> <span>- Get in touch</span>
                        <span>clear</span> <span>- Clear terminal</span>
                    </div>
                );
                break;
            case 'about':
                output = (
                    <div className="text-cyan-300">
                        Ayush Yadav. SD2 Frontend Engineer based in Mumbai, India.
                        <br />
                        Passionate about building performant, accessible, and beautiful web experiences.
                    </div>
                );
                break;
            case 'projects':
                output = (
                    <div className="text-pink-400">
                        1. Portfolio Site (You are here!)
                        <br />
                        2. E-commerce Dashboard (React, Node.js)
                        <br />
                        3. Task Manager App (Vue, Firebase)
                        <br />
                        Type 'open [project_id]' to view details (simulated).
                    </div>
                );
                break;
            case 'contact':
                output = (
                    <div className="text-green-400">
                        Email: <a href="mailto:ayushhuns@gmail.com" className="underline hover:text-green-300">ayushhuns@gmail.com</a>
                        <br />
                        GitHub: <a href="#" className="underline hover:text-green-300">@superayush</a>
                        <br />
                        LinkedIn: <a href="#" className="underline hover:text-green-300">Ayush Yadav</a>
                    </div>
                );
                break;
            case 'clear':
                setHistory([]);
                return;
            case '':
                output = null;
                break;
            default:
                output = <span className="text-red-500">Command not found: {cleanCmd}. Type 'help' for assistance.</span>;
        }

        setHistory((prev) => [...prev, { command: cmd, output }]);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleCommand(input);
        setInput('');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4 font-mono" onClick={() => inputRef.current?.focus()}>
            <Card className="w-full max-w-3xl bg-black border-zinc-800 shadow-2xl overflow-hidden min-h-[500px] flex flex-col">
                <CardHeader className="border-b border-zinc-800 p-3 bg-zinc-900 flex flex-row items-center gap-2 shrink-0">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <div className="ml-4 text-xs text-zinc-400">ayush@portfolio:~</div>
                </CardHeader>
                <CardContent className="p-6 text-green-400 text-lg flex-1 overflow-y-auto font-mono" style={{ fontFamily: "'Courier New', Courier, monospace" }}>
                    {/* Boot Sequence */}
                    {bootSequence.map((line, i) => (
                        <div key={i} className="mb-1 text-zinc-500">
                            <span className="text-green-600 mr-2">[OK]</span>
                            {line}
                        </div>
                    ))}

                    {/* Command History */}
                    {!isBooting && (
                        <>
                            <div className="my-4 border-t border-zinc-800/50" />
                            {history.map((item, i) => (
                                <div key={i} className="mb-4">
                                    <div className="flex items-center gap-2">
                                        <span className="text-pink-500">➜</span>
                                        <span className="text-cyan-400">~</span>
                                        <span className="text-yellow-400">{item.command}</span>
                                    </div>
                                    <div className="mt-1 ml-6">{item.output}</div>
                                </div>
                            ))}

                            {/* Input Area */}
                            <form onSubmit={handleSubmit} className="flex items-center gap-2 mt-2">
                                <span className="text-pink-500">➜</span>
                                <span className="text-cyan-400">~</span>
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    className="bg-transparent border-none outline-none text-yellow-400 flex-1 caret-green-400"
                                    autoFocus
                                    spellCheck={false}
                                    autoComplete="off"
                                />
                            </form>
                        </>
                    )}
                    <div ref={bottomRef} />
                </CardContent>
            </Card>
        </div>
    );
};

export default TerminalHero;
