import {create} from 'zustand';

interface AlgorithmResult{
    id: string;
    type: 'Serial' | 'Pascal'| 'Enemy';
    input: string;
    isValid: boolean;
    timestamp: Date;
}
interface AlgorithmState {
  history: AlgorithmResult[];
  addResult: (result: Omit<AlgorithmResult, 'id' | 'timestamp'>) => void;
  clearHistory: () => void;
}

export const useAlgorithmStore = create<AlgorithmState>((set) => ({
  history: [],
  addResult: (result) => set((state) => ({
    history: [
      { 
        ...result, 
        id: crypto.randomUUID(), 
        timestamp: new Date() 
      }, 
      ...state.history 
    ]
  })),
  clearHistory: () => set({ history: [] }),
}));
