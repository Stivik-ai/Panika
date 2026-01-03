import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User, Bell, Volume2, Info, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/game/Logo";
import { GlowingCard } from "@/components/game/GlowingCard";
import { Switch } from "@/components/ui/switch";

const Settings = () => {
  const navigate = useNavigate();

  const settingsItems = [
    { icon: User, label: "Profil", description: "Zmień nick i awatar" },
    { icon: Bell, label: "Powiadomienia", description: "Zarządzaj alertami", hasSwitch: true },
    { icon: Volume2, label: "Dźwięki", description: "Efekty dźwiękowe", hasSwitch: true },
    { icon: Info, label: "O aplikacji", description: "Wersja 1.0" },
  ];

  return (
    <div className="min-h-screen bg-gradient-dark relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 blur-[150px] rounded-full" />
      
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

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold text-foreground mb-6"
        >
          Ustawienia
        </motion.h2>

        {/* Premium status */}
        <GlowingCard className="mb-6" delay={0.3}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-secondary flex items-center justify-center">
                <Crown className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <p className="font-semibold">Status: Darmowy</p>
                <p className="text-sm text-muted-foreground">Brak aktywnej subskrypcji</p>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={() => navigate("/premium")}>
              Ulepsz
            </Button>
          </div>
        </GlowingCard>

        {/* Settings list */}
        <div className="space-y-3">
          {settingsItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <GlowingCard className="cursor-pointer hover:border-primary/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  {item.hasSwitch && <Switch defaultChecked />}
                </div>
              </GlowingCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Settings;