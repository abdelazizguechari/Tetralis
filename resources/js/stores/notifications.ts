import { create } from 'zustand';
import type { Notification } from '@/types';

interface NotificationState {
    notifications: Notification[];
    unread: number;
    addNotification: (notification: Omit<Notification, 'id' | 'read'>) => void;
    markAllRead: () => void;
    clearAll: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
    notifications: [],
    unread: 0,

    addNotification: (notification) =>
        set((state) => {
            const newNotif: Notification = {
                ...notification,
                id: crypto.randomUUID(),
                read: false,
            };
            return {
                notifications: [newNotif, ...state.notifications].slice(0, 50),
                unread: state.unread + 1,
            };
        }),

    markAllRead: () =>
        set((state) => ({
            notifications: state.notifications.map((n) => ({ ...n, read: true })),
            unread: 0,
        })),

    clearAll: () => set({ notifications: [], unread: 0 }),
}));
