import { AlertCircle, CheckCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "../components/Button";
import { useState } from "react";
import emailjs from '@emailjs/browser';

const contactInfo = [
    {
        icon: Mail,
        label: "Email",
        value: "maza@gmail.com",
        href: "mailto:maza@gmail.com",
    },
    {
        icon: Phone,
        label: "Phone",
        value: "+212 722050369",
        href: "tel:+212722050369",
    },
    {
        icon: MapPin,
        label: "Location",
        value: "Morocco",
        href: "#",
    },
]

export const Contact = () => {
    const [formData, setformData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [isLoading, setisLoading] = useState(false);
    const [submitStatus, setsubmitStatus] = useState({
        type: null, 
        message: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        setisLoading(true);
        setsubmitStatus({type: null, message: ""})
        try {
            const serviceId = import.meta.env.VITE_EMAILSJS_SERVICE_ID;
            const templateId = import.meta.env.VITE_EMAILSJS_TEMPLATE_ID;
            const publicKey = import.meta.env.VITE_EMAILSJS_PUBLIC_KEY;

            if(!serviceId || !templateId || !publicKey ) {
                throw new Error(
                    "EmailJS configuration is missing. Please check your enviroment variable"
                )
            }

            await emailjs.send(serviceId, templateId, {
                name: formData.name,
                email: formData.email,
                message: formData.message,
            }, publicKey)

            setsubmitStatus({
                type: "success",
                message: "Message sent successfully! I'll get back to you soon."
            });
            setformData({name: "", email: "", message: ""})
        } catch (err) {
            console.error("Emailjs error:", err);
            setsubmitStatus({
                type: "error",
                message: err.text ||  err.message || "Failed to send message. Please try again later."
            });
        } finally {
            setisLoading(false)
        }
    }

    return <section id="contact" className="py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"/>
        </div>
        <div className="container mx-auto px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-primary text-sm font-medium tracking-wider">
                    Get In Touch
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in text-primary">
                    Let's build{" "}
                    <span className="font-serif italic font-normal text-white">something great.</span>
                </h2>
                <p className="text-muted-forground animate-fade-in animation-delay-300">
                    Have a project in min? I'd love to hear about it. Send me a message and let's discuss ho we can work together.
                </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                <div className="glass p-8 rounded-3xl border border-primary/30 animate-fade-in animation-delay-300">
                    <form action="" className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium">Name</label>
                            <input id="name" value={formData.name} onChange={(e) => setformData({...formData, name: e.target.value})} required placeholder="Your name..." type="text" className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"/>
                        </div>
                        <div>
                            <label htmlFor="email">Email</label>
                            <input id="email" value={formData.email} onChange={(e) => setformData({...formData, email: e.target.value})} type="email" required placeholder="your@email.com" className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"/>
                        </div>
                        <div>
                            <label htmlFor="message">Message</label>
                            <textarea rows={5} id="message" value={formData.message} onChange={(e) => setformData({...formData, message: e.target.value})} type="text" required placeholder="Your meassage..." className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"/>
                        </div>
                        <Button className="w-full" type="submit" size="lg" disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    Sending...
                                </>
                            ) : (
                                    <>
                                        Send Message
                                        <Send className="w-5 h-5"/>
                                    </>
                                )
                            }
                        </Button>

                        {
                            submitStatus.type && (
                                <div className={`flex items-center gap-3 p-4 rounded-xl ${
                                    submitStatus.type === "success"
                                        ? "bg-green-500/10 border border-green-500/20 text-green-500"
                                        : "bg-red-500/10 border border-red-500/20 text-red-500"
                                }`}>
                                    {submitStatus.type === "success" ? (
                                        <CheckCircle className="w-5 h-5 flex-shrink-0"/>
                                    ) : (
                                        <AlertCircle className="w-5 h-5 flex-shrink-0"/>
                                    )}
                                    <p className="text-sm">{submitStatus.message}</p>
                                </div>
                            )
                        }
                    </form>
                </div>

                <div className="space-y-6 animate-fade-in animation-delay-400">
                    <div className="glass rounded-3xl p-8">
                        <h3 className="text-xl font-semibold mb-6">
                            Contact Information
                        </h3>
                        <div className="space-y-4">
                            {contactInfo.map((item, i) => (
                                <a href={item.href} key={i} className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group">
                                        <item.icon className="w-5 h-5 text-primary"/>
                                    </div>
                                    <div className="text-sm text-muted-forground">
                                        {item.label}
                                    </div>
                                    <div className="font-medium">
                                        {item.value}
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="glass rounded-3xl p-8 border border-primary/30">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"/>
                            <span className="font-medium">Currently Available</span>
                        </div>
                        <p>
                            I'm currently open to new opportunities and exciting projects.
                            whether you need a full-time engineer or a freelancer consultant,
                            let's talk!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>;
}


