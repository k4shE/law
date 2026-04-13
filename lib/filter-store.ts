import { create } from "zustand";

interface FilterState {
  year: number;
  orgId: string; // empty string = all orgs
  setYear: (year: number) => void;
  setOrgId: (orgId: string) => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  year: new Date().getFullYear(),
  orgId: "",
  setYear: (year) => set({ year }),
  setOrgId: (orgId) => set({ orgId }),
}));

export const YEAR_OPTIONS = [2024, 2025, 2026].map((y) => ({
  value: String(y),
  label: `${y} он`,
}));
