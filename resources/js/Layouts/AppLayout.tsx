import { Link, router, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Bell,
    BookOpen,
    Calendar,
    ChevronDown,
    ChevronRight,
    FileText,
    FolderKanban,
    Gauge,
    Layers,
    LogOut,
    Menu,
    MessageSquare,
    Settings,
    Users,
    X,
    Zap,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useSidebarStore } from '@/stores/sidebar';
import { useNotificationStore } from '@/stores/notifications';
import type { PageProps, User } from '@/types';

// ---------------------------------------------------------------------------
// Sidebar nav config
// ---------------------------------------------------------------------------

interface NavGroup {
    label: string;
    items: NavItem[];
}

interface NavItem {
    label: string;
    href: string;
    icon: React.ReactNode;
    badge?: number | string;
}

function buildNavGroups(unreadLeads: number): NavGroup[] {
    return [
        {
            label: 'Vue générale',
            items: [
                {
                    label: 'Dashboard',
                    href: route('admin.dashboard'),
                    icon: <Gauge className="h-4 w-4" />,
                },
            ],
        },
        {
            label: 'Contenu',
            items: [
                {
                    label: 'Projets',
                    href: route('admin.projects.index'),
                    icon: <FolderKanban className="h-4 w-4" />,
                },
                {
                    label: 'Articles',
                    href: route('admin.articles.index'),
                    icon: <BookOpen className="h-4 w-4" />,
                },
                {
                    label: 'Événements',
                    href: route('admin.events.index'),
                    icon: <Calendar className="h-4 w-4" />,
                },
            ],
        },
        {
            label: 'CRM',
            items: [
                {
                    label: 'Leads',
                    href: route('admin.leads.index'),
                    icon: <MessageSquare className="h-4 w-4" />,
                    badge: unreadLeads > 0 ? unreadLeads : undefined,
                },
                {
                    label: 'Plans & Tarifs',
                    href: route('admin.plans.index'),
                    icon: <Layers className="h-4 w-4" />,
                },
            ],
        },
        {
            label: 'Système',
            items: [
                {
                    label: 'Utilisateurs',
                    href: route('admin.users.index'),
                    icon: <Users className="h-4 w-4" />,
                },
                {
                    label: 'Paramètres',
                    href: route('admin.settings.index'),
                    icon: <Settings className="h-4 w-4" />,
                },
                {
                    label: 'Logs IA',
                    href: route('admin.ai.index'),
                    icon: <Zap className="h-4 w-4" />,
                },
            ],
        },
    ];
}

// ---------------------------------------------------------------------------
// Sidebar
// ---------------------------------------------------------------------------

interface SidebarProps {
    user: User;
    unreadLeads: number;
    isRTL: boolean;
}

function Sidebar({ user, unreadLeads, isRTL }: SidebarProps) {
    const { collapsed, setCollapsed } = useSidebarStore();
    const navGroups = buildNavGroups(unreadLeads);
    const { url } = usePage();

    const isActive = (href: string) => {
        try {
            const path = new URL(href, 'http://localhost').pathname;
            return url === path || url.startsWith(path + '/');
        } catch {
            return url === href || url.startsWith(href + '/');
        }
    };

    return (
        <motion.aside
            animate={{ width: collapsed ? 64 : 240 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className={`fixed inset-y-0 z-30 flex flex-col border-r border-white/5 bg-[#070C18] overflow-hidden ${
                isRTL ? 'right-0' : 'left-0'
            }`}
        >
            {/* Logo */}
            <div className="flex h-16 shrink-0 items-center justify-between px-4">
                <Link href={route('admin.dashboard')} className="flex items-center gap-2.5">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-md shadow-cyan-500/25">
                        <span className="text-[10px] font-bold text-[#0A0F1E]">T</span>
                    </div>
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.span
                                initial={{ opacity: 0, width: 0 }}
                                animate={{ opacity: 1, width: 'auto' }}
                                exit={{ opacity: 0, width: 0 }}
                                className="font-display text-sm font-bold text-white overflow-hidden whitespace-nowrap"
                            >
                                Tetralis
                            </motion.span>
                        )}
                    </AnimatePresence>
                </Link>

                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="shrink-0 text-slate-500 hover:text-slate-300"
                    aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    <ChevronRight
                        className={`h-4 w-4 transition-transform duration-200 ${collapsed ? '' : 'rotate-180'}`}
                    />
                </button>
            </div>

            {/* Nav */}
            <nav className="flex-1 overflow-y-auto overflow-x-hidden px-2 py-4">
                {navGroups.map((group) => (
                    <div key={group.label} className="mb-6">
                        <AnimatePresence>
                            {!collapsed && (
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-600"
                                >
                                    {group.label}
                                </motion.p>
                            )}
                        </AnimatePresence>

                        {group.items.map((item) => {
                            const active = isActive(item.href);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`group relative mb-0.5 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                                        active
                                            ? 'bg-cyan-500/10 text-cyan-400'
                                            : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'
                                    }`}
                                    title={collapsed ? item.label : undefined}
                                >
                                    {active && (
                                        <motion.div
                                            layoutId="sidebar-active"
                                            className={`absolute inset-y-0 ${isRTL ? 'right-0' : 'left-0'} w-0.5 rounded-full bg-cyan-400`}
                                        />
                                    )}
                                    <span className="shrink-0">{item.icon}</span>
                                    <AnimatePresence>
                                        {!collapsed && (
                                            <motion.span
                                                initial={{ opacity: 0, width: 0 }}
                                                animate={{ opacity: 1, width: 'auto' }}
                                                exit={{ opacity: 0, width: 0 }}
                                                className="flex-1 overflow-hidden whitespace-nowrap"
                                            >
                                                {item.label}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                    {item.badge !== undefined && !collapsed && (
                                        <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-500 px-1.5 text-[10px] font-bold text-[#0A0F1E]">
                                            {item.badge}
                                        </span>
                                    )}
                                    {item.badge !== undefined && collapsed && (
                                        <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-500 text-[9px] font-bold text-[#0A0F1E]">
                                            {item.badge}
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                ))}
            </nav>

            {/* User info at bottom */}
            <div className="shrink-0 border-t border-white/5 p-3">
                <button
                    onClick={() => router.post(route('logout'))}
                    className="group flex w-full items-center gap-3 rounded-lg px-2 py-2 text-sm text-slate-500 transition-colors hover:bg-white/5 hover:text-slate-300"
                    title={collapsed ? 'Déconnexion' : undefined}
                >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-600 to-slate-700 text-xs font-semibold text-white">
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.div
                                initial={{ opacity: 0, width: 0 }}
                                animate={{ opacity: 1, width: 'auto' }}
                                exit={{ opacity: 0, width: 0 }}
                                className="flex flex-1 items-center justify-between overflow-hidden"
                            >
                                <div className="min-w-0">
                                    <p className="truncate text-xs font-medium text-slate-300">
                                        {user.name}
                                    </p>
                                    <p className="truncate text-[10px] text-slate-600">
                                        {user.email}
                                    </p>
                                </div>
                                <LogOut className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </button>
            </div>
        </motion.aside>
    );
}

// ---------------------------------------------------------------------------
// Topbar
// ---------------------------------------------------------------------------

interface TopbarProps {
    title?: string;
    user: User;
    isRTL: boolean;
    sidebarCollapsed: boolean;
}

function Topbar({ title, user, isRTL, sidebarCollapsed }: TopbarProps) {
    const { notifications, unread, markAllRead } = useNotificationStore();
    const [notifOpen, setNotifOpen] = useState(false);

    const sidebarWidth = sidebarCollapsed ? 64 : 240;

    return (
        <header
            className={`fixed top-0 right-0 z-20 flex h-16 items-center justify-between border-b border-white/5 bg-[#0A0F1E]/80 px-4 backdrop-blur-xl transition-all duration-200 sm:px-6`}
            style={
                isRTL
                    ? { right: sidebarWidth, left: 0 }
                    : { left: sidebarWidth, right: 0 }
            }
        >
            <div className="flex items-center gap-4">
                {title && (
                    <h1 className="text-base font-semibold text-white">{title}</h1>
                )}
            </div>

            <div className="flex items-center gap-3">
                {/* Notifications */}
                <div className="relative">
                    <button
                        onClick={() => {
                            setNotifOpen((v) => !v);
                            if (!notifOpen) markAllRead();
                        }}
                        className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-white/20 hover:text-white"
                    >
                        <Bell className="h-4 w-4" />
                        {unread > 0 && (
                            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-500 text-[9px] font-bold text-[#0A0F1E]">
                                {unread > 9 ? '9+' : unread}
                            </span>
                        )}
                    </button>

                    <AnimatePresence>
                        {notifOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                                transition={{ duration: 0.15 }}
                                className={`absolute top-full mt-2 z-50 w-80 overflow-hidden rounded-xl border border-white/10 bg-[#0F1629] shadow-2xl ${
                                    isRTL ? 'left-0' : 'right-0'
                                }`}
                            >
                                <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
                                    <span className="text-sm font-semibold text-white">
                                        Notifications
                                    </span>
                                    <button
                                        onClick={() => setNotifOpen(false)}
                                        className="text-slate-500 hover:text-slate-300"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>

                                <div className="max-h-80 overflow-y-auto">
                                    {notifications.length === 0 ? (
                                        <div className="px-4 py-8 text-center text-sm text-slate-600">
                                            Aucune notification
                                        </div>
                                    ) : (
                                        notifications.map((notif) => (
                                            <div
                                                key={notif.id}
                                                className={`border-b border-white/5 px-4 py-3 last:border-0 ${
                                                    !notif.read ? 'bg-cyan-500/5' : ''
                                                }`}
                                            >
                                                <p className="text-sm text-slate-300">
                                                    {notif.message}
                                                </p>
                                                <p className="mt-1 text-xs text-slate-600">
                                                    {notif.time}
                                                </p>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* User avatar */}
                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-cyan-700 text-xs font-bold text-[#0A0F1E] shadow-md shadow-cyan-500/20">
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden text-sm font-medium text-slate-300 lg:block">
                        {user.name}
                    </span>
                </div>
            </div>
        </header>
    );
}

// ---------------------------------------------------------------------------
// AppLayout
// ---------------------------------------------------------------------------

interface AppLayoutProps {
    children: React.ReactNode;
    title?: string;
}

export default function AppLayout({ children, title }: AppLayoutProps) {
    const { auth, currentLocale, isRTL, unreadLeads = 0 } = usePage<PageProps>().props;
    const { collapsed } = useSidebarStore();
    const sidebarWidth = collapsed ? 64 : 240;

    return (
        <div
            className="min-h-screen bg-[#0A0F1E] text-[#F8FAFC] antialiased"
            dir={isRTL ? 'rtl' : 'ltr'}
            lang={currentLocale}
        >
            <Sidebar
                user={auth.user}
                unreadLeads={unreadLeads}
                isRTL={isRTL}
            />

            <Topbar
                title={title}
                user={auth.user}
                isRTL={isRTL}
                sidebarCollapsed={collapsed}
            />

            {/* Main content */}
            <motion.main
                animate={{ marginLeft: isRTL ? 0 : sidebarWidth, marginRight: isRTL ? sidebarWidth : 0 }}
                transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                className="min-h-screen pt-16"
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={typeof window !== 'undefined' ? window.location.pathname : ''}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="p-6"
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </motion.main>
        </div>
    );
}
