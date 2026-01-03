import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/game/Logo";
import { GlowingCard } from "@/components/game/GlowingCard";
import { toast } from "sonner";

const JoinRoom = () => {
  const navigate = useNavigate();
  const [roomCode, setRoomCode] = useState("");
  const [nickname, setNickname] = useState("");

  const handleJoin = () => {
    if (!roomCode.trim()) {
      toast.error("Wpisz kod pokoju!");
      return;
    }
    if (!nickname.trim()) {
      toast.error("Wpisz swój nick!");
      return;
    }
    if (nickname.length > 15) {
      toast.error("Nick może mieć max 15 znaków!");
      return;
    }

    // Navigate to lobby with the room code
    navigate(`/lobby/${roomCode.toUpperCase()}?nickname=${encodeURIComponent(nickname)}`);
  };

  return (
    <div className="min-h-screen bg-gradient-dark relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-secondary/10 blur-[150px] rounded-full" />
      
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
            className="text-3xl font-bold text-foreground mb-8 text-center"
          >
            Dołącz do pokoju
          </motion.h2>

          <GlowingCard className="w-full mb-6" delay={0.3}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Kod pokoju
                </label>
                <Input
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                  placeholder="ABCD12"
                  maxLength={6}
                  className="text-center text-2xl tracking-widest uppercase"
                />
              </div>
            </div>
          </GlowingCard>

          <GlowingCard className="w-full mb-8" glowColor="secondary" delay={0.4}>
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">
                Twój nick
              </label>
              <Input
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Wpisz swój nick"
                maxLength={15}
              />
              <p className="text-xs text-muted-foreground mt-2">
                {nickname.length}/15 znaków
              </p>
            </div>
          </GlowingCard>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="w-full"
          >
            <Button
              onClick={handleJoin}
              size="xl"
              className="w-full"
            >
              <LogIn className="w-6 h-6" />
              Dołącz
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default JoinRoom;