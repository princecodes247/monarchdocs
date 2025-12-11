
"use client";

import { ArrowRight, Github, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodePreview } from "./code-preview";
import Link from "next/link";
import { externalLinks } from "@/lib/constants";
import { motion } from "framer-motion";

const codeExample = `import { createSchema, createClient, createDatabase, string, number, createdAt } from 'monarch-orm';

// Define your schema with full type safety
const users = createSchema('users', {
  name: string(),
  email: string(),
  age: number(),
  createdAt: createdAt()
});

// Create a client and connect to your MongoDB database
const client = createClient(
                  'mongodb://localhost:27017/my-database'
                  );
const { collections } = createDatabase(client, { users });

// Query with type-safe methods
const users = await collections.users
  .find({ age: { $gte: 21 } })
  .sort({ createdAt: -1 })
  .limit(10);
`;

export default function Hero() {
  return (
    <section className="relative pt-32 pb-40 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 -z-10 bg-[#020617]"></div>
      <div className="absolute inset-0 -z-10 stars-bg opacity-30"></div>
      <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-[0.15]"></div>
      
      {/* Spotlight Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-monarch-purple/20 blur-[120px] rounded-full mix-blend-screen animate-spotlight opacity-0"></div>
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-monarch-blue/20 blur-[100px] rounded-full mix-blend-screen animate-spotlight opacity-0" style={{ animationDelay: "1s" }}></div>
      </div>

      <div className="container relative max-w-7xl z-10 px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 text-center lg:text-left max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="hero-pill mb-8 group cursor-default"
            >
              <Sparkles className="h-3.5 w-3.5 mr-2 text-monarch-purple group-hover:text-monarch-blue transition-colors" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                The Future of MongoDB & TypeScript
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tighter leading-[1] text-white"
            >
              Build Faster with <br />
              <span className="hero-gradient-text text-glow relative inline-block">
                Monarch ORM
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-monarch-purple opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="transparent" />
                </svg>
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-light"
            >
              Experience the perfect fusion of <span className="text-white font-medium">MongoDB flexibility</span> and <span className="text-white font-medium">TypeScript safety</span>. No compromises, just pure developer joy.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-5 justify-center lg:justify-start"
            >
              <Button size="lg" className="h-14 px-8 text-lg shimmer-button border-0 text-white shadow-2xl shadow-monarch-purple/20 gap-2 rounded-full">
                Start Building <ArrowRight className="h-5 w-5" />
              </Button>
              <Link href={externalLinks.github}>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg gap-2 border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-md rounded-full text-white hover:text-white">
                  <Github className="h-5 w-5" /> Star on GitHub
                </Button>
              </Link>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.4, type: "spring", bounce: 0.2 }}
            className="flex-1 w-full max-w-2xl lg:max-w-none perspective-1000"
          >
            <div className="relative group">
              {/* Glow behind the code window */}
              <div className="absolute -inset-4 bg-gradient-to-r from-monarch-purple/30 to-monarch-blue/30 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-700"></div>
              
              <div className="relative glass-panel rounded-xl overflow-hidden border border-white/10 shadow-2xl transform transition-transform duration-500 group-hover:scale-[1.01] group-hover:-translate-y-1">
                {/* Window Controls */}
                <div className="bg-black/40 p-4 flex items-center gap-2 border-b border-white/5">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-sm"></div>
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-sm"></div>
                  <div className="w-3 h-3 rounded-full bg-[#27C93F] shadow-sm"></div>
                  <div className="ml-4 text-xs text-muted-foreground font-mono">user.model.ts</div>
                </div>
                <CodePreview 
                  code={codeExample} 
                  title=""
                  showLineNumbers={true}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
