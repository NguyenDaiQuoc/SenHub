import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Role = 'ADMIN' | 'HUYNH_TRUONG' | 'DOAN_SINH';

export interface Tenant {
  id: string;
  name: string;
  logoUrl: string;
  themeColor: string;
  uniqueCode: string;
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  role: Role;
  rank?: string;
  tenantId: string;
  levelId?: string;
}

interface AppState {
  tenant: Tenant | null;
  user: User | null;
  isAuthenticated: boolean;
  isDarkMode: boolean;
  
  setTenant: (tenant: Tenant | null) => void;
  setUser: (user: User | null) => void;
  setAuthenticated: (status: boolean) => void;
  toggleDarkMode: () => void;
  logout: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      tenant: null,
      user: null,
      isAuthenticated: false,
      isDarkMode: false,

      setTenant: (tenant) => set({ tenant }),
      setUser: (user) => set({ user }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      logout: () => set({ user: null, tenant: null, isAuthenticated: false }),
    }),
    {
      name: 'senhub-storage',
    }
  )
);
