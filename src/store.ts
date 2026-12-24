import { create } from "zustand";
import { devtools } from "zustand/middleware";

export interface IUser {
  email: string;
  id: number;
  firstName: string;
  lastName: string;
  role: string;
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
