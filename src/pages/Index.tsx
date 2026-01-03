import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Users, Plus, Settings, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/game/Logo";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-dark relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-secondary/20 blur-[120px]"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4"
        >
          <Logo size="lg" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-muted-foreground text-lg md:text-xl text-center mb-12 max-w-md"
        >
          Gra imprezowa, która wywróci Wasze wybory do góry nogami! 🎉
        </motion.p>

        <div className="flex flex-col gap-4 w-full max-w-sm">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button
              onClick={() => navigate("/create")}
              size="xl"
              className="w-full"
            >
              <Plus className="w-6 h-6" />
              Stwórz pokój
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Button
              onClick={() => navigate("/join")}
              variant="outline"
              size="xl"
              className="w-full"
            >
              <Users className="w-6 h-6" />
              Dołącz do pokoju
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4 mt-4"
          >
            <Button
              onClick={() => navigate("/premium")}
              variant="secondary"
              className="flex-1"
            >
              <Sparkles className="w-5 h-5" />
              Premium
            </Button>
            <Button
              onClick={() => navigate("/settings")}
              variant="glass"
              size="icon"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 text-center"
        >
          <p className="text-muted-foreground text-sm">
            Wersja 1.0 • Made with ⚡ by Panika Team
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Index;