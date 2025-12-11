
"use client";

import React from "react";
import { ArrowRight, Shield, Zap, GitBranch } from "lucide-react";
import { CodePreview } from "../code-preview";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { motion } from "framer-motion";

interface FeatureSectionProps {
  title: string;
  description: string;
  details?: string;
  learnMoreLink?: string;
  codeSnippet?: string;
  imageOnRight?: boolean;
  index: number;
  badge: string;
  icon: React.ReactNode;
}

function FeatureSection({
  title,
  description,
  details,
  learnMoreLink,
  codeSnippet,
  imageOnRight = false,
  index,
  badge,
  icon,
}: FeatureSectionProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="py-24 relative"
    >
      {/* Connecting line for visual flow */}
      <div className={`absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-monarch-purple/20 to-transparent left-1/2 -translate-x-1/2 hidden lg:block`}></div>

      <div className={`container grid grid-cols-1 ${imageOnRight ? 'lg:grid-cols-[1fr_1fr]' : 'lg:grid-cols-[1fr_1fr]'} gap-12 lg:gap-24 items-center relative z-10`}>
        <div className={`space-y-8 ${imageOnRight ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="relative">
            <div className="p-8 rounded-2xl border-white/5 backdrop-blur-sm">
              <div className="inline-flex items-center px-3 py-1 rounded-full border border-white/20 bg-white/10 text-white text-sm font-medium mb-6 backdrop-blur-sm shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                {icon}
                <span className="ml-2">{badge}</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                <span className="hero-gradient-text text-glow">{title}</span>
              </h2>
            
              <p className="text-xl text-white/90 leading-relaxed mb-4 font-light">{description}</p>
              
              {/* {details && (
                <p className="text-muted-foreground leading-relaxed">{details}</p>
              )} */}
              
              {learnMoreLink && (
                <div className="pt-6">
                  <a 
                    href={learnMoreLink} 
                    className="inline-flex items-center text-white hover:text-monarch-blue gap-2 font-medium transition-colors group"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className={`${imageOnRight ? 'lg:order-2' : 'lg:order-1'}`}>
          {codeSnippet && (
            <div className="relative group perspective-1000">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-monarch-purple/20 to-monarch-blue/20 rounded-[2rem] blur-3xl opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>
              
              <div className="relative transform transition-transform duration-700 group-hover:rotate-y-2 group-hover:rotate-x-2 group-hover:scale-[1.02]">
                <div className="glass-panel rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#020617]/80">
                  {/* macOS Window Controls */}
                  <div className="bg-white/5 p-4 flex items-center gap-2 border-b border-white/5">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-sm"></div>
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-sm"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27C93F] shadow-sm"></div>
                    <div className="ml-4 text-xs text-muted-foreground font-mono opacity-70">
                      {imageOnRight ? "query.ts" : "schema.ts"}
                    </div>
                  </div>
                  
                  <CodePreview 
                    code={codeSnippet} 
                    language="typescript" 
                    showLineNumbers={true} 
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Features() {
  const typeSchemaSnippet = `import { createSchema, string, number, literal, objectId, createdAt, updatedAt } from "monarch-orm";

const userSchema = createSchema('users', {
  name: string(),
  email: string(),
  age: number(),
  role: literal("admin", "user").default("user"),
  profile: objectId(),
  createdAt: createdAt(),
  updatedAt: updatedAt()
});

// Type-safety guaranteed - no runtime surprises
type User = InferSchemaOutput<typeof userSchema>;`;

  const querySnippet = `// All queries are fully type-safe and autocompletable
const users = await collections.users.find({
    role: "admin",
    createdAt: { $gt: new Date("2023-01-01") }
  })
  .sort({ createdAt: "desc" })
  .populate({ profile: true })
  .limit(10);

// 'users' is fully typed with proper references
users.forEach(user => {
  console.log(user.profile.bio); // Typed!
});`;

  const migrationSnippet = `// Create a new migration
const migration = monarch.createMigration({
  name: "add-verification-fields",
  up: async (db) => {
    await db.updateSchema("users", {
      // Add new fields to existing schema
      fields: {
        isVerified: MonarchSchema.Boolean.default(false),
        verificationToken: MonarchSchema.String.optional(),
      }
    });
    
    // Backfill data if needed
    await db.updateMany({
      collection: "users",
      where: { email: { $contains: "@verified.com" } },
      data: { isVerified: true }
    });
  }
});`;

  return (
    <section id="features" className="relative bg-transparent pt-0 py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 stars-bg opacity-20"></div>
      <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-[0.05]"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <FeatureSection
          index={0}
          badge="Type Safety"
          icon={<Shield className="w-4 h-4" />}
          title="Type safety from schema to query results"
          description="Define your MongoDB schema once, get complete type safety everywhere."
          details="No more type errors at runtime despite using TypeScript. MonarchORM maintains complete type safety from schema definition to query results, providing accurate IntelliSense in your IDE and catching errors before they happen."
          learnMoreLink="/docs/type-safety"
          codeSnippet={typeSchemaSnippet}
          imageOnRight={false}
        />
        
        <FeatureSection
          index={1}
          badge="Fluent API"
          icon={<Zap className="w-4 h-4" />}
          title="Intuitive queries with zero compromises"
          description="Write MongoDB queries with confidence using autocompletion and validation."
          details="MonarchORM's fluent query builder provides autocomplete for operators and fields, catches errors at compile time, and maintains the full power of MongoDB's query capabilities without sacrificing flexibility."
          learnMoreLink="/docs/queries"
          codeSnippet={querySnippet}
          imageOnRight={true}
        />
        
        <FeatureSection
          index={2}
          badge="Migrations"
          icon={<GitBranch className="w-4 h-4" />}
          title="Painless schema evolution"
          description="Evolve your database schema with confidence using type-safe migrations."
          details="MonarchORM provides tools to safely update schemas, validate existing data, and ensure backward compatibility, making migrations less painful and error-prone."
          learnMoreLink="/docs/migrations"
          codeSnippet={migrationSnippet}
          imageOnRight={false}
        />
      </div>
    </section>
  );
}
