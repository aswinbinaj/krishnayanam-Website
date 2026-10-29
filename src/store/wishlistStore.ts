import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface WishlistState {
  items: string[]; // Product IDs
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  toggleWishlist: (productId: string) => boolean; // returns true if now added, false if removed
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (productId) => {
        if (!get().items.includes(productId)) {
          set({ items: [...get().items, productId] });
        }
      },

      removeItem: (productId) => {
        set({ items: get().items.filter((id) => id !== productId) });
      },

      toggleWishlist: (productId) => {
        const inList = get().items.includes(productId);
        if (inList) {
          set({ items: get().items.filter((id) => id !== productId) });
          return false;
        } else {
          set({ items: [...get().items, productId] });
          return true;
        }
      },

      isInWishlist: (productId) => {
        return get().items.includes(productId);
      },

      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: "krishnayanam_wishlist",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
