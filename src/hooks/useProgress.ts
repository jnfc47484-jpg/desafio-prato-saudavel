import { useEffect, useState } from "react";
import type { PlayerProgress } from "../types";

const STORAGE_KEY = "desafio-prato-saudavel-v1";
const initial: PlayerProgress = {
  name: "Exploradora", avatar: "🥑", points: 0, completed: [], discovered: [],
  favorites: [], favoritePlates: [], weeklyMenu: {}, history: [],
};

function readProgress(): PlayerProgress {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return initial;
    const parsed: Partial<PlayerProgress> = JSON.parse(stored);
    return { ...initial, ...parsed };
  } catch {
    return initial;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<PlayerProgress>(readProgress);
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }, [progress]);
  return [progress, setProgress] as const;
}
