import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowingCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "primary" | "secondary" | "accent";
  delay?: number;
}

export function GlowingCard({ 
  children, 
  className, 
  glowColor = "primary",
  delay = 0 
}: GlowingCardProps) {
  const glowClasses = {
    primary: "glow-primary",
    secondary: "glow-secondary",
    accent: "glow-accent",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: "easeOut" }}
      className={cn(
        "relative rounded-2xl bg-card border border-border p-6",
        glowClasses[glowColor],
        className
      )}
    >
      {children}
    </motion.div>
  );
}
