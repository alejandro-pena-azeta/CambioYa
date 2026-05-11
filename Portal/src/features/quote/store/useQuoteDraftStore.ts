import { create } from "zustand";

interface QuoteDraftState {
  amount: string;
  fromCurrency: string;
  toCurrency: string;
  setAmount: (amount: string) => void;
  setFromCurrency: (currency: string) => void;
  setToCurrency: (currency: string) => void;
}

export const useQuoteDraftStore = create<QuoteDraftState>((set) => ({
  amount: "1",
  fromCurrency: "USD",
  toCurrency: "PYG",
  setAmount: (amount) => set({ amount }),
  setFromCurrency: (currency) => set({ fromCurrency: currency }),
  setToCurrency: (currency) => set({ toCurrency: currency }),
}));
