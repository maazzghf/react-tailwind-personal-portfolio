import { Menu, X } from "lucide-react";
import { Button } from "../components/Button";
import { useEffect, useState } from "react";

const NavLinks = [
    { href: "#about", label: "About"},
    { href: "#projects", label: "Project"},
    { href: "#experience", label: "Experience"},
    { href: "#contact", label: "Contact"},
    // { href: "#testemonials", label: "Testemonials"},
];

export const Navbar = () => {
    const [isMobileMenuOpen, setisMobileMenuOpen] = useState(false);
    const [isScrolled, setisScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setisScrolled(window.scrollY > 50);
        }
        window.addEventListener("scroll", handleScroll);
        return () => window.addEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 transition-all duration-500 ${isScrolled ? "glass-strong py-3" : "bg-transparent py-5"}   z-50`}>
            <nav className="container mx-auto px-6 flex items-center justify-between">
                <a href="#" className="text-xl font-bold tracking-tight hover:text-primary">
                    MAZA <span className="text-primary">DEV</span>
                </a>

                {/* desktop nav */}
                <div className="hidden md:flex items-center gap-1">
                    <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
                        {NavLinks.map((link, index) => (
                            <a href={link.href} key={index} className="px-4 py-2 text-sm text-muted-forground hover:text-foreground rounded-full hover:bg-surface">
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>

                {/* cta button  */}
                <div className="hidden md:block">
                    <Button className="cursor-pointer" size="sm">Contact Me</Button>
                </div>

                {/* mobile menu button */}
                <button className="md:hidden p-2 text-foreground cursor-pointer" onClick={() => setisMobileMenuOpen((prev) => !prev)}>
                    {isMobileMenuOpen ? <X size={24}/> : <Menu size={24}/>}
                </button>
            </nav>

            {/* mobile menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden glass-strong animate-fade-in">
                    <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
                        {NavLinks.map((link, index) => (
                            <a onClick={() => isMobileMenuOpen(false)} href={link.href} key={index} className="text-lg text-muted-forground hover:text-foreground py-2">
                                {link.label}
                            </a>
                        ))}

                        <Button onClick={() => isMobileMenuOpen(false)} className="cursor-pointer">Contact Me</Button>
                    </div>
                </div>
            )}
        </header>
    );
} 