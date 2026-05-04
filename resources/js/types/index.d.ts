import type { PageProps as InertiaPageProps } from '@inertiajs/core';

// =============================================================================
// Shared / Utility types
// =============================================================================

/** ISO 8601 datetime string */
type ISODateString = string;

/** Hex color string e.g. "#00D4FF" */
type HexColor = string;

export type Locale = 'en' | 'fr' | 'ar';

export type PaginatedData<T> = {
    data: T[];
    current_page: number;
    first_page_url: string;
    from: number | null;
    last_page: number;
    last_page_url: string;
    links: Array<{ url: string | null; label: string; active: boolean }>;
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number | null;
    total: number;
};

// =============================================================================
// User
// =============================================================================

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: ISODateString | null;
    avatar: string | null;
    avatar_url: string; // computed accessor
    phone: string | null;
    locale: Locale;
    two_factor_confirmed_at: ISODateString | null;
    last_active_at: ISODateString | null;
    created_at: ISODateString;
    updated_at: ISODateString;
    deleted_at: ISODateString | null;
    /** Spatie roles as flat string array */
    roles: string[];
}

// =============================================================================
// Project
// =============================================================================

export type ProjectCategory = 'web' | 'mobile' | 'design' | 'seo' | 'branding' | 'automation';
export type ProjectStatus = 'draft' | 'published' | 'archived';

export interface ProjectResult {
    metric: string;
    value: string;
    icon: string;
}

export interface Project {
    id: number;
    title: string;
    slug: string;
    subtitle: string | null;
    description: string;
    category: ProjectCategory;
    tech_stack: string[];
    results: ProjectResult[];
    client_name: string | null;
    client_logo_url: string | null;
    status: ProjectStatus;
    is_featured: boolean;
    sort_order: number;
    published_at: ISODateString | null;
    created_at: ISODateString;
    updated_at: ISODateString;
    deleted_at: ISODateString | null;
    /** Spatie Media computed URLs */
    featured_image_url: string;
    featured_image_thumb: string;
}

// =============================================================================
// Plan
// =============================================================================

export type BillingCycle = 'once' | 'monthly' | 'quarterly' | 'yearly';

export interface PlanFeature {
    label: string;
    value: string;
    included: boolean;
}

export interface PlanLimits {
    revisions: number;
    support_days: number;
    team_size: number;
}

export interface Plan {
    id: number;
    name: string;
    slug: string;
    tagline: string;
    price_dzd: string; // decimal as string from Laravel
    price_eur: string;
    billing_cycle: BillingCycle;
    features: PlanFeature[];
    limits: PlanLimits;
    highlight_color: HexColor;
    is_active: boolean;
    is_popular: boolean;
    sort_order: number;
    created_at: ISODateString;
    updated_at: ISODateString;
}

// =============================================================================
// Lead
// =============================================================================

export type BudgetRange = '<50k' | '50k-200k' | '200k-500k' | '500k+';
export type ProjectTimeline = 'urgent' | '1month' | '3months' | 'flexible';
export type LeadSource = 'configurator' | 'chat' | 'referral' | 'direct';
export type LeadStatus =
    | 'new'
    | 'contacted'
    | 'qualified'
    | 'proposal_sent'
    | 'won'
    | 'lost';

export interface Lead {
    id: number;
    client_name: string;
    email: string;
    phone: string | null;
    company: string | null;
    website: string | null;
    plan_id: number | null;
    plan: Plan | null;
    project_type: ProjectCategory[];
    project_description: string;
    budget_range: BudgetRange;
    timeline: ProjectTimeline;
    ai_estimated_price: string | null;
    ai_estimation_notes: string | null;
    source: LeadSource;
    status: LeadStatus;
    assigned_to: number | null;
    assigned_user: User | null;
    notes: string | null;
    status_color: HexColor; // computed accessor
    created_at: ISODateString;
    updated_at: ISODateString;
    deleted_at: ISODateString | null;
}

// =============================================================================
// Article
// =============================================================================

export type ArticleCategory = 'tech' | 'design' | 'business' | 'tutorial' | 'news';

export interface Article {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    content: string; // Tiptap JSON string
    category: ArticleCategory;
    author_id: number;
    author: User;
    reading_time_minutes: number;
    is_featured: boolean;
    published_at: ISODateString | null;
    created_at: ISODateString;
    updated_at: ISODateString;
    deleted_at: ISODateString | null;
    cover_image_url: string;
    cover_image_thumb: string;
}

// =============================================================================
// Event
// =============================================================================

export type EventType = 'webinar' | 'workshop' | 'conference' | 'meetup' | 'launch';
export type EventStatus = 'upcoming' | 'live' | 'completed' | 'cancelled';

export interface Event {
    id: number;
    title: string;
    slug: string;
    description: string;
    event_type: EventType;
    event_date: ISODateString;
    end_date: ISODateString | null;
    location: string | null;
    meeting_link: string | null;
    max_attendees: number | null;
    is_free: boolean;
    price_dzd: string | null;
    status: EventStatus;
    registration_deadline: ISODateString | null;
    created_at: ISODateString;
    updated_at: ISODateString;
    /** Computed */
    attendee_count: number;
    spots_remaining: number | null;
    is_registration_open: boolean;
}

// =============================================================================
// EventRegistration
// =============================================================================

export type RegistrationStatus = 'registered' | 'attended' | 'cancelled';

export interface EventRegistration {
    id: number;
    event_id: number;
    event: Event;
    user_id: number | null;
    user: User | null;
    name: string;
    email: string;
    phone: string | null;
    status: RegistrationStatus;
    created_at: ISODateString;
    updated_at: ISODateString;
}

// =============================================================================
// Setting
// =============================================================================

export interface Setting {
    id: number;
    group: string;
    key: string;
    value: unknown;
    created_at: ISODateString;
    updated_at: ISODateString;
}

// =============================================================================
// AI Conversation
// =============================================================================

export type ConversationContextType = 'general' | 'lead_qualification' | 'support';

export interface ConversationMessage {
    role: 'user' | 'assistant';
    content: string;
    timestamp: ISODateString;
}

export interface AIConversation {
    id: number;
    session_id: string;
    user_id: number | null;
    user: User | null;
    messages: ConversationMessage[];
    context_type: ConversationContextType;
    lead_id: number | null;
    lead: Lead | null;
    created_at: ISODateString;
    updated_at: ISODateString;
}

// =============================================================================
// Notification (Zustand store — not from DB)
// =============================================================================

export interface Notification {
    id: string;
    message: string;
    time: string;
    read: boolean;
    type?: 'lead' | 'system' | 'ai';
    link?: string;
}

// =============================================================================
// AI Quoting
// =============================================================================

export interface QuoteEstimationResult {
    min_price: number;
    max_price: number;
    recommended_plan_id: number | null;
    reasoning: string;
    timeline_weeks: number;
}

export interface ConfiguratorFormData {
    project_types: ProjectCategory[];
    page_count: number;
    features: string[];
    integrations: string[];
    timeline: ProjectTimeline;
    budget_range: BudgetRange;
    currency: 'DZD' | 'EUR';
    description: string;
    client_name: string;
    email: string;
    phone: string;
    company: string;
}

// =============================================================================
// Inertia shared props (from HandleInertiaRequests)
// =============================================================================

export interface SharedProps {
    auth: {
        user: User;
    };
    currentLocale: Locale;
    isRTL: boolean;
    flash: {
        success?: string;
        error?: string;
        warning?: string;
        info?: string;
    };
    unreadLeads?: number;
    ziggy: {
        url: string;
        port: number | null;
        defaults: Record<string, string | number>;
        routes: Record<string, { uri: string; methods: string[] }>;
        location: string;
    };
}

// =============================================================================
// Inertia page props augmentation
// =============================================================================

export type PageProps<T extends Record<string, unknown> = Record<string, unknown>> =
    T & SharedProps;

declare module '@inertiajs/core' {
    interface PageProps extends SharedProps {}
}

// =============================================================================
// Ziggy route() global
// =============================================================================

declare function route(name: string, params?: Record<string, string | number>, absolute?: boolean): string;
declare function route(): { current: (name: string) => boolean };
