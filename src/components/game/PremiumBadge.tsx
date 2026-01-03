import { motion } from "framer-motion";
import { Crown } from "lucide-react";

interface PremiumBadgeProps {
  size?: "sm" | "md";
}

export function PremiumBadge({ size = "md" }: PremiumBadgeProps) {
  const sizes = {
    sm: "px-2 py-1 text-xs gap-1",
    md: "px-3 py-1.5 text-sm gap-1.5",
  };

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
  };

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className={`inline-flex items-center bg-gradient-secondary text-secondary-foreground rounded-full font-semibold ${sizes[size]}`}
    >
      <Crown className={iconSizes[size]} />
      <span>PREMIUM</span>
    </motion.div>
  );
}
