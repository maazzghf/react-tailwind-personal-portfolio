import { Brain, Code2, Layers, Rocket, ShieldCheck, Sparkles } from "lucide-react";


const highlights = [
  {
    icon: Code2,
    title: "Clean & Scalable Code",
    description:
      "Writing maintainable and scalable solutions following modern best practices and clean architecture principles.",
  },
  {
    icon: Rocket,
    title: "High Performance",
    description:
      "Optimizing applications for speed, efficiency, and seamless user experience across all devices.",
  },
  {
    icon: Brain,
    title: "Problem Solving",
    description:
        "Analyzing complex challenges and delivering efficient, real-world solutions.",
  },
  {
    icon: Sparkles,
    title: "Modern UI/UX",
    description:
        "Designing clean, responsive, and engaging user interfaces with attention to detail.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Reliability",
    description:
        "Implementing secure authentication, data protection, and stable system architecture.",
  },
  {
    icon: Layers,
    title: "Full-Stack Expertise",
    description:
        "Building complete digital products from intuitive front-end interfaces to robust back-end systems.",
  }   
]

export const About = () => {
    return <section id="about" className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* left column */}
                <div className="space-y-8">
                    <div className="animate-fade-in">
                        <span className="text-primary text-sm font-medium tracking-wider uppercase">About Me</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-primary">
                        Transforming ideas into reality,
                        <span className="font-serif italic font-normal text-white">
                           {" "} through clean and powerful code.
                        </span>
                    </h2>

                    <div className="space-y-4 text-muted-forground animate-fade-in animation-delay-200">
                        <p>
                            I design and develop modern, scalable web applications with a strong focus on performance,
                            clean architecture, and exceptional user experience. With 4 years of experience,
                            I help businesses transform ideas into reliable digital solutions.
                        </p>
                    </div>

                    <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
                        <p className="text-lg font-medium italic text-foreground">
                            "My mission is to create digital experiences that are not just functional, but truly delightful --
                            products that users love to use and developers love to maintain"
                        </p>
                    </div>
                </div>

                {/* right column */}
                <div className="grid sm:grid-cols-2 gap-6">
                    {highlights.map((item, i) => (
                        <div key={i} className="glass p-6 rounded-2xl animate-fade-in" 
                            style={{animationDelay: `${(i + 1) * 100}ms`}}
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                                <item.icon className="w-6 h-6 text-primary"/>
                            </div>
                            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                            <p className="text-sm text-muted-forground">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>;
}