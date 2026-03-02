import { create } from "zustand";

interface Parfume {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

interface ParfumeStore {
  parfumes: Parfume[];
  index: number;
  next: () => void;
  prev: () => void;
  setIndex: (index: number) => void;
}

export const useParfume = create<ParfumeStore>((set) => ({
  parfumes: [
    {
      id: 1,
      name: "Paco Rabanne Phantom",
      price: 200,
      description: "",
      image: "/src/assets/img/paco.svg",
    },
    {
      id: 2,
      name: "Tom Ford Black Orchid",
      price: 1,
      description: "",
      image: "/src/assets/img/tom.svg",
    },
    {
      id: 3,
      name: "Dior Sauvage",
      price: 1,
      description: "",
      image: "/src/assets/img/dior.svg",
    },
    {
      id: 4,
      name: "Tom Ford Nair",
      price: 1,
      description: "",
      image: "/src/assets/img/noir.svg",
    },
    {
      id: 5,
      name: "Dolce & Gabanna King Eau",
      price: 1,
      description: "",
      image: "/src/assets/img/paco.svg",
    },
    {
      id: 6,
      name: "YSL Y Le Parfum",
      price: 1,
      description: "",
      image: "/src/assets/img/noir.svg",
    },
    {
      id: 7,
      name: "Dolce Gabanna",
      price: 1,
      description: "",
      image: "/src/assets/img/tom.svg",
    },
    {
      id: 8,
      name: "Versace Eros Flame",
      price: 1,
      description: "",
      image: "/src/assets/img/dior.svg",
    },
    {
      id: 9,
      name: "Valentino Uomo",
      price: 1,
      description: "",
      image: "/src/assets/img/dior.svg",
    },
  ],
  index: 0,

  next: () =>
    set((state) => ({
      index: (state.index + 1) % state.parfumes.length,
    })),

  prev: () =>
    set((state) => ({
      index: state.index === 0 ? state.parfumes.length - 1 : state.index - 1,
    })),

  setIndex: (index) => set({ index }),
}));
