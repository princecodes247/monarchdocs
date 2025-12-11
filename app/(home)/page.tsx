
"use client";

import Hero from './_components/hero2';
import { Button } from '@/components/ui/button';
import { ChevronRight, Code, Database, Rocket, Shield, Sparkles, Zap } from 'lucide-react';
import FeatureCard from './_components/feature-card';
import ComparisonRow from './_components/comparison-row';
import { Features } from './_components/features';
import { CommunitySection } from './_components/community-section';
import { Footer } from './_components/footer';
import { motion } from 'framer-motion';

export default function HomePage() {
  return (
    <main className='-mt-14 overflow-x-hidden'>
      <Hero/>
      
      <Features/>
      

      <section className="container max-w-7xl mx-auto px-4 py-32 relative">
        <div className="absolute inset-0 bg-monarch-purple/5 blur-[100px] -z-10 rounded-full opacity-30"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            <span className="hero-gradient-text text-glow">Why Developers Choose Monarch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Built for modern applications that demand speed, safety, and developer experience.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          <FeatureCard
            icon={<Zap className="h-6 w-6" />}
            title="Lightning Fast"
            description="Optimized queries and efficient caching for blazing-fast performance that scales with your app."
          />
          <FeatureCard
            icon={<Shield className="h-6 w-6" />}
            title="Type-Safe"
            description="End-to-end TypeScript support with static type checking for your MongoDB schemas and queries."
          />
          <FeatureCard
            icon={<Code className="h-6 w-6" />}
            title="Developer Friendly"
            description="Intuitive API designed for humans, with excellent IDE support and comprehensive documentation."
          />
          <FeatureCard
            icon={<Database className="h-6 w-6" />}
            title="Seamless Integration"
            description="Define complex schemas with ease, including nested objects, arrays, and relationships."
          />
          <FeatureCard
            icon={<Sparkles className="h-6 w-6" />}
            title="Auto-completion"
            description="Enjoy intelligent auto-completion for your models, queries, and updates directly in your editor."
          />
          <FeatureCard
            icon={<Rocket className="h-6 w-6" />}
            title="Easy Migration"
            description="Seamlessly migrate from other ORMs or native drivers with our compatibility layer and tools."
          />
        </div>
      </section>

      <section className="container max-w-6xl mx-auto px-4 py-24 mb-32 relative">
        <div className="absolute -right-40 top-20 w-96 h-96 bg-monarch-blue/10 blur-[100px] rounded-full -z-10"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            <span className="hero-gradient-text text-glow">Unmatched Speed</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Monarch ORM outperforms other popular ODMs, providing lightning-fast query execution and minimal overhead.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 items-center justify-between">
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                  <span>Monarch ORM</span>
                  <span className="text-white">100% Performance</span>
                </div>
                <div className="h-4 w-full bg-secondary/30 rounded-full overflow-hidden backdrop-blur-sm border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-monarch-purple to-monarch-blue relative"
                  >
                    <div className="absolute inset-0 bg-white/20 shimmer"></div>
                  </motion.div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm font-medium text-muted-foreground">
                  <span>Prisma</span>
                  <span>70%</span>
                </div>
                <div className="h-4 w-full bg-secondary/30 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '70%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                    className="h-full bg-gray-500/50"
                  ></motion.div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm font-medium text-muted-foreground">
                  <span>Mongoose</span>
                  <span>60%</span>
                </div>
                <div className="h-4 w-full bg-secondary/30 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '60%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                    className="h-full bg-gray-500/30"
                  ></motion.div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-monarch-purple to-monarch-blue blur-[60px] opacity-20 animate-pulse"></div>
              <div className="glass-panel p-12 rounded-2xl text-center border border-white/10 relative z-10">
                <span className="block text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-2">2x</span>
                <span className="text-2xl font-medium text-muted-foreground">Faster Queries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-32 relative overflow-hidden py-20">
        <div className="container max-w-screen-lg mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              <span className="hero-gradient-text text-glow">Monarch ORM vs. Others</span>
            </h2>
            <p className="text-xl text-muted-foreground">See how we stack up against the competition.</p>
          </motion.div>
          
          <div className="glass-panel rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="p-6 text-left bg-white/5 border-b border-white/10 text-lg font-semibold text-white">Features</th>
                    <th className="p-6 text-center bg-monarch-purple/10 border-b border-white/10 text-lg font-bold text-monarch-purple">Monarch ORM</th>
                    <th className="p-6 text-center bg-white/5 border-b border-white/10 text-lg font-semibold text-muted-foreground">Native Driver</th>
                    <th className="p-6 text-center bg-white/5 border-b border-white/10 text-lg font-semibold text-muted-foreground">Mongoose</th>
                  </tr>
                </thead>
                <tbody>
                  <ComparisonRow
                    feature="Type Safety"
                    checklist={[true, false, false]}
                  />
                  <ComparisonRow
                    feature="MongoDB Support"
                    checklist={[true, true, true]}
                  />
                  <ComparisonRow
                    feature="Query Performance"
                    checklist={[true, true, false]}
                  />
                  <ComparisonRow
                    feature="Schema Definition"
                    checklist={[true, false, true]}
                  />
                  <ComparisonRow
                    feature="IDE Autocompletion"
                    checklist={[true, false, false]}
                  />
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Build Faster Section */}
      <section className="mx-auto py-32 mb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-monarch-purple/5 to-transparent"></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
        
        <div className="relative z-10 text-center container max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
              <span className="hero-gradient-text text-glow">Ready to Build Faster?</span>
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Try our ORM today and experience the difference. Whether you&apos;re migrating from another tool or starting fresh, you&apos;ll love the simplicity and speed.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Button size="lg" className="h-14 px-10 text-lg button-glow gap-2 bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20">
                Start Building Now
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="secondary" className="h-14 px-10 text-lg border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-sm">
                See the Benchmarks
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <CommunitySection/> */}
      {/* Footer */}
      <Footer/>
    </main>
  );
}
