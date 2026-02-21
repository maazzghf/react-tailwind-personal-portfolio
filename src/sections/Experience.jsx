
const experience = [
    {
        period: "2020 - 2022",
        role: "Graphic Designer",
        company: "Freelance",
        description:
            "Designed professional visual identities, social media creatives, and marketing materials using Adobe Photoshop and Illustrator. Collaborated with clients to transform ideas into impactful and visually compelling designs, ensuring brand consistency and high-quality delivery.",
        technologies: ["Adobe Photoshop", "Adobe Illustrator"],
        current: false,
    },
    {
        period: "2022 - 2024",
        role: "Specialized Technician in IT Development",
        company: "Professional Training",
        description:
            "Completed a two-year professional training program focused on software development, database management, and modern web technologies. Gained strong foundations in programming, system architecture, and practical project implementation.",
        technologies: ["JavaScript", "PHP", "MySQL", "C#", "C", "HTML", "CSS"],
        current: false,
    },
    {
        period: "2024 - Present",
        role: "Full Stack Developer",
        company: "Freelance",
        description:
            "Developing and maintaining scalable web applications with a strong focus on performance, clean architecture, and user experience. Delivering end-to-end solutions — from designing intuitive front-end interfaces to building secure and efficient back-end systems. Collaborating with clients to transform business ideas into reliable digital products.",
        technologies: ["React", "Laravel", "Node.js", "MySQL", "Tailwind CSS"],
        current: true,
    }
]


export const Experience = () => {
    return <section id="experience" className="py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"/>

        <div className="container mx-auto px-6 relative z-10">
            {/* section header */}
            <div className="max-w-3xl mb-16">
                <span className="text-primary text-sm font-medium tracking-wider uppercase animate-fade-in">
                    Career Journey
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-primary">
                    Experience that <span className="font-serif italic font-normal text-white">{" "} speakes volumes.</span>
                </h2>
                <p className="text-muted-forground animate-fade-in animation-delay-200">
                    A timeline of my professional growth, from curious beginner to sennior engineer leading teams and building products at scale.
                </p>
            </div>

            {/* timeline */}
            <div className="relative">
                <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]"/>
                
                {/* experienc items */}
                <div className="space-y-12">
                    {experience.map((exp, i) => (
                        <div key={i} className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                            style={{animationDelay: `${(i + 1) * 150}ms`}}
                        >
                            {/* time line dot */}
                            <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                                {exp.current && (
                                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75"/>
                                )}
                            </div>

                            {/* content */}
                            <div className={`pl-8 md:pl-0 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}>
                                <div className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}>
                                    <span className="text-sm text-primary font-medium">{exp.period}</span>
                                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                                    <p className="text-muted-forground">{exp.company}</p>
                                    <p className="text-sm text-muted-forground mt-4">{exp.description}</p>
                                    <div className={`flex flex-wrap gap-2 mt-4 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                                        {exp.technologies.map((tag, i) => (
                                            <span key={i} className="px-3 py-1 bg-surface text-xs rounded-full text-muted-forground">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>;
}