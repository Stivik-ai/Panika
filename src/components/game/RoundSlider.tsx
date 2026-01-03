import { Slider } from "@/components/ui/slider";
import { motion } from "framer-motion";

interface RoundSliderProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  isPremium: boolean;
}

export function RoundSlider({ value, onChange, min, max, isPremium }: RoundSliderProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-muted-foreground font-medium">Liczba rund</span>
        <motion.span
          key={value}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          className="text-2xl font-bold text-primary"
        >
          {value}
        </motion.span>
      </div>
      
      <Slider
        value={[value]}
        onValueChange={(vals) => onChange(vals[0])}
        min={min}
        max={max}
        step={1}
        className="w-full"
      />
      
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>{min}</span>
        <span>{max} {!isPremium && "(Premium: do 25)"}</span>
      </div>
    </div>
  );
}
