import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { Logo } from "@/components/game/Logo";
import { Timer } from "@/components/game/Timer";
import { AnswerButton } from "@/components/game/AnswerButton";
import { GlowingCard } from "@/components/game/GlowingCard";
import { PlayerAvatar } from "@/components/game/PlayerAvatar";
import { Button } from "@/components/ui/button";

interface Answer {
  id: string;
  text: string;
  value: number;
}

interface Question {
  id: string;
  text: string;
  answers: Answer[];
}

// Mock questions
const mockQuestions: Question[] = [
  {
    id: "1",
    text: "Twój przyjaciel właśnie oblał egzamin. Co robisz?",
    answers: [
      { id: "a", text: "Proponujesz wspólną naukę przed poprawką", value: 1 },
      { id: "b", text: "Mówisz 'Trudno, następnym razem się uda'", value: 0 },
      { id: "c", text: "Chwalisz się swoją piątką", value: -1 },
      { id: "d", text: "Idziesz na lody, żeby poprawić humor", value: 1 },
    ],
  },
  {
    id: "2",
    text: "Znajdujesz portfel z 500 zł. Nie ma żadnych dokumentów. Co robisz?",
    answers: [
      { id: "a", text: "Zostawiasz w znalezionych na policji", value: 1 },
      { id: "b", text: "Bierzesz kasę i kupujesz coś fajnego", value: -1 },
      { id: "c", text: "Czekasz chwilę, może ktoś wróci", value: 0 },
      { id: "d", text: "Dajesz na cele charytatywne", value: 1 },
    ],
  },
  {
    id: "3",
    text: "Na imprezie widzisz osobę, która ci się podoba. Twój ruch?",
    answers: [
      { id: "a", text: "Podchodzisz i przedstawiasz się", value: 1 },
      { id: "b", text: "Wpatrujesz się przez cały wieczór", value: -1 },
      { id: "c", text: "Prosisz znajomego o przedstawienie", value: 0 },
      { id: "d", text: "Tańczysz w jej/jego kierunku", value: 1 },
    ],
  },
];

const mockPlayers = [
  { id: "1", nickname: "Ty", score: 0 },
  { id: "2", nickname: "Kasia", score: 0 },
  { id: "3", nickname: "Maciek", score: 0 },
];

type GamePhase = "question" | "results" | "final";

const Game = () => {
  const navigate = useNavigate();
  const { roomCode } = useParams();
  
  const [currentRound, setCurrentRound] = useState(1);
  const [phase, setPhase] = useState<GamePhase>("question");
  const [timer, setTimer] = useState(15);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [players, setPlayers] = useState(mockPlayers);
  const [shuffledAnswers, setShuffledAnswers] = useState<Answer[]>([]);
  
  const totalRounds = 3;
  const currentQuestion = mockQuestions[currentRound - 1];
  const labels = ["A", "B", "C", "D"];

  // Shuffle answers on round change
  useEffect(() => {
    if (currentQuestion) {
      const shuffled = [...currentQuestion.answers].sort(() => Math.random() - 0.5);
      setShuffledAnswers(shuffled);
    }
  }, [currentRound]);

  // Timer countdown
  useEffect(() => {
    if (phase !== "question" || timer <= 0) return;

    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase, timer]);

  const handleTimeUp = () => {
    // Auto-select random if no answer
    if (!selectedAnswer && shuffledAnswers.length > 0) {
      setSelectedAnswer(shuffledAnswers[0].id);
    }
    showResults();
  };

  const handleSelectAnswer = (answerId: string) => {
    if (phase !== "question" || selectedAnswer) return;
    setSelectedAnswer(answerId);
  };

  const showResults = () => {
    // Calculate scores
    const selected = shuffledAnswers.find(a => a.id === selectedAnswer);
    const pointsEarned = selected?.value || 0;
    
    setPlayers(prev => prev.map((p, i) => ({
      ...p,
      score: p.score + (i === 0 ? pointsEarned : Math.floor(Math.random() * 3) - 1)
    })));
    
    setPhase("results");
  };

  const handleNextRound = () => {
    if (currentRound >= totalRounds) {
      setPhase("final");
    } else {
      setCurrentRound(prev => prev + 1);
      setPhase("question");
      setTimer(15);
      setSelectedAnswer(null);
    }
  };

  const getRank = (score: number) => {
    if (score >= 2) return "Inteligent Mądrala";
    if (score >= 1) return "Kumaty w stresie";
    if (score >= 0) return "Średniak Paniki";
    return "Mądry inaczej";
  };

  const getRankEmoji = (rank: string) => {
    switch (rank) {
      case "Inteligent Mądrala": return "🧠";
      case "Kumaty w stresie": return "😎";
      case "Średniak Paniki": return "😅";
      case "Mądry inaczej": return "🤪";
      default: return "❓";
    }
  };

  if (phase === "final") {
    const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
    
    return (
      <div className="min-h-screen bg-gradient-dark relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/20 blur-[120px] rounded-full animate-pulse" />
        </div>
        
        <div className="relative z-10 min-h-screen flex flex-col px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <Logo size="md" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="text-4xl font-black text-center mb-8 text-gradient-primary"
          >
            Koniec gry! 🎉
          </motion.h2>

          <div className="flex-1 space-y-4 max-w-md mx-auto w-full">
            {sortedPlayers.map((player, index) => {
              const rank = getRank(player.score);
              return (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                >
                  <GlowingCard
                    glowColor={index === 0 ? "primary" : index === 1 ? "secondary" : "accent"}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-3xl font-black text-muted-foreground">
                        #{index + 1}
                      </span>
                      <PlayerAvatar nickname={player.nickname} showScore score={player.score} />
                      <div className="flex-1 text-right">
                        <p className="text-lg font-bold">{rank}</p>
                        <p className="text-2xl">{getRankEmoji(rank)}</p>
                      </div>
                    </div>
                  </GlowingCard>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-8 space-y-3"
          >
            <Button onClick={() => navigate(`/lobby/${roomCode}?host=true&rounds=5`)} size="xl" className="w-full">
              Zagraj ponownie
            </Button>
            <Button onClick={() => navigate("/")} variant="outline" size="lg" className="w-full">
              Wyjdź
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-dark relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 blur-[120px] rounded-full" />
      
      <div className="relative z-10 min-h-screen flex flex-col px-6 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-between mb-6"
        >
          <div className="text-sm text-muted-foreground">
            <span className="text-foreground font-bold">{currentRound}</span>/{totalRounds}
          </div>
          <Logo size="sm" />
          {phase === "question" && <Timer seconds={timer} maxSeconds={15} />}
          {phase === "results" && <div className="w-20" />}
        </motion.div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`question-${currentRound}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <GlowingCard className="mb-6">
              <p className="text-xl md:text-2xl font-semibold text-center leading-relaxed">
                {currentQuestion?.text}
              </p>
            </GlowingCard>
          </motion.div>
        </AnimatePresence>

        {/* Answers */}
        <div className="flex-1 space-y-3">
          {shuffledAnswers.map((answer, index) => (
            <AnswerButton
              key={answer.id}
              label={labels[index]}
              text={answer.text}
              index={index}
              isSelected={selectedAnswer === answer.id}
              isRevealed={phase === "results"}
              value={answer.value}
              onClick={() => handleSelectAnswer(answer.id)}
              disabled={phase === "results" || !!selectedAnswer}
            />
          ))}
        </div>

        {/* Waiting / Results */}
        <AnimatePresence>
          {selectedAnswer && phase === "question" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-center"
            >
              <p className="text-muted-foreground animate-pulse">
                Czekaj na innych graczy...
              </p>
              <Button
                onClick={showResults}
                variant="glass"
                size="sm"
                className="mt-3"
              >
                (Demo: Pokaż wyniki)
              </Button>
            </motion.div>
          )}

          {phase === "results" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6"
            >
              <GlowingCard glowColor="secondary" className="mb-4">
                <div className="flex justify-around">
                  {players.map(player => (
                    <PlayerAvatar
                      key={player.id}
                      nickname={player.nickname}
                      showScore
                      score={player.score}
                      size="sm"
                    />
                  ))}
                </div>
              </GlowingCard>
              
              <Button onClick={handleNextRound} size="xl" className="w-full">
                {currentRound >= totalRounds ? "Zobacz wyniki" : "Następne pytanie"}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Game;