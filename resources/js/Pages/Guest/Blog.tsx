import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
    ArrowRight,
    BookOpen,
    Check,
    Clock,
    Code2,
    Globe,
    LayoutGrid,
    Megaphone,
    Search,
    Smartphone,
    Sparkles,
    TrendingUp,
    Users,
    Zap,
} from 'lucide-react';
import { useState } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';

// ─── Animation config ────────────────────────────────────────────────────────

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

// ─── Helpers ─────────────────────────────────────────────────────────────────

function SectionBadge({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
    return (
        <div className="badge-pill mb-5 inline-flex">
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
        </div>
    );
}

// ─── Data ────────────────────────────────────────────────────────────────────

type BlogCategory = 'Tous' | 'Développement' | 'Design' | 'SEO' | 'IA' | 'Mobile' | 'Business';

interface Article {
    slug:           string;
    title:          string;
    excerpt:        string;
    category:       Exclude<BlogCategory, 'Tous'>;
    author:         string;
    authorInitials: string;
    authorColor:    string;
    readTime:       string;
    date:           string;
    gradient:       string;
    icon:           LucideIcon;
    featured?:      boolean;
}

const BLOG_CATEGORIES: BlogCategory[] = ['Tous', 'Développement', 'Design', 'SEO', 'IA', 'Mobile', 'Business'];

const ARTICLES: Article[] = [
    {
        slug: 'tendances-dev-web-2025',
        title: 'Les tendances du développement web en 2025',
        excerpt: "RSC, Edge computing, AI-first apps… Décryptage des technologies qui vont redéfinir le développement web cette année et pourquoi vous devriez les adopter maintenant.",
        category: 'Développement',
        author: 'Mehdi Kacem',
        authorInitials: 'MK',
        authorColor: '#2563EB',
        readTime: '8 min',
        date: '15 Jan 2025',
        gradient: 'from-blue-700 via-blue-500 to-cyan-400',
        icon: Code2,
        featured: true,
    },
    {
        slug: 'ux-memorable',
        title: 'Comment créer une expérience UX mémorable',
        excerpt: "Les principes fondamentaux du design centré utilisateur et comment les appliquer pour créer des interfaces qui séduisent et convertissent durablement.",
        category: 'Design',
        author: 'Amina Benali',
        authorInitials: 'AB',
        authorColor: '#7C3AED',
        readTime: '6 min',
        date: '22 Jan 2025',
        gradient: 'from-violet-700 via-purple-500 to-pink-400',
        icon: LayoutGrid,
    },
    {
        slug: 'seo-technique-2025',
        title: 'SEO Technique : guide complet pour 2025',
        excerpt: "Core Web Vitals, structured data, indexation JavaScript… Maîtrisez le SEO technique pour dominer les SERPs et générer du trafic organique qualifié.",
        category: 'SEO',
        author: 'Yacine Merad',
        authorInitials: 'YM',
        authorColor: '#0891B2',
        readTime: '12 min',
        date: '5 Fév 2025',
        gradient: 'from-cyan-700 via-teal-500 to-blue-400',
        icon: Search,
    },
    {
        slug: 'ia-dans-projets-web',
        title: "Intégrer l'IA dans vos projets web",
        excerpt: "GPT-4, Claude, Gemini… Comment tirer parti des LLMs pour enrichir vos applications, automatiser des tâches complexes et offrir des expériences personnalisées.",
        category: 'IA',
        author: 'Mehdi Kacem',
        authorInitials: 'MK',
        authorColor: '#2563EB',
        readTime: '10 min',
        date: '18 Fév 2025',
        gradient: 'from-indigo-700 via-blue-600 to-cyan-400',
        icon: Zap,
    },
    {
        slug: 'react-native-vs-flutter',
        title: 'React Native vs Flutter en 2025',
        excerpt: "Comparatif complet : performances, écosystème, courbe d'apprentissage et cas d'usage. Quel framework mobile choisir pour votre prochain projet ?",
        category: 'Mobile',
        author: 'Sofiane Tabet',
        authorInitials: 'ST',
        authorColor: '#059669',
        readTime: '7 min',
        date: '3 Mar 2025',
        gradient: 'from-emerald-700 via-teal-600 to-cyan-400',
        icon: Smartphone,
    },
    {
        slug: 'choisir-agence-digitale',
        title: 'Comment choisir son agence digitale en Algérie',
        excerpt: "Les critères clés pour sélectionner le bon partenaire digital : portfolio, références, méthodologie, transparence tarifaire et qualité du support.",
        category: 'Business',
        author: 'Amina Benali',
        authorInitials: 'AB',
        authorColor: '#7C3AED',
        readTime: '5 min',
        date: '12 Mar 2025',
        gradient: 'from-blue-600 via-indigo-500 to-purple-500',
        icon: Globe,
    },
    {
        slug: 'tailwind-performance',
        title: 'Optimiser les performances avec Tailwind CSS',
        excerpt: "PurgeCSS, JIT mode, composants atomiques… Stratégies avancées pour produire du CSS ultra-léger et des interfaces à la vitesse de l'éclair avec Tailwind.",
        category: 'Développement',
        author: 'Yacine Merad',
        authorInitials: 'YM',
        authorColor: '#0891B2',
        readTime: '9 min',
        date: '1 Avr 2025',
        gradient: 'from-sky-700 via-blue-600 to-indigo-500',
        icon: Code2,
    },
    {
        slug: 'marketing-digital-pme',
        title: 'Marketing digital pour les PMEs algériennes',
        excerpt: "Stratégies concrètes et budget-friendly pour booster votre visibilité en ligne, générer des leads qualifiés et fidéliser vos clients durablement.",
        category: 'Business',
        author: 'Mehdi Kacem',
        authorInitials: 'MK',
        authorColor: '#2563EB',
        readTime: '6 min',
        date: '20 Avr 2025',
        gradient: 'from-orange-600 via-amber-500 to-yellow-400',
        icon: Megaphone,
    },
];

// ─── 1. HERO ─────────────────────────────────────────────────────────────────

function HeroSection() {
    return (
        <section className="relative flex min-h-[58vh] items-center overflow-hidden">
            <div className="absolute inset-0" style={{ backgroundColor: 'var(--bg-page)' }}>
                <div className="bg-grid-lines absolute inset-0" />
                <motion.div
                    className="absolute -right-64 -top-64 h-[700px] w-[700px] rounded-full"
                    style={{ background: 'radial-gradient(circle, var(--orb-indigo) 0%, transparent 65%)' }}
                    animate={{ scale: [1, 1.09, 1], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute -bottom-48 -left-48 h-[600px] w-[600px] rounded-full"
                    style={{ background: 'radial-gradient(circle, var(--orb-blue) 0%, transparent 65%)' }}
                    animate={{ scale: [1.06, 1, 1.06], opacity: [0.5, 0.85, 0.5] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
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
                        <SectionBadge icon={BookOpen} label="Blog & Ressources" />
                    </motion.div>

                    <motion.h1
                        variants={fadeUp}
                        className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
                        style={{ color: 'var(--text-1)' }}
                    >
                        Expertise &{' '}
                        <span className="text-shimmer">insights digitaux</span>
                    </motion.h1>

                    <motion.p
                        variants={fadeUp}
                        className="mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
                        style={{ color: 'var(--text-2)' }}
                    >
                        Développement, design, SEO et IA — nos experts partagent leurs
                        connaissances pour vous aider à construire des produits digitaux de qualité.
                    </motion.p>

                    {/* Topic pills */}
                    <motion.div
                        variants={fadeUp}
                        className="mt-8 flex flex-wrap items-center justify-center gap-2"
                    >
                        {['React', 'Laravel', 'UI/UX', 'SEO', 'IA', 'Mobile', 'Performance'].map((topic) => (
                            <span
                                key={topic}
                                className="rounded-full px-3 py-1 text-xs font-medium"
                                style={{
                                    border: '1px solid var(--border)',
                                    backgroundColor: 'var(--bg-overlay)',
                                    color: 'var(--text-2)',
                                }}
                            >
                                {topic}
                            </span>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

// ─── 2. FEATURED ARTICLE ─────────────────────────────────────────────────────

function FeaturedArticle({ article }: { article: Article }) {
    return (
        <div className="mb-12">
            <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                className="mb-6 flex items-center gap-3"
            >
                <motion.div variants={fadeUp}>
                    <SectionBadge icon={TrendingUp} label="Article à la une" />
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.65, ease }}
                className="glass card-hover group overflow-hidden rounded-2xl"
            >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Gradient visual */}
                    <div className={`relative h-64 overflow-hidden bg-gradient-to-br lg:h-auto ${article.gradient}`}>
                        <div
                            className="absolute inset-0"
                            style={{
                                backgroundImage:
                                    'linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)',
                                backgroundSize: '32px 32px',
                            }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <article.icon className="h-36 w-36 text-white/10" />
                        </div>
                        <span className="absolute left-4 top-4 rounded-full bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                            {article.category}
                        </span>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-center p-8">
                        <div className="mb-3 flex items-center gap-4 text-xs" style={{ color: 'var(--text-3)' }}>
                            <span className="flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5" />
                                {article.readTime} de lecture
                            </span>
                            <span>{article.date}</span>
                        </div>
                        <h2 className="mb-3 text-2xl font-bold leading-snug lg:text-3xl" style={{ color: 'var(--text-1)' }}>
                            {article.title}
                        </h2>
                        <p className="mb-6 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
                            {article.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                                <div
                                    className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
                                    style={{ backgroundColor: article.authorColor }}
                                >
                                    {article.authorInitials}
                                </div>
                                <span className="text-sm font-medium" style={{ color: 'var(--text-1)' }}>
                                    {article.author}
                                </span>
                            </div>
                            <a
                                href={`/blog/${article.slug}`}
                                className="flex items-center gap-1.5 text-sm font-medium text-blue-500 transition-colors hover:text-blue-600"
                            >
                                Lire l'article
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </a>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

// ─── 3. ARTICLES GRID ────────────────────────────────────────────────────────

function ArticleCard({ article }: { article: Article }) {
    return (
        <motion.div variants={fadeUp} className="glass card-hover group flex flex-col overflow-hidden rounded-2xl">
            {/* Gradient header */}
            <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${article.gradient}`}>
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)',
                        backgroundSize: '24px 24px',
                    }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <article.icon className="h-20 w-20 text-white/10" />
                </div>
                <span className="absolute left-3 top-3 rounded-full bg-black/30 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {article.category}
                </span>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col p-5">
                <div className="mb-2.5 flex items-center gap-3 text-xs" style={{ color: 'var(--text-3)' }}>
                    <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.readTime}
                    </span>
                    <span>{article.date}</span>
                </div>
                <h3 className="mb-2 text-sm font-semibold leading-snug" style={{ color: 'var(--text-1)' }}>
                    {article.title}
                </h3>
                <p className="mb-4 flex-1 text-xs leading-relaxed" style={{ color: 'var(--text-2)' }}>
                    {article.excerpt.substring(0, 110)}…
                </p>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white"
                            style={{ backgroundColor: article.authorColor }}
                        >
                            {article.authorInitials}
                        </div>
                        <span className="text-xs" style={{ color: 'var(--text-2)' }}>{article.author}</span>
                    </div>
                    <a
                        href={`/blog/${article.slug}`}
                        className="flex items-center gap-1 text-xs font-medium text-blue-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    >
                        Lire <ArrowRight className="h-3 w-3" />
                    </a>
                </div>
            </div>
        </motion.div>
    );
}

function ArticlesSection() {
    const [active, setActive] = useState<BlogCategory>('Tous');

    const featured = ARTICLES.find((a) => a.featured);
    const gridArticles =
        active === 'Tous'
            ? ARTICLES.filter((a) => !a.featured)
            : ARTICLES.filter((a) => a.category === active);

    return (
        <section className="pb-24 pt-4">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Featured — only when "Tous" selected */}
                {active === 'Tous' && featured && <FeaturedArticle article={featured} />}

                {/* Filter tabs */}
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    className="mb-8 flex flex-wrap gap-2"
                >
                    {BLOG_CATEGORIES.map((cat) => (
                        <motion.button
                            key={cat}
                            variants={fadeUp}
                            onClick={() => setActive(cat)}
                            className="rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-95"
                            style={
                                active === cat
                                    ? { backgroundColor: '#2563eb', color: '#fff' }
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

                {/* Articles grid */}
                <motion.div
                    key={active}
                    variants={stagger}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {gridArticles.map((article) => (
                        <ArticleCard key={article.slug} article={article} />
                    ))}
                </motion.div>

                {gridArticles.length === 0 && (
                    <div className="py-20 text-center" style={{ color: 'var(--text-3)' }}>
                        <BookOpen className="mx-auto mb-4 h-10 w-10 opacity-30" />
                        <p className="text-sm">Aucun article dans cette catégorie pour le moment.</p>
                    </div>
                )}
            </div>
        </section>
    );
}

// ─── 4. NEWSLETTER ───────────────────────────────────────────────────────────

function NewsletterSection() {
    return (
        <section className="relative overflow-hidden py-24">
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
                    className="glass overflow-hidden rounded-2xl"
                >
                    <div className="grid grid-cols-1 gap-8 p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
                        {/* Left */}
                        <div>
                            <motion.div variants={fadeUp}>
                                <SectionBadge icon={Sparkles} label="Newsletter" />
                            </motion.div>
                            <motion.h2 variants={fadeUp} className="section-heading">
                                Restez à la pointe{' '}
                                <span className="text-gradient-blue">du digital</span>
                            </motion.h2>
                            <motion.p variants={fadeUp} className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
                                Chaque mois, nos experts partagent les meilleures pratiques,
                                tendances et ressources du monde digital algérien et international.
                            </motion.p>
                            <motion.div variants={fadeUp} className="mt-6 space-y-2.5">
                                {[
                                    'Tutoriels et guides pratiques',
                                    'Veille technologique hebdomadaire',
                                    'Études de cas exclusives',
                                    'Offres réservées aux abonnés',
                                ].map((item) => (
                                    <div key={item} className="flex items-center gap-2.5 text-sm" style={{ color: 'var(--text-2)' }}>
                                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600/20">
                                            <Check className="h-3 w-3 text-blue-500" />
                                        </span>
                                        {item}
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Right — form */}
                        <motion.div variants={fadeUp} className="flex flex-col justify-center">
                            <div
                                className="rounded-2xl p-6"
                                style={{
                                    border: '1px solid var(--border)',
                                    backgroundColor: 'var(--bg-overlay)',
                                }}
                            >
                                <p className="mb-5 text-sm font-medium" style={{ color: 'var(--text-1)' }}>
                                    Rejoignez 1 200+ professionnels algériens
                                </p>
                                <div className="space-y-3">
                                    <input
                                        type="text"
                                        placeholder="Votre prénom"
                                        className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all"
                                        style={{
                                            border: '1px solid var(--border)',
                                            backgroundColor: 'var(--bg-surface)',
                                            color: 'var(--text-1)',
                                        }}
                                    />
                                    <input
                                        type="email"
                                        placeholder="votre@email.com"
                                        className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all"
                                        style={{
                                            border: '1px solid var(--border)',
                                            backgroundColor: 'var(--bg-surface)',
                                            color: 'var(--text-1)',
                                        }}
                                    />
                                    <button className="btn-primary w-full justify-center py-3 text-sm">
                                        S'abonner gratuitement
                                        <ArrowRight className="h-4 w-4" />
                                    </button>
                                </div>
                                <p className="mt-4 text-center text-xs" style={{ color: 'var(--text-3)' }}>
                                    Pas de spam. Désinscription en un clic.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function Blog() {
    return (
        <GuestLayout>
            <Head title="Blog & Ressources — Tetralis" />
            <HeroSection />
            <ArticlesSection />
            <NewsletterSection />
        </GuestLayout>
    );
}
