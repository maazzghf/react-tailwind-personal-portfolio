import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const projects = [
    {
        title: "Portfolio Website",
        description: "I created a personal portfolio website using React.js, featuring smooth animations with Framer Motion and AOS. The design is modern and fully responsive, including interactive sections like a typewriter-effect introduction, smooth scrolling between sections, and visually engaging project showcases. The goal was to present my skills and projects in a clean, animated, and professional way that reflects my creative developer profile.",
        image: "/projects/project1.PNG",
        tags: ["React js", "Javascript", "Tailwind CSS"],
        link: "#",
        github: "#",
    },
    {
        title: "Ecomerce Website",
        description: "I developed an e-commerce website using Laravel, specifically designed for selling traditional Moroccan clothing such as Kaftans, Kimonos, and Jellabas. The website features a clean and elegant design that reflects Moroccan heritage, with product pages, a shopping cart, and a cash-on-delivery order system. The goal of the project was to provide a smooth and user-friendly shopping experience for high-end Moroccan fashion.",
        image: "/projects/project2.PNG",
        tags: ["php", "laravel", "Tailwind CSS", "MySQL"],
        link: "https://github.com/maazzghf",
        github: "https://github.com/maazzghf",
    },
    {
        title: "E-commerce Website",
        description: "Developed a modern e-commerce website using Laravel, tailored for selling electronics including smartphones and smartwatches. The platform features a clean and user-friendly interface, product catalog, shopping cart, and secure checkout system with Cash on Delivery. Focused on providing smooth navigation, responsive design, and an intuitive shopping experience for tech-savvy customers.",
        image: "/projects/project3.png",
        tags: ["PHP", "Laravel", "Tailwind CSS", "MySQL"],
        link: "https://mrroboot.com",
        github: "https://github.com/maazzghf",
    },
    {
        title: "Student Absence Tracking System",
        description: "I developed a Laravel-based web application for school administration to manage and track student absences. Teachers can register and log in to submit daily absence forms, including student names, number of absence days, absence percentage, and remarks. The system is designed to categorize data by academic level and group. At the end of each month, the administrator can view and print a detailed absence report through a clean and organized dashboard.",
        image: "/projects/project4.PNG",
        tags: ["PHP", "Laravel", "Tailwind CSS", "MySQL"],
        link: "https://github.com/maazzghf",
        github: "https://github.com/maazzghf",
    },
]


export const Project = () => {
    return <section id="projects" className="py-32 relative overflow-hidden">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"/>
        <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-hightlight/5 rounded-full blur-3xl"/>
        <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mx-auto max-w-3xl mb-16">
                <span className="text-primary text-sm font-medium tracking-wider uppercase animate-fade-in">Featured work</span>
                <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animation-delay-100 text-primary">
                    Projects that
                    <span className="font-serif italic font-normal text-white">{" "}make an impact.</span>
                </h2>
                <p className="text-muted-forground animated-fade-in animation-delay-200">
                    A selection of my recent work, from complex web applications to innovative tools that solve real-world problems.
                </p>
            </div>

            {/* project grid */}
            <div className="grid md:grid-cols-2 gap-8">
                {projects.map((project, i) => (
                    <div key={i} className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
                        style={{animationDelay: `${(i + 1) * 150}ms`}}
                    >
                        <div className="relative overflow-hidden aspect-video">
                            <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-900 group-hover:scale-110"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60"/>
                            <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <a href={project.link} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-forground transition-all">
                                    <ArrowUpRight className="w-5 h-5"/>
                                </a>
                                <a href={project.github} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-forground transition-all">
                                    <Github className="w-5 h-5"/>
                                </a>
                            </div>
                        </div>

                        {/* content */}
                        <div className="p-6 space-y-4">
                            <div className="flex items-start justify-between">
                                <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{project.title}</h3>
                                <ArrowUpRight className="w-5 h-5 text-muted-forground group-hover:text-primary group-hover:translate-x-1 group-hover:translate-y-1 transition-all"/>
                            </div>
                            <p className="text-muted-forground text-sm">{project.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag, i) => (
                                    <span key={i} className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border-border/50 text-muted-forground hover:border-primary/50 hover:text-primary transition-all duration-300">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* view all CTA */}
            <div className="text-center mt-12 animate-fade-in animation-delay-500">
                <AnimatedBorderButton>
                    View All Projects
                    <ArrowUpRight className="w-5 h-5"/>
                </AnimatedBorderButton>
            </div>
        </div>
    </section>;
}