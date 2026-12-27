import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface ITenant {
  id: number;
  name: string;
  address: string;
}

export interface IUser {
  email: string;
  id: number;
  firstName: string;
  lastName: string;
  role: string;
  tenant?: ITenant;
}

interface IAuthState {
  user: null | IUser;
  setUser: (newUserState: IUser) => void;
  logout: () => void;
}

export const useAuthStore = create<IAuthState>()(
  devtools((set) => ({
    user: null,
    setUser: (newUserState: IUser) => set({ user: newUserState }),
    logout: () => set({ user: null }),
  })),
);
