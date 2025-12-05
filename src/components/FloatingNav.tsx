import { Home, User, Briefcase, Mail } from 'lucide-react';
import { Button } from "@/components/ui/button";

const FloatingNav = () => {
    const navItems = [
        { icon: Home, label: 'Home', href: '#home' },
        { icon: User, label: 'About', href: '#about' },
        { icon: Briefcase, label: 'Work', href: '#work' },
        { icon: Mail, label: 'Contact', href: '#contact' },
    ];

    return (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
            <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md border border-white/10 p-2 rounded-full shadow-lg">
                {navItems.map((item) => (
                    <Button
                        key={item.label}
                        variant="ghost"
                        size="icon"
                        className="rounded-full text-zinc-400 hover:text-cyan-400 hover:bg-white/10 transition-all duration-300 hover:scale-110"
                        asChild
                    >
                        <a href={item.href} aria-label={item.label}>
                            <item.icon className="w-5 h-5" />
                        </a>
                    </Button>
                ))}
            </div>
        </div>
    );
};

export default FloatingNav;
