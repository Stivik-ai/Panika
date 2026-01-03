import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Crown, Check, Zap, Sparkles, Infinity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/game/Logo";
import { GlowingCard } from "@/components/game/GlowingCard";

const Premium = () => {
  const navigate = useNavigate();

  const freeFeatures = [
    "350 pytań",
    "Do 10 rund na grę",
    "Podstawowe rangi",
  ];

  const premiumFeatures = [
    "800+ pytań (i rośnie!)",
    "Do 25 rund na grę",
    "Wszystkie kategorie pytań",
    "Priorytetowe wsparcie",
    "Przyszłe: własne pytania",
  ];

  const handlePurchase = (type: "monthly" | "lifetime") => {
    // Will integrate with payment system
    console.log(`Purchasing: ${type}`);
  };

  return (
    <div className="min-h-screen bg-gradient-dark relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-secondary/15 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-accent/10 blur-[120px] rounded-full" />
      
      <div className="relative z-10 min-h-screen flex flex-col px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <Logo size="sm" />
          <div className="w-12" />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Crown className="w-8 h-8 text-secondary" />
            <h1 className="text-4xl font-black text-gradient-secondary">
              PREMIUM
            </h1>
          </div>
          <p className="text-muted-foreground">
            Odblokuj pełny potencjał Paniki!
          </p>
        </motion.div>

        {/* Comparison */}
        <div className="grid gap-4 mb-8">
          {/* Free tier */}
          <GlowingCard delay={0.3}>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-muted-foreground" />
              <h3 className="text-lg font-bold">Wersja darmowa</h3>
            </div>
            <ul className="space-y-2">
              {freeFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-muted-foreground">
                  <Check className="w-4 h-4" />
                  {feature}
                </li>
              ))}
            </ul>
          </GlowingCard>

          {/* Premium tier */}
          <GlowingCard glowColor="secondary" delay={0.4}>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-secondary" />
              <h3 className="text-lg font-bold text-secondary">Panika Premium</h3>
            </div>
            <ul className="space-y-2">
              {premiumFeatures.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-foreground">
                  <Check className="w-4 h-4 text-success" />
                  {feature}
                </li>
              ))}
            </ul>
          </GlowingCard>
        </div>

        {/* Pricing */}
        <div className="space-y-4 max-w-md mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button
              onClick={() => handlePurchase("monthly")}
              variant="outline"
              size="xl"
              className="w-full flex-col h-auto py-4 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
            >
              <span className="text-2xl font-black">14,99 zł</span>
              <span className="text-sm opacity-80">miesięcznie</span>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Button
              onClick={() => handlePurchase("lifetime")}
              variant="secondary"
              size="xl"
              className="w-full flex-col h-auto py-4 relative overflow-hidden"
            >
              <motion.div
                className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold px-2 py-1 rounded-bl-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8 }}
              >
                NAJLEPSZY
              </motion.div>
              <div className="flex items-center gap-2">
                <Infinity className="w-5 h-5" />
                <span className="text-2xl font-black">29,99 zł</span>
              </div>
              <span className="text-sm opacity-80">dożywotni dostęp</span>
            </Button>
          </motion.div>
        </div>

        {/* Info */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-sm text-muted-foreground mt-8"
        >
          💡 Wystarczy, że host ma Premium – wtedy cały pokój gra w trybie Premium!
        </motion.p>
      </div>
    </div>
  );
};

export default Premium;