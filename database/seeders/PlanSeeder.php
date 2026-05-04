<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Plan;
use Illuminate\Database\Seeder;

class PlanSeeder extends Seeder
{
    public function run(): void
    {
        $plans = [
            [
                'name' => 'Starter',
                'slug' => 'starter',
                'tagline' => 'Parfait pour lancer votre présence en ligne',
                'price_dzd' => 49000.00,
                'price_eur' => 320.00,
                'billing_cycle' => 'once',
                'features' => [
                    ['label' => 'Pages', 'value' => '5 pages', 'included' => true],
                    ['label' => 'Design responsive', 'value' => 'Mobile & Desktop', 'included' => true],
                    ['label' => 'Formulaire de contact', 'value' => 'Inclus', 'included' => true],
                    ['label' => 'Révisions', 'value' => '2 révisions', 'included' => true],
                    ['label' => 'Hébergement', 'value' => '1 an inclus', 'included' => true],
                    ['label' => 'Support', 'value' => 'Email 30 jours', 'included' => true],
                    ['label' => 'SEO de base', 'value' => 'Inclus', 'included' => true],
                    ['label' => 'Blog', 'value' => 'Non inclus', 'included' => false],
                    ['label' => 'E-commerce', 'value' => 'Non inclus', 'included' => false],
                    ['label' => 'Tableau de bord admin', 'value' => 'Non inclus', 'included' => false],
                ],
                'limits' => ['revisions' => 2, 'support_days' => 30, 'team_size' => 1],
                'highlight_color' => '#94A3B8',
                'is_active' => true,
                'is_popular' => false,
                'sort_order' => 1,
            ],
            [
                'name' => 'Growth',
                'slug' => 'growth',
                'tagline' => 'Idéal pour les entreprises qui veulent scaler',
                'price_dzd' => 99000.00,
                'price_eur' => 650.00,
                'billing_cycle' => 'once',
                'features' => [
                    ['label' => 'Pages', 'value' => '10 pages', 'included' => true],
                    ['label' => 'Design responsive', 'value' => 'Mobile & Desktop', 'included' => true],
                    ['label' => 'Formulaire de contact', 'value' => 'Avancé + CRM', 'included' => true],
                    ['label' => 'Révisions', 'value' => '5 révisions', 'included' => true],
                    ['label' => 'Hébergement', 'value' => '1 an inclus', 'included' => true],
                    ['label' => 'Support', 'value' => 'Email + Téléphone 60 jours', 'included' => true],
                    ['label' => 'SEO avancé', 'value' => 'Inclus', 'included' => true],
                    ['label' => 'Blog', 'value' => 'Jusqu\'à 20 articles', 'included' => true],
                    ['label' => 'Tableau de bord admin', 'value' => 'Inclus', 'included' => true],
                    ['label' => 'E-commerce', 'value' => 'Non inclus', 'included' => false],
                ],
                'limits' => ['revisions' => 5, 'support_days' => 60, 'team_size' => 3],
                'highlight_color' => '#00D4FF',
                'is_active' => true,
                'is_popular' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Pro',
                'slug' => 'pro',
                'tagline' => 'La solution complète pour les PME ambitieuses',
                'price_dzd' => 199000.00,
                'price_eur' => 1300.00,
                'billing_cycle' => 'once',
                'features' => [
                    ['label' => 'Pages', 'value' => '20 pages', 'included' => true],
                    ['label' => 'Design responsive', 'value' => 'Mobile, Tablet & Desktop', 'included' => true],
                    ['label' => 'Formulaire avancé', 'value' => 'Multi-step + IA', 'included' => true],
                    ['label' => 'Révisions', 'value' => 'Illimitées pendant 90j', 'included' => true],
                    ['label' => 'Hébergement', 'value' => '2 ans inclus', 'included' => true],
                    ['label' => 'Support', 'value' => 'Prioritaire 90 jours', 'included' => true],
                    ['label' => 'SEO complet', 'value' => 'Audit + Stratégie', 'included' => true],
                    ['label' => 'Blog', 'value' => 'Illimité', 'included' => true],
                    ['label' => 'E-commerce', 'value' => 'Jusqu\'à 500 produits', 'included' => true],
                    ['label' => 'Tableau de bord admin', 'value' => 'Personnalisé', 'included' => true],
                ],
                'limits' => ['revisions' => 999, 'support_days' => 90, 'team_size' => 5],
                'highlight_color' => '#FFB800',
                'is_active' => true,
                'is_popular' => false,
                'sort_order' => 3,
            ],
            [
                'name' => 'Enterprise',
                'slug' => 'enterprise',
                'tagline' => 'Plateforme sur mesure pour grandes organisations',
                'price_dzd' => 499000.00,
                'price_eur' => 3200.00,
                'billing_cycle' => 'once',
                'features' => [
                    ['label' => 'Pages', 'value' => 'Illimitées', 'included' => true],
                    ['label' => 'Architecture', 'value' => 'SaaS / Multi-tenant', 'included' => true],
                    ['label' => 'IA Intégrée', 'value' => 'Claude API + RAG', 'included' => true],
                    ['label' => 'Révisions', 'value' => 'Illimitées', 'included' => true],
                    ['label' => 'Infrastructure', 'value' => 'Cloud + CDN dédié', 'included' => true],
                    ['label' => 'Support', 'value' => 'SLA 24h — 365 jours', 'included' => true],
                    ['label' => 'SEO & Analytics', 'value' => 'Dashboard en temps réel', 'included' => true],
                    ['label' => 'Intégrations', 'value' => 'ERP, CRM, Paiement', 'included' => true],
                    ['label' => 'E-commerce', 'value' => 'Illimité + Multi-devise', 'included' => true],
                    ['label' => 'Formation équipe', 'value' => '2 jours inclus', 'included' => true],
                ],
                'limits' => ['revisions' => 999, 'support_days' => 365, 'team_size' => 20],
                'highlight_color' => '#8B5CF6',
                'is_active' => true,
                'is_popular' => false,
                'sort_order' => 4,
            ],
        ];

        foreach ($plans as $plan) {
            Plan::create($plan);
        }
    }
}
