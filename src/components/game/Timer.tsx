import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TimerProps {
  seconds: number;
  maxSeconds: number;
}

export function Timer({ seconds, maxSeconds }: TimerProps) {
  const percentage = (seconds / maxSeconds) * 100;
  const isLow = seconds <= 5;

  return (
    <div className="relative w-20 h-20">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
        <circle
          cx="18"
          cy="18"
          r="16"
          fill="none"
          className="stroke-muted"
          strokeWidth="2"
        />
        <motion.circle
          cx="18"
          cy="18"
          r="16"
          fill="none"
          className={cn(
            "transition-colors duration-300",
            isLow ? "stroke-destructive" : "stroke-primary"
          )}
          strokeWidth="2"
          strokeDasharray={100}
          strokeDashoffset={100 - percentage}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.span
          key={seconds}
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={cn(
            "text-2xl font-bold",
            isLow ? "text-destructive animate-pulse" : "text-foreground"
          )}
        >
          {seconds}
        </motion.span>
      </div>
    </div>
  );
}
