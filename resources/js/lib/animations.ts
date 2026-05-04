import type { TargetAndTransition, Transition, Variant } from 'framer-motion';

interface AnimationPreset {
    initial?: Variant;
    animate?: TargetAndTransition;
    exit?: Variant;
    transition?: Transition;
    whileHover?: TargetAndTransition;
    whileTap?: TargetAndTransition;
}

export const animations = {
    fadeUp: {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    } satisfies AnimationPreset,

    fadeDown: {
        initial: { opacity: 0, y: -20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    } satisfies AnimationPreset,

    fadeIn: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.3 },
    } satisfies AnimationPreset,

    scaleIn: {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.95 },
        transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
    } satisfies AnimationPreset,

    slideRight: {
        initial: { opacity: 0, x: -20 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    } satisfies AnimationPreset,

    slideLeft: {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    } satisfies AnimationPreset,

    staggerChildren: {
        animate: {
            transition: {
                staggerChildren: 0.08,
            },
        },
    } satisfies AnimationPreset,

    staggerChildrenSlow: {
        animate: {
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    } satisfies AnimationPreset,

    glowPulse: {
        animate: {
            boxShadow: [
                '0 0 20px rgba(0, 212, 255, 0.2)',
                '0 0 40px rgba(0, 212, 255, 0.4)',
                '0 0 20px rgba(0, 212, 255, 0.2)',
            ],
            transition: {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
            },
        },
    } satisfies AnimationPreset,

    goldGlowPulse: {
        animate: {
            boxShadow: [
                '0 0 20px rgba(255, 184, 0, 0.2)',
                '0 0 40px rgba(255, 184, 0, 0.35)',
                '0 0 20px rgba(255, 184, 0, 0.2)',
            ],
            transition: {
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
            },
        },
    } satisfies AnimationPreset,

    hoverLift: {
        whileHover: { y: -4, transition: { duration: 0.2 } },
        whileTap: { scale: 0.98 },
    } satisfies AnimationPreset,

    hoverScale: {
        whileHover: { scale: 1.02, transition: { duration: 0.2 } },
        whileTap: { scale: 0.98 },
    } satisfies AnimationPreset,

    // Container that staggers children
    container: {
        initial: {},
        animate: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
    } satisfies AnimationPreset,

    // Individual item inside a stagger container
    item: {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
    } satisfies AnimationPreset,
} as const;

/** Viewport trigger options for useInView */
export const viewportOptions = {
    once: true,
    amount: 0.15,
} as const;
