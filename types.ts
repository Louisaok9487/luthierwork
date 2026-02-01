export enum GuitarType {
  ACOUSTIC = 'Acoustic',
  ELECTRIC = 'Electric',
  BASS = 'Bass'
}

export enum Difficulty {
  APPRENTICE = 'Apprentice',
  JUNIOR = 'Junior',
  SENIOR = 'Senior',
  MASTER = 'Master'
}

export enum Category {
  SETUP = 'Setup & Playability',
  ELECTRONICS = 'Electronics & Wiring',
  STRUCTURAL = 'Structural & Woodwork',
  HARDWARE = 'Hardware & Maintenance',
  FINISH = 'Finish & Care'
}

export interface Tool {
  id: string;
  name: string;
  icon: string; // Lucide icon name mapping
  description: string;
}

export interface RepairOption {
  id: string;
  description: string;
  isCorrect: boolean;
  feedback: string;
}

export interface Scenario {
  id: number;
  title: string;
  description: string;
  guitarType: GuitarType;
  difficulty: Difficulty;
  category: Category;
  symptoms: string[];
  imagePlaceholder: string;
  options: RepairOption[];
  hint: string;      // A small clue to help the user
  techNote: string;  // The deep-dive educational content
}

export interface GameState {
  currentScenarioIndex: number;
  score: number;
  streak: number;
  completedScenarios: number[];
  level: Difficulty;
  isGameOver: boolean;
  activeScenarios: Scenario[]; // The subset of 20 questions for this session
}