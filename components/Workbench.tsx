import React, { useState, useEffect } from 'react';
import { GameState, Scenario, RepairOption, Category } from '../types';
import * as LucideIcons from 'lucide-react';

interface WorkbenchProps {
  scenario: Scenario;
  onComplete: (success: boolean, feedback: string) => void;
  gameState: GameState;
}

const Workbench: React.FC<WorkbenchProps> = ({ scenario, onComplete, gameState }) => {
  const [showHint, setShowHint] = useState(false);
  const [showTechNote, setShowTechNote] = useState(false);
  const [stamp, setStamp] = useState<'success' | 'fail' | null>(null);

  // Reset state when scenario changes
  useEffect(() => {
    setShowHint(false);
    setShowTechNote(false);
    setStamp(null);
  }, [scenario]);

  const handleOptionClick = (option: RepairOption) => {
    if (stamp) return; // Prevent double clicks
    
    setStamp(option.isCorrect ? 'success' : 'fail');
    
    // Slight delay before moving to modal to let user see the stamp
    setTimeout(() => {
        onComplete(option.isCorrect, option.feedback);
    }, 1000);
  };

  const getCategoryColor = (cat: Category) => {
    switch (cat) {
      case Category.SETUP: return 'text-blue-400 border-blue-400/30 bg-blue-900/20';
      case Category.ELECTRONICS: return 'text-purple-400 border-purple-400/30 bg-purple-900/20';
      case Category.STRUCTURAL: return 'text-orange-400 border-orange-400/30 bg-orange-900/20';
      case Category.HARDWARE: return 'text-stone-400 border-stone-400/30 bg-stone-900/20';
      case Category.FINISH: return 'text-rose-400 border-rose-400/30 bg-rose-900/20';
      default: return 'text-stone-400';
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-full gap-8 p-8 max-w-[1600px] mx-auto">
      
      {/* Left Panel: The Instrument on the Bench */}
      <div className="w-full md:w-5/12 flex flex-col h-full">
        <div className="bg-stone-900 rounded-2xl shadow-2xl overflow-hidden border border-stone-800 flex flex-col h-full relative group transition-all duration-500 hover:shadow-amber-900/10">
           
           {/* Header Info */}
           <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-start z-20 bg-gradient-to-b from-black/80 to-transparent">
              <span className="bg-black/60 backdrop-blur-md text-amber-500 text-xs font-black px-3 py-1.5 rounded uppercase tracking-widest border border-amber-900/50">
                Ticket #{scenario.id.toString().padStart(4, '0')}
              </span>
              <div className={`px-3 py-1.5 rounded text-xs font-bold border uppercase tracking-wider shadow-lg backdrop-blur-md ${getCategoryColor(scenario.category)}`}>
                {scenario.category}
              </div>
           </div>

          {/* Image Area with Stamp Overlay */}
          <div className="relative h-72 shrink-0 overflow-hidden bg-stone-950">
            <img 
              src={scenario.imagePlaceholder} 
              alt="Guitar Issue" 
              className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
            />
            {/* The Stamp */}
            {stamp && (
                <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
                    <div className={`
                        border-[8px] border-double p-4 rounded-lg transform -rotate-12 animate-stamp backdrop-blur-sm
                        ${stamp === 'success' 
                            ? 'border-green-500 text-green-500 bg-green-900/20' 
                            : 'border-red-600 text-red-600 bg-red-900/20'}
                    `}>
                        <span className="text-6xl font-black uppercase tracking-widest opacity-90">
                            {stamp === 'success' ? 'REPAIRED' : 'REJECTED'}
                        </span>
                    </div>
                </div>
            )}
            
            {/* Tech Note Overlay (Flip card style) */}
            {showTechNote && (
                 <div className="absolute inset-0 bg-stone-900/95 backdrop-blur-md z-20 p-8 flex flex-col justify-center animate-in fade-in slide-in-from-bottom-4">
                    <h4 className="font-bold text-sky-400 mb-4 flex items-center gap-2 text-xl">
                      <LucideIcons.BookOpen className="w-6 h-6" /> 
                      Master's Handbook
                    </h4>
                    <p className="text-stone-300 text-lg leading-relaxed font-serif italic border-l-4 border-sky-500 pl-4">
                      "{scenario.techNote}"
                    </p>
                    <button 
                        onClick={() => setShowTechNote(false)}
                        className="mt-6 text-sm text-stone-500 hover:text-white uppercase tracking-widest flex items-center gap-2"
                    >
                        <LucideIcons.X size={14} /> Close Note
                    </button>
                 </div>
            )}
          </div>
          
          {/* Details Area */}
          <div className="p-8 flex-1 flex flex-col bg-stone-900">
            <h2 className="text-3xl font-bold text-stone-100 mb-4 leading-tight">{scenario.title}</h2>
            
            <div className="flex gap-2 mb-6">
                {scenario.symptoms.map((s, i) => (
                    <span key={i} className="bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-bold px-2 py-1 rounded flex items-center gap-1.5">
                        <LucideIcons.Activity size={12} /> {s}
                    </span>
                ))}
            </div>

            <p className="text-stone-400 mb-8 text-lg leading-relaxed">{scenario.description}</p>
            
            {/* Hint Box */}
            {showHint && (
              <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-200 flex gap-3 items-start animate-in zoom-in-95 duration-200">
                <LucideIcons.Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                    <span className="text-xs font-bold text-amber-500 uppercase tracking-wide block mb-1">Helpful Hint</span>
                    <span className="italic">{scenario.hint}</span>
                </div>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="mt-auto flex items-center justify-between border-t border-stone-800 pt-6">
               <div className="flex gap-3">
                   <button 
                     onClick={() => setShowHint(!showHint)}
                     className="text-stone-500 hover:text-amber-400 transition-colors p-2 hover:bg-stone-800 rounded-full"
                     title="View Hint"
                   >
                     <LucideIcons.Lightbulb size={20} />
                   </button>
                   <button 
                     onClick={() => setShowTechNote(!showTechNote)}
                     className="text-stone-500 hover:text-sky-400 transition-colors p-2 hover:bg-stone-800 rounded-full"
                     title="Read Handbook"
                   >
                     <LucideIcons.BookOpen size={20} />
                   </button>
               </div>
               <div className="text-xs text-stone-600 font-mono">
                   CASE ID: {gameState.currentScenarioIndex + 101}
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Job Tickets / Options */}
      <div className="w-full md:w-7/12 flex flex-col h-full justify-center pl-4">
        
        <div className="mb-8">
            <h3 className="text-xl text-stone-400 font-medium mb-1">Repair Plan</h3>
            <h1 className="text-4xl font-bold text-white tracking-tight">Select Action</h1>
        </div>

        <div className="grid gap-4">
            {scenario.options.map((option, idx) => (
              <button
                key={option.id}
                disabled={!!stamp}
                onClick={() => handleOptionClick(option)}
                className={`
                    group relative w-full text-left p-6 rounded-xl border-2 transition-all duration-300
                    ${stamp 
                        ? 'opacity-50 grayscale cursor-not-allowed border-stone-800 bg-stone-900' 
                        : 'bg-stone-800/50 border-stone-700 hover:bg-stone-800 hover:border-amber-500 hover:scale-[1.01] hover:shadow-xl hover:shadow-amber-900/20'
                    }
                `}
              >
                {/* Visual "Tag" on the left */}
                <div className="absolute left-0 top-0 bottom-0 w-2 rounded-l-[10px] bg-stone-700 group-hover:bg-amber-500 transition-colors"></div>
                
                <div className="flex items-start gap-5 pl-4">
                    <div className="mt-1 w-8 h-8 rounded-full bg-stone-900 border border-stone-600 group-hover:border-amber-500 group-hover:text-amber-500 text-stone-500 flex items-center justify-center font-bold text-sm transition-colors">
                        {String.fromCharCode(65 + idx)}
                    </div>
                    <div>
                        <span className="text-xl text-stone-200 font-medium group-hover:text-white transition-colors block mb-1">
                            {option.description}
                        </span>
                        <span className="text-xs text-stone-500 group-hover:text-stone-400 uppercase tracking-wider font-bold">
                            Estimate: 15 mins • Standard Procedure
                        </span>
                    </div>
                </div>
              </button>
            ))}
        </div>
        
        {/* Progress Bar */}
        <div className="mt-12">
            <div className="flex justify-between text-xs uppercase tracking-widest font-bold text-stone-500 mb-2">
                <span>Shift Progress</span>
                <span>{Math.round(((gameState.currentScenarioIndex) / gameState.activeScenarios.length) * 100)}%</span>
            </div>
            <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden border border-stone-800/50">
                <div 
                    className="bg-gradient-to-r from-amber-700 to-amber-500 h-full transition-all duration-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" 
                    style={{ width: `${((gameState.currentScenarioIndex + 1) / gameState.activeScenarios.length) * 100}%` }}
                ></div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Workbench;