import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
    ArrowRight,
    Check,
    Code2,
    ExternalLink,
    Globe,
    LayoutGrid,
    Smartphone,
    Sparkles,
    Trophy,
    Users,
    Zap,
} from 'lucide-react';
import { useState } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';

// ─── Animation config (mirrors Home.tsx) ────────────────────────────────────

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
    hidden:  { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

const stagger = {
    hidden:  {},
    visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const viewport = { once: true, amount: 0.15 } as const;

// ─── Shared helpers ──────────────────────────────────────────────────────────

function SectionBadge({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
    return (
        <div className="badge-pill mb-5 inline-flex">
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
        </div>
    );
}

// ─── Data ────────────────────────────────────────────────────────────────────

type Category = 'Tous' | 'Web' | 'Mobile' | 'SaaS' | 'E-commerce' | 'Design' | 'Institutionnel';

interface Project {
    title:       string;
    category:    Exclude<Category, 'Tous'>;
    description: string;
    tech:        string[];
    gradient:    string;
    icon:        LucideIcon;
    year:        string;
    featured?:   boolean;
}

const CATEGORIES: Category[] = ['Tous', 'Web', 'Mobile', 'SaaS', 'E-commerce', 'Design', 'Institutionnel'];

const PROJECTS: Project[] = [
    {
        title: 'Plateforme E-commerce Premium',
        category: 'E-commerce',
        description: 'Boutique en ligne complète avec gestion des stocks en temps réel, paiement Stripe/CIB intégré et dashboard analytique avancé.',
        tech: ['Laravel', 'React', 'MySQL', 'Stripe'],
        gradient: 'from-blue-700 via-blue-500 to-cyan-400',
        icon: LayoutGrid,
        year: '2024',
        featured: true,
    },
    {
        title: 'Application SaaS B2B Analytics',
        category: 'SaaS',
        description: "Dashboard analytique temps réel pour la gestion d'équipes commerciales et le suivi des KPIs business.",
        tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis'],
        gradient: 'from-violet-700 via-indigo-500 to-blue-400',
        icon: Code2,
        year: '2024',
        featured: true,
    },
    {
        title: 'Portail Institutionnel Multilingue',
        category: 'Institutionnel',
        description: 'Site institutionnel avec CMS avancé, support multilingue FR/AR/EN et performances Core Web Vitals optimisées.',
        tech: ['Laravel', 'Vue.js', 'Tailwind', 'MySQL'],
        gradient: 'from-blue-600 via-indigo-500 to-violet-500',
        icon: Globe,
        year: '2024',
    },
    {
        title: 'Application Mobile Banking',
        category: 'Mobile',
        description: 'Application bancaire cross-platform avec authentification biométrique, virements instantanés et notifications push.',
        tech: ['React Native', 'Node.js', 'PostgreSQL', 'JWT'],
        gradient: 'from-emerald-600 via-teal-500 to-cyan-400',
        icon: Smartphone,
        year: '2023',
        featured: true,
    },
    {
        title: 'Dashboard Analytics IA',
        category: 'SaaS',
        description: "Plateforme d'analyse de données avec visualisations interactives, rapports automatisés et insights générés par IA.",
        tech: ['React', 'D3.js', 'TypeScript', 'FastAPI', 'Python'],
        gradient: 'from-indigo-700 via-blue-600 to-sky-400',
        icon: Zap,
        year: '2024',
    },
    {
        title: 'Marketplace Artisanat Algérien',
        category: 'E-commerce',
        description: "Place de marché dédiée aux artisans algériens avec gestion multi-vendeurs, paiement sécurisé et livraison trackée.",
        tech: ['Laravel', 'React', 'MySQL', 'Redis', 'AWS S3'],
        gradient: 'from-amber-600 via-orange-500 to-rose-400',
        icon: LayoutGrid,
        year: '2023',
    },
    {
        title: 'Site Vitrine Agence Immobilière',
        category: 'Web',
        description: 'Site moderne avec recherche avancée de biens, visite virtuelle 360° et système de prise de rendez-vous en ligne.',
        tech: ['Next.js', 'Tailwind', 'Prisma', 'PostgreSQL'],
        gradient: 'from-blue-500 via-indigo-500 to-purple-500',
        icon: Globe,
        year: '2024',
    },
    {
        title: 'Design System UI/UX Complet',
        category: 'Design',
        description: "Conception d'un système de design complet avec composants Figma, tokens de design et documentation Storybook interactive.",
        tech: ['Figma', 'Storybook', 'React', 'TypeScript'],
        gradient: 'from-pink-600 via-rose-500 to-orange-400',
        icon: LayoutGrid,
        year: '2024',
    },
    {
        title: 'App Gestion RH & Paie',
        category: 'SaaS',
        description: "Solution complète de gestion des ressources humaines : contrats, congés, paie et reporting réglementaire algérien.",
        tech: ['Vue.js', 'Laravel', 'MySQL', 'PDF.js'],
        gradient: 'from-purple-700 via-violet-600 to-indigo-500',
        icon: Users,
        year: '2023',
    },
];

// ─── 1. HERO ─────────────────────────────────────────────────────────────────

function HeroSection() {
    return (
        <section className="relative flex min-h-[58vh] items-center overflow-hidden">
            <div className="absolute inset-0" style={{ backgroundColor: 'var(--bg-page)' }}>
                <div className="bg-grid-lines absolute inset-0" />
                <motion.div
                    className="absolute -left-64 -top-64 h-[700px] w-[700px] rounded-full"
                    style={{ background: 'radial-gradient(circle, var(--orb-blue) 0%, transparent 65%)' }}
                    animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute -bottom-48 -right-48 h-[600px] w-[600px] rounded-full"
                    style={{ background: 'radial-gradient(circle, var(--orb-indigo) 0%, transparent 65%)' }}
                    animate={{ scale: [1.06, 1, 1.06], opacity: [0.5, 0.85, 0.5] }}
                    transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                />
            </div>

            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 lg:px-8">
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate="visible"
                    className="mx-auto max-w-3xl text-center"
                >
                    <motion.div variants={fadeUp}>
                        <SectionBadge icon={Trophy} label="Nos Réalisations" />
                    </motion.div>

                    <motion.h1
                        variants={fadeUp}
                        className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
                        style={{ color: 'var(--text-1)' }}
                    >
                        Des projets qui{' '}
                        <span className="text-shimmer">font la différence</span>
                    </motion.h1>

                    <motion.p
                        variants={fadeUp}
                        className="mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
                        style={{ color: 'var(--text-2)' }}
                    >
                        Plus de 50 projets livrés avec succès. Découvrez comment nous avons
                        transformé les visions de nos clients en produits digitaux exceptionnels.
                    </motion.p>

                    {/* Inline stats */}
                    <motion.div
                        variants={fadeUp}
                        className="mt-8 flex flex-wrap items-center justify-center gap-8 text-sm"
                        style={{ color: 'var(--text-3)' }}
                    >
                        {([
                            { value: '50+', label: 'Projets livrés' },
                            { value: '98%', label: 'Clients satisfaits' },
                            { value: '4 ans', label: "d'expérience" },
                        ] as const).map((stat) => (
                            <span key={stat.label} className="flex items-center gap-2">
                                <span className="text-lg font-bold text-blue-500">{stat.value}</span>
                                <span>{stat.label}</span>
                            </span>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

// ─── 2. FILTER + GRID ────────────────────────────────────────────────────────

function ProjectsGrid() {
    const [active, setActive] = useState<Category>('Tous');

    const filtered = active === 'Tous'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === active);

    return (
        <section className="pb-24 pt-4">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Filter tabs */}
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    className="mb-10 flex flex-wrap justify-center gap-2"
                >
                    {CATEGORIES.map((cat) => (
                        <motion.button
                            key={cat}
                            variants={fadeUp}
                            onClick={() => setActive(cat)}
                            className="rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-95"
                            style={
                                active === cat
                                    ? { backgroundColor: '#2563eb', color: '#fff', boxShadow: '0 0 0 1px #2563eb' }
                                    : {
                                        border: '1px solid var(--border)',
                                        backgroundColor: 'var(--bg-overlay)',
                                        color: 'var(--text-2)',
                                      }
                            }
                        >
                            {cat}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Cards grid */}
                <motion.div
                    key={active}
                    variants={stagger}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {filtered.map((project) => (
                        <motion.div
                            key={project.title}
                            variants={fadeUp}
                            className="glass card-hover group overflow-hidden rounded-2xl"
                        >
                            {/* Gradient header */}
                            <div className={`relative h-52 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                                <div
                                    className="absolute inset-0"
                                    style={{
                                        backgroundImage:
                                            'linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)',
                                        backgroundSize: '24px 24px',
                                    }}
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <project.icon className="h-28 w-28 text-white/10" />
                                </div>
                                <div className="absolute left-3 top-3 flex gap-2">
                                    <span className="rounded-full bg-black/30 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                                        {project.category}
                                    </span>
                                    {project.featured && (
                                        <span className="rounded-full bg-yellow-400/90 px-2.5 py-1 text-[10px] font-bold text-yellow-900">
                                            ⭐ Featured
                                        </span>
                                    )}
                                </div>
                                <span
                                    className="absolute bottom-3 right-3 text-xs text-white/50"
                                >
                                    {project.year}
                                </span>
                            </div>

                            {/* Body */}
                            <div className="p-5">
                                <h3 className="mb-1.5 text-base font-semibold" style={{ color: 'var(--text-1)' }}>
                                    {project.title}
                                </h3>
                                <p className="mb-4 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="rounded-full px-2.5 py-0.5 text-xs"
                                            style={{
                                                border: '1px solid var(--border)',
                                                backgroundColor: 'var(--bg-overlay)',
                                                color: 'var(--text-2)',
                                            }}
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-blue-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    <span>Voir le projet</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Empty state */}
                {filtered.length === 0 && (
                    <div className="py-20 text-center" style={{ color: 'var(--text-3)' }}>
                        <LayoutGrid className="mx-auto mb-4 h-10 w-10 opacity-30" />
                        <p className="text-sm">Aucun projet dans cette catégorie pour le moment.</p>
                    </div>
                )}
            </div>
        </section>
    );
}

// ─── 3. PROCESS HIGHLIGHT ────────────────────────────────────────────────────

const PROCESS_ITEMS = [
    { icon: Check, text: 'Délais respectés à 100%' },
    { icon: Check, text: 'Code propre et maintenable' },
    { icon: Check, text: 'Tests et QA systématiques' },
    { icon: Check, text: 'Support post-livraison inclus' },
    { icon: Check, text: 'Documentation complète' },
    { icon: Check, text: 'Mises à jour régulières' },
];

function QualityBanner() {
    return (
        <section className="relative overflow-hidden py-16">
            <div
                className="pointer-events-none absolute inset-0"
                style={{ background: 'linear-gradient(180deg, transparent 0%, var(--orb-blue) 50%, transparent 100%)' }}
            />
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    className="rounded-2xl p-8 text-center glass"
                >
                    <motion.div variants={fadeUp}>
                        <SectionBadge icon={Sparkles} label="Notre engagement qualité" />
                    </motion.div>
                    <motion.h2 variants={fadeUp} className="section-heading mb-8">
                        Chaque projet, <span className="text-gradient-blue">une promesse tenue</span>
                    </motion.h2>
                    <motion.div
                        variants={stagger}
                        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
                    >
                        {PROCESS_ITEMS.map((item) => (
                            <motion.div
                                key={item.text}
                                variants={fadeUp}
                                className="flex flex-col items-center gap-2 rounded-xl p-4"
                                style={{
                                    border: '1px solid var(--border)',
                                    backgroundColor: 'var(--bg-overlay)',
                                }}
                            >
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600/20">
                                    <item.icon className="h-4 w-4 text-blue-500" />
                                </span>
                                <span className="text-center text-xs leading-snug" style={{ color: 'var(--text-2)' }}>
                                    {item.text}
                                </span>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

// ─── 4. CTA ──────────────────────────────────────────────────────────────────

function CTASection() {
    return (
        <section className="relative overflow-hidden py-24">
            <div
                className="absolute inset-0"
                style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, var(--orb-blue) 0%, transparent 65%)' }}
            />
            <div className="bg-grid-dots pointer-events-none absolute inset-0" />

            <motion.div
                className="pointer-events-none absolute -left-40 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full"
                style={{ background: 'radial-gradient(circle, var(--orb-blue) 0%, transparent 65%)' }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="pointer-events-none absolute -right-40 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full"
                style={{ background: 'radial-gradient(circle, var(--orb-cyan) 0%, transparent 65%)' }}
                animate={{ scale: [1.1, 1, 1.1] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
                    <motion.div variants={fadeUp}>
                        <SectionBadge icon={Sparkles} label="Votre prochain projet" />
                    </motion.div>

                    <motion.h2
                        variants={fadeUp}
                        className="text-4xl font-bold sm:text-5xl"
                        style={{ color: 'var(--text-1)' }}
                    >
                        Votre projet sera{' '}
                        <br />
                        <span className="text-gradient-blue">notre prochaine réussite</span>
                    </motion.h2>

                    <motion.p variants={fadeUp} className="section-subtext mx-auto mt-5 max-w-lg">
                        Discutons de votre vision. Obtenez une estimation gratuite en quelques minutes
                        grâce à notre configurateur intelligent.
                    </motion.p>

                    <motion.div
                        variants={fadeUp}
                        className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
                    >
                        <Link href="/configurator" className="btn-primary px-8 py-4 text-base">
                            Démarrer un projet
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <a href="/#contact" className="btn-ghost px-8 py-4 text-base">
                            Nous contacter
                        </a>
                    </motion.div>

                    <motion.div
                        variants={fadeUp}
                        className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs"
                        style={{ color: 'var(--text-3)' }}
                    >
                        {['Devis gratuit & sans engagement', 'Réponse sous 24h', 'Équipe basée en Algérie'].map((item) => (
                            <span key={item} className="flex items-center gap-1.5">
                                <Check className="h-3.5 w-3.5 text-blue-500" />
                                {item}
                            </span>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function Projects() {
    return (
        <GuestLayout>
            <Head title="Nos Réalisations — Tetralis" />
            <HeroSection />
            <ProjectsGrid />
            <QualityBanner />
            <CTASection />
        </GuestLayout>
    );
}
