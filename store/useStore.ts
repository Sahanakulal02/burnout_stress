import { create } from "zustand";

type StressLevel = "low" | "medium" | "high";

interface LogEntry {
  date: string;
  hours?: number;
  stress?: StressLevel;
}

interface Store {
  logs: LogEntry[];
  addWork: (hours: number) => void;
  addStress: (stress: StressLevel) => void;
}

export const useStore = create<Store>((set) => ({
  logs: [],

  addWork: (hours) =>
    set((state) => ({
      logs: [...state.logs, { date: new Date().toISOString(), hours }],
    })),

  addStress: (stress) =>
    set((state) => ({
      logs: [...state.logs, { date: new Date().toISOString(), stress }],
    })),
}));