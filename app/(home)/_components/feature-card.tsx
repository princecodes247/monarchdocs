
import { ReactNode } from "react";

function FeatureCard({ icon, title, description }: { icon: ReactNode, title: string, description: string }) {
    return (
      <div className="glass-panel p-6 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-monarch-purple/20 hover:border-monarch-purple/30 group relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-monarch-purple/5 to-monarch-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="relative z-10">
          <div className="feature-icon-wrapper mb-4 inline-flex p-3 rounded-lg bg-secondary/50 text-primary group-hover:text-white group-hover:bg-gradient-to-r group-hover:from-monarch-purple group-hover:to-monarch-blue transition-all duration-300">
            {icon}
          </div>
          <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-glow transition-all">{title}</h3>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
    );
  }

  export default FeatureCard;