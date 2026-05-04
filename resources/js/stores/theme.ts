import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';

interface ThemeState {
    theme: Theme;
    currency: 'DZD' | 'EUR';
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
    setCurrency: (currency: 'DZD' | 'EUR') => void;
}

function applyTheme(theme: Theme): void {
    const root = document.documentElement;
    if (theme === 'dark') {
        root.classList.add('dark');
    } else {
        root.classList.remove('dark');
    }
}

export const useThemeStore = create<ThemeState>()(
    persist(
        (set, get) => ({
            theme: 'dark',
            currency: 'DZD',

            setTheme: (theme) => {
                applyTheme(theme);
                set({ theme });
            },

            toggleTheme: () => {
                const next: Theme = get().theme === 'dark' ? 'light' : 'dark';
                applyTheme(next);
                set({ theme: next });
            },

            setCurrency: (currency) => set({ currency }),
        }),
        {
            name: 'tetralis-theme',
            onRehydrateStorage: () => (state) => {
                if (state) applyTheme(state.theme);
            },
        },
    ),
);
