import { Head, Link } from '@inertiajs/react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
    ArrowRight,
    Calendar,
    Check,
    ChevronDown,
    Code2,
    Globe,
    LayoutGrid,
    Megaphone,
    Search,
    Smartphone,
    Sparkles,
    Star,
    Trophy,
    Users,
    Zap,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';

// ─── Shared animation config ──────────────────────────────────────────────

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
    hidden:  { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

const stagger = {
    hidden:  {},
    visible: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
};

const viewport = { once: true, amount: 0.18 } as const;

// ─── Helpers ──────────────────────────────────────────────────────────────

function SectionBadge({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
    return (
        <div className="badge-pill mb-5 inline-flex">
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
        </div>
    );
}

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
    const spanRef   = useRef<HTMLSpanElement>(null);
    const inView    = useInView(spanRef, { once: true });
    const motionVal = useMotionValue(0);
    const springVal = useSpring(motionVal, { duration: 1800, bounce: 0 });

    useEffect(() => { if (inView) motionVal.set(to); }, [inView, to, motionVal]);
    useEffect(
        () => springVal.on('change', (v) => {
            if (spanRef.current) spanRef.current.textContent = Math.round(v) + suffix;
        }),
        [springVal, suffix],
    );

    return <span ref={spanRef}>0{suffix}</span>;
}

// ─── 1. HERO ────────────────────────────────────────────────────────────────

function HeroSection() {
    return (
        <section className="relative flex min-h-screen items-center overflow-hidden">

            {/* ── background ── */}
            <div className="absolute inset-0" style={{ backgroundColor: 'var(--bg-page)' }}>
                <div className="bg-grid-lines absolute inset-0" />

                {/* blue orb — top-left */}
                <motion.div
                    className="absolute -left-64 -top-64 h-[700px] w-[700px] rounded-full"
                    style={{ background: 'radial-gradient(circle, var(--orb-blue) 0%, transparent 65%)' }}
                    animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* cyan orb — bottom-right */}
                <motion.div
                    className="absolute -bottom-64 -right-64 h-[700px] w-[700px] rounded-full"
                    style={{ background: 'radial-gradient(circle, var(--orb-cyan) 0%, transparent 65%)' }}
                    animate={{ scale: [1.08, 1, 1.08], opacity: [0.5, 0.9, 0.5] }}
                    transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* indigo orb — center */}
                <motion.div
                    className="absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{ background: 'radial-gradient(ellipse, var(--orb-indigo) 0%, transparent 65%)' }}
                    animate={{ opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                />
            </div>

            {/* ── content ── */}
            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate="visible"
                    className="mx-auto max-w-4xl text-center"
                >
                    {/* Badge */}
                    <motion.div variants={fadeUp}>
                        <SectionBadge icon={Sparkles} label="L'agence digitale #1 en Algérie" />
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        variants={fadeUp}
                        className="mt-2 text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl"
                        style={{ color: 'var(--text-1)' }}
                    >
                        Bâtissez Votre{' '}
                        <span className="text-shimmer">Avenir Digital</span>
                        <br />
                        Avec Tetralis
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        variants={fadeUp}
                        className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed sm:text-xl"
                        style={{ color: 'var(--text-2)' }}
                    >
                        Nous créons des expériences digitales exceptionnelles qui transforment
                        votre vision en produits performants. De la conception à la livraison,
                        nous gérons tout.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        variants={fadeUp}
                        className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
                    >
                        <Link href="/configurator" className="btn-primary px-8 py-4 text-base">
                            Démarrer un projet
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link href="/projects" className="btn-ghost px-8 py-4 text-base">
                            Voir nos réalisations
                        </Link>
                    </motion.div>

                    {/* Social proof */}
                    <motion.div
                        variants={fadeUp}
                        className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm"
                        style={{ color: 'var(--text-3)' }}
                    >
                        <span className="flex items-center gap-2">
                            <span className="flex -space-x-2">
                                {(['#1E40AF', '#2563EB', '#3B82F6', '#60A5FA'] as const).map((bg, i) => (
                                    <span
                                        key={i}
                                        className="flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-bold text-white"
                                        style={{ backgroundColor: bg, border: '2px solid var(--bg-page)' }}
                                    >
                                        {String.fromCharCode(65 + i)}
                                    </span>
                                ))}
                            </span>
                            <span>50+ entreprises nous font confiance</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                            {[1,2,3,4,5].map((i) => (
                                <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                            ))}
                            <span className="ml-0.5">4.9 / 5</span>
                        </span>
                    </motion.div>
                </motion.div>

                {/* ── floating info cards ── */}
                <div className="pointer-events-none hidden lg:block">
                    <motion.div
                        className="glass absolute left-[4%] top-1/2 -translate-y-1/2 rounded-xl px-4 py-3"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <p className="text-xs" style={{ color: 'var(--text-3)' }}>Technologies</p>
                        <div className="mt-2 flex gap-1.5">
                            {['React', 'Laravel', 'TS'].map((t) => (
                                <span key={t} className="rounded-full bg-blue-600/20 px-2 py-0.5 text-[10px] font-semibold text-blue-500 dark:text-blue-300">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="glass absolute right-[4%] top-1/2 -translate-y-1/2 rounded-xl px-4 py-3"
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                    >
                        <p className="text-xs" style={{ color: 'var(--text-3)' }}>Livraison</p>
                        <p className="mt-1 text-lg font-bold" style={{ color: 'var(--text-1)' }}>14j</p>
                        <p className="text-[10px]" style={{ color: 'var(--text-3)' }}>délai moyen</p>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
                <span className="text-[10px] uppercase tracking-widest" style={{ color: 'var(--text-3)' }}>Défiler</span>
                <ChevronDown className="h-4 w-4" style={{ color: 'var(--text-3)' }} />
            </motion.div>
        </section>
    );
}

// ─── 2. STATS ───────────────────────────────────────────────────────────────

const STATS = [
    { label: 'Projets livrés',       value: 50,  suffix: '+', icon: Trophy   },
    { label: 'Clients satisfaits',   value: 40,  suffix: '+', icon: Users    },
    { label: "Années d'expertise",   value: 4,   suffix: '',  icon: Calendar },
    { label: 'Taux de satisfaction', value: 98,  suffix: '%', icon: Star     },
] satisfies { label: string; value: number; suffix: string; icon: LucideIcon }[];

function StatsSection() {
    return (
        <section className="py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    className="grid grid-cols-2 gap-4 md:grid-cols-4"
                >
                    {STATS.map((stat) => (
                        <motion.div
                            key={stat.label}
                            variants={fadeUp}
                            className="glass card-hover rounded-2xl p-6 text-center"
                        >
                            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/15">
                                <stat.icon className="h-5 w-5 text-blue-500" />
                            </div>
                            <div className="text-3xl font-bold" style={{ color: 'var(--text-1)' }}>
                                <CountUp to={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className="mt-1 text-xs" style={{ color: 'var(--text-3)' }}>{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

// ─── 3. SERVICES ────────────────────────────────────────────────────────────

interface Service {
    icon:        LucideIcon;
    title:       string;
    description: string;
    gradient:    string;
    colSpan?:    string;
}

const SERVICES: Service[] = [
    {
        icon: Code2,
        title: 'Développement Web',
        description: 'Applications web modernes et performantes — Laravel, React, Inertia.js, SSR. Du MVP au produit scalable.',
        gradient: 'from-blue-600 to-cyan-400',
        colSpan: 'md:col-span-2',
    },
    {
        icon: Smartphone,
        title: 'Applications Mobiles',
        description: 'Apps iOS & Android natives et cross-platform pour toucher vos clients partout.',
        gradient: 'from-violet-600 to-blue-500',
    },
    {
        icon: LayoutGrid,
        title: 'Design UI/UX',
        description: 'Interfaces élégantes et expériences utilisateur qui séduisent et convertissent.',
        gradient: 'from-cyan-500 to-blue-600',
    },
    {
        icon: Search,
        title: 'SEO & Performance',
        description: 'Optimisation moteurs de recherche, Core Web Vitals et audits de performance.',
        gradient: 'from-blue-500 to-indigo-600',
    },
    {
        icon: Megaphone,
        title: 'Marketing Digital',
        description: 'Stratégies digitales ciblées pour booster votre visibilité et vos conversions.',
        gradient: 'from-indigo-500 to-blue-500',
    },
    {
        icon: Zap,
        title: 'Automatisation & IA',
        description: "Automatisez vos workflows, intégrez des APIs et exploitez la puissance de l'IA pour gagner en productivité.",
        gradient: 'from-sky-500 to-blue-600',
        colSpan: 'md:col-span-2',
    },
];

function ServicesSection() {
    return (
        <section id="services" className="py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewport} className="mb-14 text-center">
                    <motion.div variants={fadeUp}><SectionBadge icon={Sparkles} label="Nos Services" /></motion.div>
                    <motion.h2 variants={fadeUp} className="section-heading">
                        Des solutions digitales <span className="text-gradient-blue">complètes</span>
                    </motion.h2>
                    <motion.p variants={fadeUp} className="section-subtext mx-auto max-w-xl">
                        De la stratégie à l'exécution, nous couvrons tous vos besoins digitaux avec excellence et précision.
                    </motion.p>
                </motion.div>

                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    className="grid grid-cols-1 gap-4 md:grid-cols-4"
                >
                    {SERVICES.map((service) => (
                        <motion.div
                            key={service.title}
                            variants={fadeUp}
                            className={`glass card-hover group relative overflow-hidden rounded-2xl p-6 ${service.colSpan ?? ''}`}
                        >
                            <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.gradient}`}>
                                <service.icon className="h-6 w-6 text-white" />
                            </div>
                            <h3 className="mb-2 text-lg font-semibold" style={{ color: 'var(--text-1)' }}>{service.title}</h3>
                            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>{service.description}</p>
                            <div className="mt-5 flex items-center gap-1 text-xs font-medium text-blue-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                                <span>En savoir plus</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                            </div>
                            {/* Gradient glow on hover */}
                            <div className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-[0.05]`} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

// ─── 4. PROCESS ─────────────────────────────────────────────────────────────

const STEPS = [
    { number: '01', icon: Globe,      title: 'Consultation',      description: 'Nous analysons vos besoins, objectifs et contraintes pour définir la meilleure stratégie digitale.' },
    { number: '02', icon: LayoutGrid, title: 'Conception',        description: 'Notre équipe design crée des maquettes et prototypes validés avec vous avant tout développement.' },
    { number: '03', icon: Code2,      title: 'Développement',     description: 'Développement agile avec des sprints réguliers et des démos pour intégrer votre feedback.' },
    { number: '04', icon: Zap,        title: 'Livraison & Support', description: 'Déploiement, formation et support continu pour assurer la réussite de votre projet.' },
] satisfies { number: string; icon: LucideIcon; title: string; description: string }[];

function ProcessSection() {
    return (
        <section className="relative overflow-hidden py-24">
            <div
                className="pointer-events-none absolute inset-0"
                style={{ background: 'linear-gradient(180deg, transparent 0%, var(--orb-blue) 50%, transparent 100%)' }}
            />
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewport} className="mb-16 text-center">
                    <motion.div variants={fadeUp}><SectionBadge icon={Sparkles} label="Notre Processus" /></motion.div>
                    <motion.h2 variants={fadeUp} className="section-heading">
                        Comment nous <span className="text-gradient-blue">travaillons</span>
                    </motion.h2>
                    <motion.p variants={fadeUp} className="section-subtext mx-auto max-w-xl">
                        Un processus éprouvé pour livrer des résultats exceptionnels dans les délais convenus.
                    </motion.p>
                </motion.div>

                <div className="relative grid grid-cols-1 gap-8 md:grid-cols-4">
                    {/* Connecting line */}
                    <div
                        className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-8 hidden h-px md:block"
                        style={{ background: 'linear-gradient(90deg, transparent, rgba(37,99,235,0.35), rgba(0,212,255,0.35), rgba(37,99,235,0.35), transparent)' }}
                    />

                    {STEPS.map((step, i) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={viewport}
                            transition={{ duration: 0.55, delay: i * 0.12, ease }}
                            className="flex flex-col items-center text-center"
                        >
                            <div className="relative mb-6">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-blue-500/30 bg-blue-600/15">
                                    <span className="text-xl font-bold text-blue-500">{step.number}</span>
                                </div>
                                <motion.div
                                    className="absolute inset-0 rounded-full border border-blue-400/25"
                                    animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                                    transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.4 }}
                                />
                            </div>
                            <h3 className="mb-2 text-base font-semibold" style={{ color: 'var(--text-1)' }}>{step.title}</h3>
                            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─── 5. PROJECTS ────────────────────────────────────────────────────────────

const PROJECTS = [
    {
        title: 'Plateforme E-commerce',
        category: 'E-commerce',
        tech: ['Laravel', 'React', 'MySQL'],
        gradient: 'from-blue-700 via-blue-500 to-cyan-400',
        description: 'Boutique en ligne complète avec gestion des stocks, paiement intégré et tableau de bord analytique.',
        icon: LayoutGrid,
    },
    {
        title: 'Application SaaS B2B',
        category: 'SaaS',
        tech: ['Next.js', 'Node.js', 'PostgreSQL'],
        gradient: 'from-violet-700 via-indigo-500 to-blue-400',
        description: "Dashboard analytique temps réel pour la gestion d'équipes commerciales et le suivi des KPIs.",
        icon: Code2,
    },
    {
        title: 'Portail Institutionnel',
        category: 'Institutionnel',
        tech: ['Laravel', 'Vue.js', 'Tailwind'],
        gradient: 'from-blue-600 via-indigo-500 to-violet-500',
        description: 'Site institutionnel avec CMS avancé, support multilingue FR/AR/EN et performances optimisées.',
        icon: Globe,
    },
] satisfies { title: string; category: string; tech: string[]; gradient: string; description: string; icon: LucideIcon }[];

function ProjectsSection() {
    return (
        <section id="projects" className="py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
                >
                    <div>
                        <motion.div variants={fadeUp}><SectionBadge icon={Trophy} label="Nos Réalisations" /></motion.div>
                        <motion.h2 variants={fadeUp} className="section-heading">
                            Des projets qui <span className="text-gradient-blue">font la différence</span>
                        </motion.h2>
                    </div>
                    <motion.div variants={fadeUp}>
                        <Link href="/projects" className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-blue-500 transition-colors hover:text-blue-600">
                            Voir tous les projets <ArrowRight className="h-4 w-4" />
                        </Link>
                    </motion.div>
                </motion.div>

                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    className="grid grid-cols-1 gap-6 md:grid-cols-3"
                >
                    {PROJECTS.map((project) => (
                        <motion.div
                            key={project.title}
                            variants={fadeUp}
                            className="glass card-hover group overflow-hidden rounded-2xl"
                        >
                            {/* Visual header */}
                            <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                                <div
                                    className="absolute inset-0"
                                    style={{
                                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
                                        backgroundSize: '24px 24px',
                                    }}
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <project.icon className="h-20 w-20 text-white/10" />
                                </div>
                                <span className="absolute left-3 top-3 rounded-full bg-black/30 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                                    {project.category}
                                </span>
                            </div>
                            {/* Body */}
                            <div className="p-5">
                                <h3 className="mb-1.5 text-base font-semibold" style={{ color: 'var(--text-1)' }}>{project.title}</h3>
                                <p className="mb-4 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>{project.description}</p>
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
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

// ─── 6. PRICING ─────────────────────────────────────────────────────────────

interface Plan {
    name: string; price: string; period: string;
    description: string; features: string[];
    cta: string; featured: boolean;
}

const PLANS: Plan[] = [
    {
        name: 'Starter', price: '180 000', period: 'DZD',
        description: 'Idéal pour les petites entreprises et startups.',
        features: ['Site vitrine 5 pages','Design responsive mobile-first','SEO de base','Hébergement 1 an inclus','Support email'],
        cta: 'Commencer', featured: false,
    },
    {
        name: 'Pro', price: '450 000', period: 'DZD',
        description: 'La solution complète pour accélérer votre croissance.',
        features: ['Application web sur mesure','Design UI/UX premium','SEO & performance avancés','Dashboard administrateur','Intégrations API tierce','Support prioritaire 6 mois'],
        cta: 'Démarrer maintenant', featured: true,
    },
    {
        name: 'Enterprise', price: 'Sur devis', period: '',
        description: 'Pour les entreprises avec des besoins complexes.',
        features: ['Tout ce qui est inclus dans Pro','Applications multi-plateformes','Infrastructure cloud dédiée','SLA garanti 99.9%','Équipe dédiée','Contrat de maintenance annuel'],
        cta: 'Nous contacter', featured: false,
    },
];

function PricingSection() {
    return (
        <section id="pricing" className="relative overflow-hidden py-24">
            <div
                className="pointer-events-none absolute inset-0"
                style={{ background: 'linear-gradient(180deg, transparent 0%, var(--orb-blue) 50%, transparent 100%)' }}
            />
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewport} className="mb-14 text-center">
                    <motion.div variants={fadeUp}><SectionBadge icon={Sparkles} label="Nos Offres" /></motion.div>
                    <motion.h2 variants={fadeUp} className="section-heading">
                        Des tarifs <span className="text-gradient-blue">transparents</span>
                    </motion.h2>
                    <motion.p variants={fadeUp} className="section-subtext mx-auto max-w-xl">
                        Choisissez la formule adaptée à vos besoins. Pas de frais cachés, pas de mauvaises surprises.
                    </motion.p>
                </motion.div>

                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3"
                >
                    {PLANS.map((plan) => (
                        <motion.div
                            key={plan.name}
                            variants={fadeUp}
                            className={`relative flex flex-col rounded-2xl p-7 ${
                                plan.featured
                                    ? 'bg-blue-600 shadow-2xl shadow-blue-600/25 ring-1 ring-blue-400/30'
                                    : 'glass'
                            }`}
                        >
                            {plan.featured && (
                                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1 text-xs font-bold text-blue-700 shadow-md">
                                    ⭐ Plus populaire
                                </div>
                            )}

                            <h3 className={`text-xl font-bold ${plan.featured ? 'text-white' : ''}`} style={!plan.featured ? { color: 'var(--text-1)' } : undefined}>
                                {plan.name}
                            </h3>
                            <p className={`mt-1 text-sm ${plan.featured ? 'text-blue-200' : ''}`} style={!plan.featured ? { color: 'var(--text-2)' } : undefined}>
                                {plan.description}
                            </p>

                            <div className="mt-5 flex items-baseline gap-1.5">
                                <span className={`text-3xl font-extrabold ${plan.featured ? 'text-white' : ''}`} style={!plan.featured ? { color: 'var(--text-1)' } : undefined}>
                                    {plan.price}
                                </span>
                                {plan.period && (
                                    <span className={`text-sm font-medium ${plan.featured ? 'text-blue-200' : ''}`} style={!plan.featured ? { color: 'var(--text-2)' } : undefined}>
                                        {plan.period}
                                    </span>
                                )}
                            </div>

                            <div className={`my-6 h-px ${plan.featured ? 'bg-blue-500/50' : ''}`} style={!plan.featured ? { backgroundColor: 'var(--border)' } : undefined} />

                            <ul className="flex-1 space-y-3">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-2.5">
                                        <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${plan.featured ? 'bg-blue-500' : 'bg-blue-600/20'}`}>
                                            <Check className={`h-2.5 w-2.5 ${plan.featured ? 'text-white' : 'text-blue-500'}`} />
                                        </span>
                                        <span className={`text-sm ${plan.featured ? 'text-blue-100' : ''}`} style={!plan.featured ? { color: 'var(--text-2)' } : undefined}>
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="/configurator"
                                className={`mt-7 block rounded-xl py-3 text-center text-sm font-semibold transition-all active:scale-[0.98] ${
                                    plan.featured
                                        ? 'bg-white text-blue-700 hover:bg-blue-50'
                                        : 'btn-ghost text-center'
                                }`}
                            >
                                {plan.cta}
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

// ─── 7. TESTIMONIALS ────────────────────────────────────────────────────────

interface Testimonial {
    name: string; role: string; initials: string; color: string;
    content: string; rating: number;
}

const TESTIMONIALS: Testimonial[] = [
    {
        name: 'Ahmed Benali', role: 'CEO, TechStartup Algérie', initials: 'AB', color: '#2563EB',
        content: "Tetralis a transformé notre vision en un produit exceptionnel. L'équipe est professionnelle, réactive et vraiment passionnée par ce qu'elle fait. Résultat au-delà de nos attentes.",
        rating: 5,
    },
    {
        name: 'Sarah Meziane', role: 'Directrice Marketing, EcomAlger', initials: 'SM', color: '#0891B2',
        content: 'Notre plateforme e-commerce a dépassé toutes nos attentes. Les délais ont été respectés, la qualité est irréprochable. Je recommande Tetralis sans la moindre hésitation.',
        rating: 5,
    },
    {
        name: 'Karim Djouadi', role: 'CTO, SaaS Solutions', initials: 'KD', color: '#4F46E5',
        content: "Une expertise technique rare en Algérie. Le code est propre, les performances sont excellentes et le support post-livraison est exemplaire. Partenaire de confiance.",
        rating: 5,
    },
];

function TestimonialsSection() {
    return (
        <section className="py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewport} className="mb-14 text-center">
                    <motion.div variants={fadeUp}><SectionBadge icon={Star} label="Témoignages" /></motion.div>
                    <motion.h2 variants={fadeUp} className="section-heading">
                        Ce que disent <span className="text-gradient-blue">nos clients</span>
                    </motion.h2>
                </motion.div>

                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    className="grid grid-cols-1 gap-6 md:grid-cols-3"
                >
                    {TESTIMONIALS.map((t) => (
                        <motion.div key={t.name} variants={fadeUp} className="glass card-hover flex flex-col rounded-2xl p-6">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="mb-4 h-8 w-8 text-blue-500/30">
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                            </svg>

                            <p className="flex-1 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>{t.content}</p>

                            <div className="my-5 flex gap-0.5">
                                {Array.from({ length: t.rating }).map((_, j) => (
                                    <Star key={j} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white" style={{ backgroundColor: t.color }}>
                                    {t.initials}
                                </div>
                                <div>
                                    <div className="text-sm font-semibold" style={{ color: 'var(--text-1)' }}>{t.name}</div>
                                    <div className="text-xs" style={{ color: 'var(--text-3)' }}>{t.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

// ─── 8. CTA ─────────────────────────────────────────────────────────────────

function CTASection() {
    return (
        <section className="relative overflow-hidden py-24">
            <div
                className="absolute inset-0"
                style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, var(--orb-blue) 0%, transparent 65%)' }}
            />
            <div className="bg-grid-dots pointer-events-none absolute inset-0" />

            {/* Side orbs */}
            <motion.div
                className="pointer-events-none absolute -left-40 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full"
                style={{ background: 'radial-gradient(circle, var(--orb-blue) 0%, transparent 65%)' }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="pointer-events-none absolute -right-40 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full"
                style={{ background: 'radial-gradient(circle, var(--orb-cyan) 0%, transparent 65%)' }}
                animate={{ scale: [1.1, 1, 1.1] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
                    <motion.div variants={fadeUp}><SectionBadge icon={Sparkles} label="Démarrons ensemble" /></motion.div>

                    <motion.h2
                        variants={fadeUp}
                        className="text-4xl font-bold sm:text-5xl"
                        style={{ color: 'var(--text-1)' }}
                    >
                        Prêt à démarrer <br />
                        <span className="text-gradient-blue">votre projet ?</span>
                    </motion.h2>

                    <motion.p variants={fadeUp} className="section-subtext mx-auto mt-5 max-w-lg">
                        Obtenez une estimation gratuite en moins de 2 minutes grâce à notre configurateur intelligent.
                    </motion.p>

                    <motion.div
                        variants={fadeUp}
                        className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
                    >
                        <Link href="/configurator" className="btn-primary px-8 py-4 text-base">
                            Démarrer maintenant
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <a href="/#contact" className="btn-ghost px-8 py-4 text-base">
                            Nous contacter
                        </a>
                    </motion.div>

                    {/* Trust signals */}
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

export default function Home() {
    return (
        <GuestLayout>
            <Head title="Tetralis Solutions — Agence Digitale Premium, Algérie" />
            <HeroSection />
            <StatsSection />
            <ServicesSection />
            <ProcessSection />
            <ProjectsSection />
            <PricingSection />
            <TestimonialsSection />
            <CTASection />
        </GuestLayout>
    );
}
