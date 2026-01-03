import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Play, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/game/Logo";
import { GlowingCard } from "@/components/game/GlowingCard";
import { RoundSlider } from "@/components/game/RoundSlider";
import { PremiumBadge } from "@/components/game/PremiumBadge";

const CreateRoom = () => {
  const navigate = useNavigate();
  const [rounds, setRounds] = useState(5);
  
  // Mock premium status - will be connected to real auth later
  const hasPremium = false;
  const maxRounds = hasPremium ? 25 : 10;

  const handleCreateRoom = () => {
    // Generate room code and navigate to lobby
    const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    navigate(`/lobby/${roomCode}?host=true&rounds=${rounds}`);
  };

  return (
    <div className="min-h-screen bg-gradient-dark relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[150px] rounded-full" />
      
      <div className="relative z-10 min-h-screen flex flex-col px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <Logo size="sm" />
          <div className="w-12" />
        </motion.div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold text-foreground mb-2 text-center"
          >
            Stwórz pokój
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-2 mb-8"
          >
            {hasPremium ? (
              <PremiumBadge />
            ) : (
              <span className="text-muted-foreground">Wersja darmowa</span>
            )}
          </motion.div>

          <GlowingCard className="w-full mb-6" delay={0.4}>
            <RoundSlider
              value={rounds}
              onChange={setRounds}
              min={1}
              max={maxRounds}
              isPremium={hasPremium}
            />
          </GlowingCard>

          {!hasPremium && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-6"
            >
              <Button
                variant="glass"
                size="sm"
                onClick={() => navigate("/premium")}
                className="text-secondary"
              >
                <Crown className="w-4 h-4" />
                Odblokuj do 25 rund z Premium
              </Button>
            </motion.div>
          )}

          <GlowingCard className="w-full mb-8" glowColor="secondary" delay={0.6}>
            <div className="text-center">
              <p className="text-muted-foreground mb-2">Dostępne pytania</p>
              <p className="text-4xl font-bold text-foreground">
                {hasPremium ? "800+" : "350"}
              </p>
              {!hasPremium && (
                <p className="text-sm text-muted-foreground mt-1">
                  Premium: 800+ pytań
                </p>
              )}
            </div>
          </GlowingCard>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="w-full"
          >
            <Button
              onClick={handleCreateRoom}
              size="xl"
              className="w-full"
            >
              <Play className="w-6 h-6" />
              Utwórz pokój
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CreateRoom;