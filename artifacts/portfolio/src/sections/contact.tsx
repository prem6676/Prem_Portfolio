import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaLinkedin, FaGithub, FaCheckCircle } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      (e.target as HTMLFormElement).reset();
      
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold heading-display mb-4">
                GET IN <span className="text-primary glow-orange">TOUCH</span>
              </h2>
              <div className="w-20 h-1 bg-primary mb-6" />
              <p className="text-white/70 text-lg">
                Have a project in mind, a question, or just want to say hi? I'm currently open for new opportunities.
              </p>
            </div>

            <div className="flex flex-col space-y-6 pt-4">
              <a href="mailto:contact@premkumar.com" className="flex items-center space-x-4 text-white/80 hover:text-primary transition-colors group w-fit">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-primary/20">
                  <FaEnvelope className="text-xl" />
                </div>
                <span className="text-lg">premkumarkalisetti@gmail.com</span>
              </a>
              <a href="#" className="flex items-center space-x-4 text-white/80 hover:text-primary transition-colors group w-fit">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-primary/20">
                  <FaLinkedin className="text-xl" />
                </div>
                <span className="text-lg">https://www.linkedin.com/in/prem-kumar-kalisetti-61908b27a/</span>
              </a>
              <a href="https://github.com/prem6676" className="flex items-center space-x-4 text-white/80 hover:text-primary transition-colors group w-fit">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-primary/20">
                  <FaGithub className="text-xl" />
                </div>
                <span className="text-lg">github.com/prem6676</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-card p-8 rounded-2xl">
              {success ? (
                <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in zoom-in duration-500">
                  <FaCheckCircle className="text-6xl text-primary drop-shadow-[0_0_15px_rgba(255,107,0,0.8)]" />
                  <h3 className="text-2xl font-bold heading-display">Message Sent</h3>
                  <p className="text-white/70">I'll be in touch with you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80">Name</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all" placeholder="Your Name.." />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80">Email</label>
                      <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all" placeholder="example@gmail.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Subject</label>
                    <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all" placeholder="Project Inquiry" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Message</label>
                    <textarea required rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all resize-none" placeholder="Hello Prem..." />
                  </div>
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-orange-600 transition-colors shadow-[0_0_15px_rgba(255,107,0,0.3)] hover:shadow-[0_0_25px_rgba(255,107,0,0.5)] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center"
                  >
                    {loading ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}