import React, { useState, useEffect } from 'react';
import { SCENARIOS } from './constants';
import { GameState, Difficulty, Scenario } from './types';
import Workbench from './components/Workbench';
import * as LucideIcons from 'lucide-react';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentScenarioIndex: 0,
    score: 0,
    streak: 0,
    completedScenarios: [],
    level: Difficulty.APPRENTICE,
    isGameOver: false,
    activeScenarios: []
  });

  const [feedback, setFeedback] = useState<{ show: boolean, isSuccess: boolean, message: string }>({
    show: false,
    isSuccess: false,
    message: ''
  });

  const [hasStarted, setHasStarted] = useState(false);

  // Initialize random scenarios on mount
  useEffect(() => {
    // Randomize and pick 20
    const shuffled = [...SCENARIOS].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 20);
    
    setGameState(prev => ({
      ...prev,
      activeScenarios: selected
    }));
  }, []);

  const currentScenario = gameState.activeScenarios[gameState.currentScenarioIndex];

  // Rank Calculation
  const getRank = (score: number) => {
    if (score >= 4500) return { title: "Master Luthier", color: "text-amber-400", desc: "A true artisan." };
    if (score >= 3500) return { title: "Head Technician", color: "text-purple-400", desc: "Expert troubleshooter." };
    if (score >= 2000) return { title: "Bench Tech", color: "text-blue-400", desc: "Reliable and steady." };
    if (score >= 1000) return { title: "Apprentice", color: "text-green-400", desc: "Learning the ropes." };
    return { title: "Shop Intern", color: "text-stone-400", desc: "Keep sweeping the floors." };
  };

  const handleScenarioComplete = (success: boolean, message: string) => {
    setFeedback({ show: true, isSuccess: success, message });
    
    if (success) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + (100 + (prev.streak * 20)), // Gamified scoring with streak bonus
        streak: prev.streak + 1,
        completedScenarios: [...prev.completedScenarios, currentScenario.id]
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        streak: 0 // Break streak
      }));
    }
  };

  const nextScenario = () => {
    setFeedback({ show: false, isSuccess: false, message: '' });
    
    if (gameState.currentScenarioIndex + 1 < gameState.activeScenarios.length) {
      setGameState(prev => ({
        ...prev,
        currentScenarioIndex: prev.currentScenarioIndex + 1
      }));
    } else {
      setGameState(prev => ({ ...prev, isGameOver: true }));
    }
  };

  const retryScenario = () => {
    setFeedback({ show: false, isSuccess: false, message: '' });
  };

  const restartGame = () => {
    window.location.reload();
  };

  const currentRank = getRank(gameState.score);

  // 1. Welcome Screen
  if (!hasStarted) {
    return (
      <div className="h-screen w-full flex items-center justify-center wood-pattern text-stone-200">
        <div className="max-w-2xl text-center p-12 bg-stone-900/90 backdrop-blur-xl rounded-3xl border border-stone-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600"></div>
          
          <div className="w-28 h-28 bg-stone-800 rounded-full mx-auto mb-8 flex items-center justify-center border-4 border-stone-700 shadow-xl">
            <LucideIcons.Guitar size={56} className="text-amber-500" />
          </div>
          
          <h1 className="text-6xl font-black text-white mb-2 tracking-tight">LuthierLab</h1>
          <p className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-8">Virtual Repair Certification</p>
          
          <div className="bg-stone-800/50 p-6 rounded-xl border border-stone-700 mb-8 text-left space-y-3">
             <div className="flex items-center gap-3">
                <LucideIcons.CheckCircle2 className="text-green-500" size={20} />
                <span className="text-stone-300">Diagnose <span className="text-white font-bold">20 Random Instruments</span> from the queue.</span>
             </div>
             <div className="flex items-center gap-3">
                <LucideIcons.TrendingUp className="text-blue-500" size={20} />
                <span className="text-stone-300">Build your <span className="text-white font-bold">Reputation Score</span> to earn promotions.</span>
             </div>
             <div className="flex items-center gap-3">
                <LucideIcons.Zap className="text-amber-500" size={20} />
                <span className="text-stone-300">Maintain a <span className="text-white font-bold">Streak</span> for bonus points.</span>
             </div>
          </div>

          <button 
            onClick={() => setHasStarted(true)}
            className="w-full py-5 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-white rounded-xl font-bold text-xl transition-all transform hover:scale-[1.02] shadow-xl flex items-center justify-center gap-3 group"
          >
            Clock In <LucideIcons.Briefcase size={22} className="group-hover:-rotate-12 transition-transform" />
          </button>
        </div>
      </div>
    );
  }

  // 2. Game Over Screen
  if (gameState.isGameOver) {
    return (
      <div className="h-screen flex items-center justify-center wood-pattern">
        <div className="max-w-xl w-full text-center p-10 bg-stone-900/95 backdrop-blur-xl rounded-2xl border border-stone-800 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          
          <div className="mb-2 uppercase tracking-widest text-stone-500 font-bold text-xs">Shift Report</div>
          <h1 className="text-5xl font-black text-white mb-8">Work Complete</h1>
          
          {/* Rank Badge */}
          <div className="bg-stone-800 p-8 rounded-2xl border border-stone-700 mb-8 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black/50 pointer-events-none"></div>
            
            <p className="text-stone-400 text-sm font-bold uppercase tracking-wider mb-2">Final Rank Achieved</p>
            <h2 className={`text-4xl font-black ${currentRank.color} mb-2`}>{currentRank.title}</h2>
            <p className="text-stone-500 italic">"{currentRank.desc}"</p>
            
            <div className="mt-6 flex justify-center gap-8 border-t border-stone-700 pt-6">
                <div>
                    <span className="block text-2xl font-bold text-white">{gameState.score}</span>
                    <span className="text-xs text-stone-500 uppercase tracking-wider">Reputation</span>
                </div>
                <div>
                    <span className="block text-2xl font-bold text-white">{gameState.completedScenarios.length}/20</span>
                    <span className="text-xs text-stone-500 uppercase tracking-wider">Jobs Done</span>
                </div>
            </div>
          </div>

          <button 
            onClick={restartGame} 
            className="w-full py-4 bg-stone-100 hover:bg-white text-stone-900 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2"
          >
            <LucideIcons.RotateCcw size={20} /> Start New Shift
          </button>
        </div>
      </div>
    );
  }

  // 3. Main Workbench
  if (!currentScenario) return <div className="h-screen bg-stone-950 flex items-center justify-center">Loading Scenarios...</div>;

  return (
    <div className="h-screen flex flex-col wood-pattern text-stone-200 font-sans">
      {/* Top Bar */}
      <header className="h-20 border-b border-stone-800 bg-stone-900/90 flex items-center justify-between px-8 backdrop-blur-xl shadow-lg z-50">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center shadow-inner">
            <LucideIcons.Guitar size={24} className="text-white" />
          </div>
          <div>
              <span className="block font-black text-xl tracking-tight text-white leading-none">LuthierLab</span>
              <span className={`text-xs font-bold uppercase tracking-wider ${currentRank.color}`}>{currentRank.title}</span>
          </div>
        </div>

        <div className="flex items-center gap-12">
          
          {/* Streak Indicator */}
          <div className="flex flex-col items-center">
             <span className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Streak</span>
             <div className="flex items-center gap-1">
                 <LucideIcons.Flame size={18} className={`${gameState.streak > 2 ? 'text-orange-500 fill-orange-500 animate-pulse' : 'text-stone-600'}`} />
                 <span className={`font-mono font-bold text-xl ${gameState.streak > 2 ? 'text-orange-500' : 'text-stone-500'}`}>{gameState.streak}</span>
             </div>
          </div>

          {/* Reputation Score */}
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Reputation</span>
            <span className="text-2xl font-black text-white font-mono tracking-tighter tabular-nums">{gameState.score}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden relative">
        <Workbench 
          scenario={currentScenario} 
          onComplete={handleScenarioComplete}
          gameState={gameState}
        />
      </main>

      {/* Feedback Modal Overlay - Ticket Style */}
      {feedback.show && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="max-w-md w-full bg-stone-100 rounded-sm shadow-[0_0_50px_rgba(0,0,0,0.6)] transform rotate-1 relative overflow-hidden">
            
            {/* Ticket Header */}
            <div className={`h-2 w-full ${feedback.isSuccess ? 'bg-green-500' : 'bg-red-500'}`}></div>
            
            <div className="p-8 text-stone-900">
                <div className="flex justify-between items-start mb-6 border-b-2 border-stone-300 pb-4 border-dashed">
                    <div>
                        <h2 className="text-3xl font-black uppercase tracking-tighter">
                            {feedback.isSuccess ? "JOB DONE" : "MISTAKE"}
                        </h2>
                        <p className="text-xs font-mono text-stone-500 uppercase">Ticket #{currentScenario.id} • {new Date().toLocaleDateString()}</p>
                    </div>
                    {feedback.isSuccess ? (
                        <LucideIcons.CheckCircle2 className="text-green-600" size={42} />
                    ) : (
                        <LucideIcons.AlertTriangle className="text-red-600" size={42} />
                    )}
                </div>

                <div className="space-y-4 mb-8">
                     <p className="text-lg font-bold leading-tight">
                        {feedback.isSuccess ? "Excellent diagnosis." : "That diagnosis was incorrect."}
                     </p>
                     <p className="text-stone-600 bg-stone-200 p-4 rounded text-sm leading-relaxed border-l-4 border-stone-400">
                        {feedback.message}
                     </p>
                </div>

                <div className="flex gap-3">
                  {!feedback.isSuccess && (
                    <button 
                      onClick={retryScenario}
                      className="flex-1 py-3 rounded bg-stone-300 hover:bg-stone-400 text-stone-800 font-bold uppercase tracking-wider text-sm transition-colors"
                    >
                      Re-Evaluate
                    </button>
                  )}
                  <button 
                    onClick={nextScenario}
                    className="flex-1 py-3 rounded bg-stone-900 hover:bg-black text-white font-bold uppercase tracking-wider text-sm transition-transform hover:scale-[1.02] flex items-center justify-center gap-2"
                  >
                    {feedback.isSuccess ? "Next Ticket" : "Skip"} <LucideIcons.ArrowRight size={16} />
                  </button>
                </div>
            </div>
            
            {/* Ticket Holes decoration */}
            <div className="absolute top-1/2 -left-3 w-6 h-6 bg-stone-900 rounded-full"></div>
            <div className="absolute top-1/2 -right-3 w-6 h-6 bg-stone-900 rounded-full"></div>

          </div>
        </div>
      )}
    </div>
  );
};

export default App;