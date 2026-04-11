import { create } from "zustand";

const useHeaderStore = create((set) => ({
  selectedCategory: null,
  setSelectedCategory: (category) => set({ selectedCategory: category }),
}));

export default useHeaderStore;