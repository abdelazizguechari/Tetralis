<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Lead;
use App\Models\Plan;
use App\Models\User;
use Illuminate\Database\Seeder;

class LeadSeeder extends Seeder
{
    public function run(): void
    {
        $growthPlan = Plan::where('slug', 'growth')->first();
        $proPlan = Plan::where('slug', 'pro')->first();
        $admin = User::where('email', 'admin@tetralis.dz')->first();
        $sofiane = User::where('email', 'sofiane@tetralis.dz')->first();

        // High-quality curated leads
        $leads = [
            [
                'client_name' => 'Mohamed Amari',
                'email' => 'mamari@techinnov.dz',
                'phone' => '+213 555 123 456',
                'company' => 'Tech Innov Algérie',
                'website' => 'https://techinnov.dz',
                'plan_id' => $proPlan?->id,
                'project_type' => ['web', 'mobile'],
                'project_description' => 'Nous sommes une fintech en phase de lancement. Nous avons besoin d\'une plateforme web et mobile complète pour notre service de paiement mobile. Le projet inclut une interface client, un tableau de bord marchand, et une API REST robuste.',
                'budget_range' => '200k-500k',
                'timeline' => '3months',
                'ai_estimated_price' => 280000.00,
                'ai_estimation_notes' => 'Estimation basée sur : plateforme web (Laravel + React) + API mobile (React Native) + intégration paiement + infrastructure cloud. Recommandation : Plan Pro avec extension Enterprise pour l\'API.',
                'source' => 'configurator',
                'status' => 'proposal_sent',
                'assigned_to' => $admin?->id,
                'notes' => 'Client très qualifié. A déjà une équipe dev interne pour la maintenance. Budget confirmé.',
            ],
            [
                'client_name' => 'Samia Benali',
                'email' => 'sbenali@oranecommerce.dz',
                'phone' => '+213 551 987 654',
                'company' => 'Oran E-commerce',
                'website' => null,
                'plan_id' => $growthPlan?->id,
                'project_type' => ['web', 'seo'],
                'project_description' => 'Boutique en ligne pour la vente de vêtements traditionnels algériens. Nous ciblons la diaspora algérienne en Europe. Le site doit être en français et arabe avec livraison internationale.',
                'budget_range' => '50k-200k',
                'timeline' => '1month',
                'ai_estimated_price' => 95000.00,
                'ai_estimation_notes' => 'Boutique e-commerce bilingue + SEO de base. Plan Growth recommandé avec option SEO.',
                'source' => 'chat',
                'status' => 'qualified',
                'assigned_to' => $sofiane?->id,
                'notes' => 'Démo effectuée. Cliente intéressée par le plan Growth. Décision attendue cette semaine.',
            ],
            [
                'client_name' => 'Rachid Tebboune',
                'email' => 'rtebboune@constantinegroup.dz',
                'phone' => '+213 550 456 123',
                'company' => 'Constantine Group Industrie',
                'website' => 'https://constantine-group.dz',
                'plan_id' => null,
                'project_type' => ['web', 'automation'],
                'project_description' => 'Refonte du portail interne RH et automatisation des processus de recrutement. 500 employés utilisateurs. Intégration avec notre ERP Sage existant.',
                'budget_range' => '500k+',
                'timeline' => '3months',
                'ai_estimated_price' => 450000.00,
                'ai_estimation_notes' => 'Projet Enterprise : portail RH sur mesure + intégration ERP + automatisation recrutement. Recommandation : Plan Enterprise avec SLA 24h.',
                'source' => 'referral',
                'status' => 'contacted',
                'assigned_to' => $admin?->id,
                'notes' => 'Référé par Géant Algérie. Appel de découverte planifié jeudi.',
            ],
        ];

        foreach ($leads as $lead) {
            Lead::create($lead);
        }

        // Generate random leads
        Lead::factory(15)->fresh()->create();
        Lead::factory(8)->create(['status' => 'contacted']);
        Lead::factory(5)->won()->create();
        Lead::factory(4)->create(['status' => 'lost']);
        Lead::factory(6)->fromConfigurator()->create();
    }
}
