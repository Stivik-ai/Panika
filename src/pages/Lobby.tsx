import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Play, Copy, Check, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/game/Logo";
import { GlowingCard } from "@/components/game/GlowingCard";
import { PlayerAvatar } from "@/components/game/PlayerAvatar";
import { toast } from "sonner";

interface Player {
  id: string;
  nickname: string;
  ready: boolean;
  isHost: boolean;
}

const Lobby = () => {
  const navigate = useNavigate();
  const { roomCode } = useParams();
  const [searchParams] = useSearchParams();
  const isHost = searchParams.get("host") === "true";
  const nickname = searchParams.get("nickname") || "Host";
  const rounds = parseInt(searchParams.get("rounds") || "5");
  
  const [copied, setCopied] = useState(false);
  const [isReady, setIsReady] = useState(isHost);
  
  // Mock players - will be replaced with real-time data
  const [players, setPlayers] = useState<Player[]>([
    { id: "1", nickname: isHost ? "Ty (Host)" : nickname, ready: isHost, isHost },
  ]);

  // Simulate players joining
  useEffect(() => {
    if (isHost) {
      const mockPlayers = [
        { id: "2", nickname: "Kasia", ready: false, isHost: false },
        { id: "3", nickname: "Maciek", ready: true, isHost: false },
      ];
      
      const timer1 = setTimeout(() => {
        setPlayers(prev => [...prev, mockPlayers[0]]);
        toast.success("Kasia dołączyła do gry!");
      }, 2000);

      const timer2 = setTimeout(() => {
        setPlayers(prev => [...prev, mockPlayers[1]]);
        toast.success("Maciek dołączył do gry!");
      }, 3500);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [isHost]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(roomCode || "");
    setCopied(true);
    toast.success("Kod skopiowany!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReady = () => {
    setIsReady(!isReady);
    setPlayers(prev => 
      prev.map(p => p.id === "1" ? { ...p, ready: !isReady } : p)
    );
  };

  const handleStart = () => {
    navigate(`/game/${roomCode}`);
  };

  const allReady = players.every(p => p.ready);

  return (
    <div className="min-h-screen bg-gradient-dark relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-primary/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-secondary/10 blur-[120px] rounded-full" />
      
      <div className="relative z-10 min-h-screen flex flex-col px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <Logo size="sm" />
          <div className="w-12" />
        </motion.div>

        {/* Room Code */}
        <GlowingCard className="mb-6" delay={0.2}>
          <div className="text-center">
            <p className="text-muted-foreground text-sm mb-2">Kod pokoju</p>
            <div className="flex items-center justify-center gap-3">
              <motion.span
                key={roomCode}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-4xl font-black tracking-widest text-gradient-primary"
              >
                {roomCode}
              </motion.span>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCopyCode}
                className="text-muted-foreground hover:text-foreground"
              >
                {copied ? <Check className="w-5 h-5 text-success" /> : <Copy className="w-5 h-5" />}
              </Button>
            </div>
            <p className="text-muted-foreground text-sm mt-2">
              {rounds} rund
            </p>
          </div>
        </GlowingCard>

        {/* Players */}
        <GlowingCard className="flex-1 mb-6" glowColor="secondary" delay={0.3}>
          <div className="flex items-center gap-2 mb-6">
            <Users className="w-5 h-5 text-muted-foreground" />
            <span className="font-medium text-foreground">
              Gracze ({players.length})
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-6">
            {players.map((player, index) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
              >
                <PlayerAvatar
                  nickname={player.nickname}
                  isReady={player.ready}
                  isHost={player.isHost}
                />
              </motion.div>
            ))}

            {/* Empty slots */}
            {Array.from({ length: Math.max(0, 4 - players.length) }).map((_, i) => (
              <motion.div
                key={`empty-${i}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + 0.1 * i }}
                className="flex flex-col items-center gap-2"
              >
                <div className="w-14 h-14 rounded-full border-2 border-dashed border-muted flex items-center justify-center">
                  <span className="text-muted-foreground text-2xl">?</span>
                </div>
                <span className="text-sm text-muted-foreground">Czeka...</span>
              </motion.div>
            ))}
          </div>
        </GlowingCard>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-3"
        >
          {isHost ? (
            <Button
              onClick={handleStart}
              size="xl"
              className="w-full"
              disabled={!allReady || players.length < 2}
            >
              <Play className="w-6 h-6" />
              {!allReady ? "Czekaj na gotowość" : players.length < 2 ? "Min. 2 graczy" : "Rozpocznij grę!"}
            </Button>
          ) : (
            <Button
              onClick={handleReady}
              size="xl"
              variant={isReady ? "secondary" : "default"}
              className="w-full"
            >
              {isReady ? "✓ Gotowy!" : "Jestem gotowy!"}
            </Button>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Lobby;