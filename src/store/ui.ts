"use client";

import { create } from "zustand";

type UIState = {
  /** True once the preloader has finished (or was skipped). Hero waits for it. */
  introDone: boolean;
  setIntroDone: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
};

export const useUI = create<UIState>()((set) => ({
  introDone: false,
  setIntroDone: () => set({ introDone: true }),
  searchOpen: false,
  setSearchOpen: (searchOpen) => set({ searchOpen }),
}));
