import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface PlayerAvatarProps {
  nickname: string;
  isReady?: boolean;
  isHost?: boolean;
  score?: number;
  showScore?: boolean;
  size?: "sm" | "md" | "lg";
}

const colors = [
  "bg-gradient-primary",
  "bg-gradient-secondary",
  "bg-gradient-accent",
];

export function PlayerAvatar({ 
  nickname, 
  isReady = false, 
  isHost = false,
  score,
  showScore = false,
  size = "md" 
}: PlayerAvatarProps) {
  const colorIndex = nickname.charCodeAt(0) % colors.length;
  
  const sizes = {
    sm: "w-10 h-10 text-sm",
    md: "w-14 h-14 text-lg",
    lg: "w-20 h-20 text-2xl",
  };

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="flex flex-col items-center gap-2"
    >
      <div className="relative">
        <div className={cn(
          "rounded-full flex items-center justify-center font-bold text-primary-foreground",
          sizes[size],
          colors[colorIndex]
        )}>
          {nickname.charAt(0).toUpperCase()}
        </div>
        
        {isHost && (
          <div className="absolute -top-1 -right-1 text-lg">👑</div>
        )}
        
        {isReady && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-success flex items-center justify-center"
          >
            <Check className="w-4 h-4 text-success-foreground" />
          </motion.div>
        )}
      </div>
      
      <span className="text-sm font-medium text-foreground truncate max-w-[80px]">
        {nickname}
      </span>
      
      {showScore && score !== undefined && (
        <span className="text-xs font-bold text-primary">{score} pkt</span>
      )}
    </motion.div>
  );
}
