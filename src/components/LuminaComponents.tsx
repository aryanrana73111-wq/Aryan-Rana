import React, { useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';
import { useNavigate } from 'react-router-dom';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  className?: string;
}

export const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 150,
  strength = 3,
  className = ""
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;

    if (Math.abs(distanceX) < width / 2 + padding && Math.abs(distanceY) < height / 2 + padding) {
      mouseX.set(distanceX / strength);
      mouseY.set(distanceY / strength);
    } else {
      mouseX.set(0);
      mouseY.set(0);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y, filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.05))', willChange: 'transform' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const CTAButton: React.FC<{ label: string; to?: string; className?: string }> = ({ label, to, className = "" }) => {
  const navigate = useNavigate();
  return (
    <motion.button
      whileHover={{ scale: 1.05, filter: 'brightness(1.2)' }}
      whileTap={{ scale: 0.95 }}
      onClick={() => to && navigate(to)}
      className={`rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white shadow-[0px_4px_4px_rgba(255,255,255,0.1),4px_4px_12px_rgba(255,255,255,0.1)_inset] outline outline-1 outline-white/20 -outline-offset-[3px] transition-all duration-300 ${className}`}
      style={{
        background: 'linear-gradient(123deg, #0C0C0C 7%, #1A1A1A 37%, #2A2A2A 72%, #111111 100%)',
        border: '1px solid rgba(255,255,255,0.1)'
      }}
    >
      {label}
    </motion.button>
  );
};

export const FadeIn: React.FC<{
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: any;
  className?: string;
}> = ({ children, delay = 0, duration = 0.7, x = 0, y = 30, as = "div", className = "" }) => {
  const Component = motion.create(as);
  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px" }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </Component>
  );
};

export const AnimatedText: React.FC<{ text: string; className?: string }> = ({ text, className = "" }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  
  return (
    <p ref={ref} className={`relative leading-relaxed ${className}`}>
      {text.split('').map((char, i) => (
        <span key={i} className="relative">
          <span className="opacity-10">{char}</span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ delay: i * 0.003 }}
            className="absolute left-0 top-0 text-[#D7E2EA]"
          >
            {char}
          </motion.span>
        </span>
      ))}
    </p>
  );
};

export const GlassCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`backdrop-blur-xl bg-white/5 border border-white/10 rounded-[32px] sm:rounded-[40px] ${className}`}>
    {children}
  </div>
);
