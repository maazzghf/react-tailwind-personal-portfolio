import { ArrowRight, ChevronDown, Download, Github, Instagram, Linkedin } from "lucide-react";
import { Button } from "../components/Button";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const skills = [
    "JavaScript",
    "TypeScript",
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "PHP",
    "Laravel",
    "MySQL",
    "Git",
    "Linux",
    "Vercel",
    "Figma",
    "WordPress",
    "Vite",
    "REST APIs",
    "GitHub",
    "Responsive Design",
    "UI/UX Design",
    "SEO Basics",
    
]

export const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden">
            {/* bg */}
            <div className="absolute inset-0">
                <img src="/hero-bg.png" alt="Hero image" className="w-full h-full object-cover opacity-40"/>
                <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
            </div>
            {/* greeen dots */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(30)].map((_, i) => (
                    <div key={i} className="absolute w-1.5 h-1.5 rounded-full opacity-60" 
                        style={{
                            backgroundColor: "#16A34A",
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * 5}s`,
                        }}
                    />
                ))}
            </div>

            {/* content */}
            <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* left column text content */}
                    <div className="space-y-8">
                        <div className="animate-fade-in">
                           <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                                Full Stack - Building Modern Web Apps
                           </span>
                        </div>
                        {/* headline  */}
                        <div className="space-y-4">
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                                Crafting <span className="text-primary glow-text">modern</span>
                                <br />
                                    degital experience 
                                <br />
                                <span className="font-serif italic font-normal text-white">with precision.</span>
                            </h1>
                            <p className="text-lg text-muted-forground max-w-lg animate-fade-in animation-delay-200">
                                I’m Ilyass, also known as Maza, a Full Stack Developer with over 4 years of experience building modern,
                                scalable, and user-focused web applications. I specialize in creating efficient back-end systems and clean,
                                responsive front-end interfaces that deliver real business value. Passionate about technology and continuous learning,
                                I focus on writing optimized code, solving complex problems, and transforming ideas into powerful
                            </p>
                        </div>
                        {/* CTAs */}
                        <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
                            <Button size="lg" className="cursor-pointer">
                                Contact Me <ArrowRight className="w-5 h-5"/>
                            </Button>
                            <AnimatedBorderButton>
                                <Download className="w-5 h-5"/>
                                Download Cv
                            </AnimatedBorderButton>
                        </div>

                        {/* social links  */}
                        <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
                            <span className="text-sm text-muted-forground">Follow me: </span>
                            {[
                                {icon: Github, href: "#"},
                                {icon: Instagram, href: "#"},
                                {icon: Linkedin, href: "#"},
                            ].map((social, i) => (
                                <a href={social.href} key={i} className="p-2 rounded-full glass hover:bg-primary/20 hover:text-primary transition-all duration-300">
                                    {<social.icon className="w-5 h-5" />}
                                </a>
                            ))}
                        </div>
                    </div>
                    {/* right column profile image */}
                    <div className="relative animate-fade-in animation-delay-300">
                        {/* profile image */}
                        <div className="relative max-w-md mx-auto">
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse"/>
                            <div className="relative glass rounded-3xl p-2 glow-border">
                                <img src="/logo.png" alt="Maza" />

                                {/* floating badge */}
                                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"/>
                                        <span className="text-sm font-medium">
                                            Available for work
                                        </span>
                                    </div>
                                </div>
                                {/* stats badge */}
                                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                                    <div className="text-2xl font-bold text-primary">4+</div>
                                    <div className="text-xs text-muted-forground">
                                        Years Exp.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Skills section */}
                <div className="mt-20 animate-fade-in animation-delay-600">
                    <p className="text-sm text-muted-forground mb-6 text-center">Technolgies I work with</p>
                    <div className="relative overflow-hidden">
                        <div className="flex animate-marquee">
                            {[...skills, ...skills].map((skill, i) => (
                                <div key={i} className="flex-shrink-0 px-8 py-4">
                                    <span className="text-xl font-semibold text-muted-forground/50 hover:text-muted-forground transition-colors">{skill}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
                <a href="#about" className="flex flex-col items-center gap-2 text-muted-forground hover:text-primary">
                    <span className="text-xs uppercase tracking-wider">Scroll</span>
                    <ChevronDown className="w-6 h-6 animate-bounce"/>
                </a>
            </div>
        </section>
    );
}