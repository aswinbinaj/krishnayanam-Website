import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { LocalizedString } from "@/types";

export type YathraCardStatus = "coming_soon" | "open" | "closed";

export interface TheerthaYathraCard {
  id: string;
  title: LocalizedString;
  destination: LocalizedString;
  dateLabel: LocalizedString;
  duration: LocalizedString;
  status: YathraCardStatus;
  imageUrl: string;
  shortDescription: LocalizedString;
  fullDetails: LocalizedString;
  highlights: string[];
  contactPhone: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export type NewTheerthaYathraInput = Omit<
  TheerthaYathraCard,
  "id" | "createdAt" | "updatedAt"
>;

interface TheerthaYathraState {
  cards: TheerthaYathraCard[];
  addCard: (input: NewTheerthaYathraInput) => TheerthaYathraCard;
  updateCard: (id: string, updates: Partial<NewTheerthaYathraInput>) => void;
  deleteCard: (id: string) => void;
  togglePublish: (id: string) => void;
  resetCards: () => void;
}

export const defaultYathraImage = "/assets/punniya-theertha-yathra.jpg";

export const useTheerthaYathraStore = create<TheerthaYathraState>()(
  persist(
    (set) => ({
      cards: [],

      addCard: (input) => {
        const now = new Date().toISOString();
        const newCard: TheerthaYathraCard = {
          ...input,
          id: `yathra-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          cards: [newCard, ...state.cards],
        }));
        return newCard;
      },

      updateCard: (id, updates) => {
        set((state) => ({
          cards: state.cards.map((card) =>
            card.id === id
              ? {
                  ...card,
                  ...updates,
                  updatedAt: new Date().toISOString(),
                }
              : card
          ),
        }));
      },

      deleteCard: (id) => {
        set((state) => ({
          cards: state.cards.filter((card) => card.id !== id),
        }));
      },

      togglePublish: (id) => {
        set((state) => ({
          cards: state.cards.map((card) =>
            card.id === id
              ? {
                  ...card,
                  isPublished: !card.isPublished,
                  updatedAt: new Date().toISOString(),
                }
              : card
          ),
        }));
      },

      resetCards: () => set({ cards: [] }),
    }),
    {
      name: "krishnayanam_theertha_yathra",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
