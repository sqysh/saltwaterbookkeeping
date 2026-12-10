import { create } from 'zustand'

interface AppState {
  navigationDrawer: boolean
  openNavigationDrawer: () => void
  closeNavigationDrawer: () => void
}

export const useAppStore = create<AppState>((set) => ({
  navigationDrawer: false,
  openNavigationDrawer: () => set({ navigationDrawer: true }),
  closeNavigationDrawer: () => set({ navigationDrawer: false })
}))
