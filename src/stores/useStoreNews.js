import { create } from "zustand";
import { persist } from "zustand/middleware";

const useStoreNews = create(
  persist(set => ({
    sources: [{ id: "bbc-news", name: "BBC News" }],

    setSources: sources => set({ sources }),

    addSource: source =>
      set(state => ({
        sources: [
          ...state.sources.filter(item => item.id !== source.id),
          source,
        ],
      })),

    removeSource: sourceId =>
      set(state => ({
        sources: state.sources.filter(source => source.id !== sourceId),
      })),

    resetSources: () =>
      set({ sources: [{ id: "bbc-news", name: "BBC News" }] }),
  }))
);

export default useStoreNews;
