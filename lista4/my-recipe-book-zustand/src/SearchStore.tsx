import { create } from "zustand";

interface SearchStore {
    search: string;
    showFavourite: boolean;
    setSearch: (search: string) => void;
    toggleShown: () => void;
}

export const useSearchStore = create<SearchStore>((set) => ({
    search: '',
    showFavourite: false,
    setSearch : (search) =>
        set((_) => ({
            search: search.trim(),
        })),
    toggleShown: () =>
        set((state) => ({
            showFavourite: !state.showFavourite,
        })),
}));

