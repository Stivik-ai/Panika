import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnswerButtonProps {
  label: string;
  text: string;
  index: number;
  isSelected?: boolean;
  isCorrect?: boolean;
  isRevealed?: boolean;
  value?: number;
  onClick?: () => void;
  disabled?: boolean;
}

const labelColors = [
  "bg-gradient-primary text-primary-foreground",
  "bg-gradient-secondary text-secondary-foreground",
  "bg-gradient-accent text-accent-foreground",
  "bg-warning text-warning-foreground",
];

export function AnswerButton({
  label,
  text,
  index,
  isSelected = false,
  isCorrect,
  isRevealed = false,
  value,
  onClick,
  disabled = false,
}: AnswerButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-300",
        isSelected && !isRevealed && "border-primary glow-primary bg-primary/10",
        !isSelected && !isRevealed && "border-border bg-card hover:border-muted-foreground",
        isRevealed && isCorrect && "border-success bg-success/20",
        isRevealed && !isCorrect && isSelected && "border-destructive bg-destructive/20",
        disabled && "cursor-default"
      )}
    >
      <div className={cn(
        "w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg",
        labelColors[index % labelColors.length]
      )}>
        {label}
      </div>
      <span className="flex-1 text-left text-lg font-medium">{text}</span>
      {isRevealed && value !== undefined && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={cn(
            "font-bold text-lg",
            value > 0 && "text-success",
            value < 0 && "text-destructive",
            value === 0 && "text-muted-foreground"
          )}
        >
          {value > 0 ? `+${value}` : value}
        </motion.span>
      )}
    </motion.button>
  );
}
