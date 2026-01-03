import { motion } from "framer-motion";

export function Logo({ size = "lg" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "text-3xl",
    md: "text-5xl",
    lg: "text-7xl md:text-8xl",
  };

  return (
    <motion.div
      initial={{ scale: 0, rotate: -10 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="relative"
    >
      <h1 className={`${sizes[size]} font-black tracking-tight`}>
        <span className="text-gradient-primary">PA</span>
        <span className="text-gradient-secondary">NI</span>
        <span className="text-gradient-primary">KA</span>
      </h1>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="absolute -top-2 -right-4 text-2xl"
      >
        ⚡
      </motion.div>
    </motion.div>
  );
}
