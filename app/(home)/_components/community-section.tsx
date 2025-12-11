
"use client";

import { externalLinks } from "@/lib/constants";
import { Github, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

interface CommunityCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  color?: string;
  index: number;
}

function CommunityCard({
  icon,
  title,
  description,
  buttonText,
  buttonHref,
  color = "bg-muted",
  index,
}: CommunityCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-panel rounded-xl p-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-monarch-purple/10 border border-white/10 group"
    >
      <div className={`inline-flex items-center justify-center p-4 ${color} rounded-xl mb-6 transition-transform group-hover:scale-110 duration-300`}>
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>
      <a
        href={buttonHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center font-medium text-primary hover:text-primary/80 transition-colors group-hover:translate-x-1 duration-300"
      >
        {buttonText} →
      </a>
    </motion.div>
  );
}

export function CommunitySection() {
  return (
    <section id="community" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none"></div>
      <div className="container max-w-6xl mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            <span className="hero-gradient-text text-glow">Join Our Community</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get help, share ideas, and collaborate with other developers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <CommunityCard
            index={0}
            icon={<Github className="h-8 w-8 text-foreground" />}
            title="GitHub"
            description="Star the repo, report issues, and contribute to the codebase. Join our growing community of developers."
            buttonText="View Repository"
            buttonHref={externalLinks.github}
            color="bg-white/10"
          />

          <CommunityCard
            index={1}
            icon={<BookOpen className="h-8 w-8 text-monarch-purple" />}
            title="Documentation"
            description="Explore our comprehensive guides, tutorials, and API references to master Monarch ORM."
            buttonText="Read Docs"
            buttonHref="/docs"
            color="bg-monarch-purple/10"
          />
        </div>
      </div>
    </section>
  );
}
