
"use client";

import { ReactNode, useRef, useState } from "react";

function FeatureCard({ icon, title, description }: { icon: ReactNode, title: string, description: string }) {
    const divRef = useRef<HTMLDivElement>(null);
    const [isFocused, setIsFocused] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);
  
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!divRef.current) return;
  
      const div = divRef.current;
      const rect = div.getBoundingClientRect();
  
      setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };
  
    const handleFocus = () => {
      setIsFocused(true);
      setOpacity(1);
    };
  
    const handleBlur = () => {
      setIsFocused(false);
      setOpacity(0);
    };
  
    const handleMouseEnter = () => {
      setOpacity(1);
    };
  
    const handleMouseLeave = () => {
      setOpacity(0);
    };
  
    return (
      <div
        ref={divRef}
        onMouseMove={handleMouseMove}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative overflow-hidden rounded-xl border border-white/5 bg-white/5 px-8 py-10 shadow-2xl transition-all duration-300 hover:border-monarch-purple/10 hover:shadow-monarch-purple/10 group"
      >
        <div
          className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
          style={{
            opacity,
            background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(138, 43, 226, 0.15), transparent 40%)`,
          }}
        />
        
        <div className="relative z-10">
          <div className="mb-6 inline-flex p-3 rounded-xl bg-white/5 text-white border border-white/10 shadow-inner group-hover:scale-110 group-hover:bg-monarch-purple/10 transition-all duration-300">
            {icon}
          </div>
          <h3 className="text-xl font-bold mb-3 text-white group-hover:text-glow transition-all">{title}</h3>
          <p className="text-muted-foreground leading-relaxed group-hover:text-white/80 transition-colors">{description}</p>
        </div>
      </div>
    );
  }

  export default FeatureCard;