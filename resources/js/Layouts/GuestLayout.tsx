import { Link, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { animations } from '@/lib/animations';
import { useThemeStore } from '@/stores/theme';
import type { PageProps } from '@/types';

// ---------------------------------------------------------------------------
// Nav items
// ---------------------------------------------------------------------------

interface NavItem { label: string; href: string }

const NAV_ITEMS: NavItem[] = [
    { label: 'Services',   href: '/#services' },
    { label: 'Projets',    href: '/projects'  },
    { label: 'Blog',       href: '/blog'      },
    { label: 'Événements', href: '/events'    },
    { label: 'Contact',    href: '/#contact'  },
];

// ---------------------------------------------------------------------------
// Language switcher
// ---------------------------------------------------------------------------

const LOCALES = [
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'ar', label: 'العربية',  flag: '🇩🇿' },
    { code: 'en', label: 'English',  flag: '🇬🇧' },
] as const;

function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
    const [open, setOpen] = useState(false);
    const current = LOCALES.find((l) => l.code === currentLocale) ?? LOCALES[0];

    return (
        <div className="relative">
            <button
                onClick={() => setOpen((v) => !v)}
                className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition-colors"
                style={{
                    border:  '1px solid var(--border)',
                    background: 'var(--bg-overlay)',
                    color: 'var(--text-2)',
                }}
            >
                <Globe className="h-3.5 w-3.5" />
                <span>{current.flag}</span>
                <span className="hidden sm:inline" style={{ color: 'var(--text-2)' }}>{current.label}</span>
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-xl shadow-2xl"
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            border: '1px solid var(--border)',
                        }}
                        onMouseLeave={() => setOpen(false)}
                    >
                        {LOCALES.map((locale) => (
                            <a
                                key={locale.code}
                                href={`?lang=${locale.code}`}
                                className="flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors"
                                style={{
                                    color: locale.code === currentLocale ? '#2563eb' : 'var(--text-2)',
                                }}
                                onClick={() => setOpen(false)}
                            >
                                <span>{locale.flag}</span>
                                <span>{locale.label}</span>
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ---------------------------------------------------------------------------
// Theme toggle button
// ---------------------------------------------------------------------------

function ThemeToggle() {
    const { theme, toggleTheme } = useThemeStore();

    return (
        <motion.button
            onClick={toggleTheme}
            whileTap={{ scale: 0.92 }}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg transition-colors"
            style={{
                border:           '1px solid var(--border)',
                backgroundColor:  'var(--bg-overlay)',
                color:            'var(--text-2)',
            }}
            aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
            title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
        >
            <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                    <motion.span
                        key="sun"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0,   opacity: 1 }}
                        exit={{   rotate:  90,  opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="absolute"
                    >
                        <Sun className="h-4 w-4 text-amber-400" />
                    </motion.span>
                ) : (
                    <motion.span
                        key="moon"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0,  opacity: 1 }}
                        exit={{   rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="absolute"
                    >
                        <Moon className="h-4 w-4 text-blue-600" />
                    </motion.span>
                )}
            </AnimatePresence>
        </motion.button>
    );
}

// ---------------------------------------------------------------------------
// Navbar
// ---------------------------------------------------------------------------

function Navbar({ currentLocale }: { currentLocale: string }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 z-40 w-full transition-all duration-300 ${
                scrolled ? 'nav-scrolled border-b' : 'bg-transparent'
            }`}
            style={scrolled ? { borderBottomColor: 'var(--border)' } : undefined}
        >
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="group flex items-center gap-2.5">
                    <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-600/30">
                        <span className="text-sm font-black text-white">T</span>
                        <motion.div
                            className="absolute inset-0 rounded-xl border border-blue-400/30"
                            animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0, 0.6] }}
                            transition={{ duration: 2.5, repeat: Infinity }}
                        />
                    </div>
                    <span
                        className="font-display text-lg font-bold tracking-tight"
                        style={{ color: 'var(--text-1)' }}
                    >
                        Tetralis
                    </span>
                </Link>

                {/* Desktop nav */}
                <ul className="hidden items-center gap-1 lg:flex">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.href}>
                            <a
                                href={item.href}
                                className="rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-[rgba(37,99,235,0.07)]"
                                style={{ color: 'var(--text-2)' }}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Right controls */}
                <div className="flex items-center gap-2.5">
                    <LanguageSwitcher currentLocale={currentLocale} />
                    <ThemeToggle />
                    <Link href="/configurator" className="btn-primary hidden sm:inline-flex">
                        Démarrer un projet
                    </Link>
                    {/* Mobile toggle */}
                    <button
                        className="flex items-center justify-center rounded-lg p-2 transition-colors lg:hidden"
                        style={{
                            border:          '1px solid var(--border)',
                            backgroundColor: 'var(--bg-overlay)',
                            color:           'var(--text-2)',
                        }}
                        onClick={() => setMobileOpen((v) => !v)}
                        aria-label="Menu"
                    >
                        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden border-b backdrop-blur-xl lg:hidden"
                        style={{
                            backgroundColor: 'var(--nav-blur-bg)',
                            borderBottomColor: 'var(--border)',
                        }}
                    >
                        <ul className="px-4 pb-6 pt-2">
                            {NAV_ITEMS.map((item) => (
                                <li key={item.href}>
                                    <a
                                        href={item.href}
                                        className="block rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-[rgba(37,99,235,0.07)]"
                                        style={{ color: 'var(--text-2)' }}
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                            <li className="mt-4">
                                <Link
                                    href="/configurator"
                                    className="block rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    Démarrer un projet
                                </Link>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

function Footer({ isRTL }: { isRTL: boolean }) {
    const currentYear = new Date().getFullYear();

    return (
        <footer
            dir={isRTL ? 'rtl' : 'ltr'}
            style={{
                backgroundColor: 'var(--bg-raised)',
                borderTop: '1px solid var(--border-faint)',
            }}
        >
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700">
                                <span className="text-sm font-black text-white">T</span>
                            </div>
                            <span
                                className="font-display text-lg font-bold"
                                style={{ color: 'var(--text-1)' }}
                            >
                                Tetralis Solutions
                            </span>
                        </div>
                        <p className="mt-4 max-w-xs text-sm leading-relaxed" style={{ color: 'var(--text-3)' }}>
                            Agence digitale premium basée en Algérie. Nous construisons des produits
                            digitaux qui créent une valeur réelle pour nos clients.
                        </p>
                        <div className="mt-6 flex gap-3">
                            {[
                                {
                                    label: 'LinkedIn',
                                    href: 'https://linkedin.com/company/tetralis',
                                    icon: (
                                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                        </svg>
                                    ),
                                },
                                {
                                    label: 'GitHub',
                                    href: 'https://github.com/tetralis',
                                    icon: (
                                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                    ),
                                },
                            ].map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-9 w-9 items-center justify-center rounded-lg transition-all hover:text-blue-500"
                                    style={{
                                        border: '1px solid var(--border)',
                                        color: 'var(--text-3)',
                                    }}
                                    aria-label={social.label}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h3
                            className="mb-4 text-xs font-semibold uppercase tracking-widest"
                            style={{ color: 'var(--text-2)' }}
                        >
                            Services
                        </h3>
                        <ul className="space-y-2.5">
                            {['Développement Web','Applications Mobiles','Design UI/UX','SEO & Performance','Branding','Automatisation'].map((s) => (
                                <li key={s}>
                                    <a
                                        href="/#services"
                                        className="text-sm transition-colors hover:text-blue-500"
                                        style={{ color: 'var(--text-3)' }}
                                    >
                                        {s}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3
                            className="mb-4 text-xs font-semibold uppercase tracking-widest"
                            style={{ color: 'var(--text-2)' }}
                        >
                            Entreprise
                        </h3>
                        <ul className="space-y-2.5">
                            {[
                                { label: 'À propos',   href: '/#about'   },
                                { label: 'Projets',    href: '/projects'  },
                                { label: 'Blog',       href: '/blog'      },
                                { label: 'Événements', href: '/events'    },
                                { label: 'Contact',    href: '/#contact'  },
                            ].map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm transition-colors hover:text-blue-500"
                                        style={{ color: 'var(--text-3)' }}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div
                    className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row"
                    style={{ borderTopColor: 'var(--border-faint)' }}
                >
                    <p className="text-xs" style={{ color: 'var(--text-3)' }}>
                        © {currentYear} Tetralis Solutions SARL. Tous droits réservés. Alger, Algérie.
                    </p>
                    <div className="flex gap-6">
                        {[
                            { label: 'Confidentialité', href: '/privacy' },
                            { label: 'Conditions',      href: '/terms'   },
                        ].map((l) => (
                            <a
                                key={l.label}
                                href={l.href}
                                className="text-xs transition-colors hover:text-blue-500"
                                style={{ color: 'var(--text-3)' }}
                            >
                                {l.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}

// ---------------------------------------------------------------------------
// GuestLayout
// ---------------------------------------------------------------------------

interface GuestLayoutProps { children: React.ReactNode }

export default function GuestLayout({ children }: GuestLayoutProps) {
    const { currentLocale, isRTL } = usePage<PageProps>().props;

    return (
        <div
            className="min-h-screen antialiased"
            style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-1)' }}
            dir={isRTL ? 'rtl' : 'ltr'}
            lang={currentLocale}
        >
            <Navbar currentLocale={currentLocale} />

            <main>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={typeof window !== 'undefined' ? window.location.pathname : ''}
                        {...animations.fadeUp}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>

            <Footer isRTL={isRTL} />
        </div>
    );
}
