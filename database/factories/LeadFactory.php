<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Lead;
use App\Models\Plan;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Lead>
 */
class LeadFactory extends Factory
{
    private const CLIENT_NAMES = [
        'Karim Bensalem', 'Sofiane Bouaziz', 'Amira Chaabane', 'Yacine Djelloul',
        'Lina Ferrahi', 'Nassim Hadj', 'Rania Idir', 'Amine Kaci', 'Sara Larbi',
        'Mehdi Mansouri', 'Yasmine Nait', 'Walid Ouali', 'Sonia Rahmani',
        'Billal Saadi', 'Fatima Tebboune', 'Hicham Zerrouk',
    ];

    private const COMPANIES = [
        'Tech Innov Algérie', 'Digital MENA Solutions', 'Startup DZ',
        'AlgerWeb Agency', 'Constantine Tech', 'Oran Digital', 'SARL Bejaia Net',
        'E-commerce Maghreb', 'Fintech Algérie', null, null, null,
    ];

    private const DESCRIPTIONS = [
        'Nous avons besoin d\'un site e-commerce pour vendre nos produits artisanaux en ligne. Le site doit être bilingue (français/arabe) et intégrer un paiement en ligne.',
        'Notre entreprise cherche à refaire son site vitrine. Nous voulons quelque chose de moderne avec des animations et une bonne performance mobile.',
        'Développement d\'une application mobile pour notre service de livraison à Alger. Nous avons besoin d\'une app pour les clients et d\'une autre pour les livreurs.',
        'Mise en place d\'une stratégie SEO complète pour notre boutique en ligne. Nous souhaitons améliorer notre visibilité sur Google Algérie.',
        'Création d\'une identité visuelle complète pour notre startup FinTech : logo, charte graphique, templates de communication.',
        'Développement d\'un tableau de bord analytique pour visualiser nos données de vente en temps réel. Stack Laravel + React.',
        'Automatisation de notre processus de facturation et de relance clients. Intégration avec notre CRM existant.',
        'Nous souhaitons créer une marketplace B2B pour connecter fournisseurs et revendeurs dans le secteur agricole algérien.',
    ];

    public function definition(): array
    {
        return [
            'client_name' => $this->faker->randomElement(self::CLIENT_NAMES),
            'email' => $this->faker->unique()->safeEmail(),
            'phone' => $this->faker->boolean(70) ? '+213 '.$this->faker->numerify('5## ### ###') : null,
            'company' => $this->faker->randomElement(self::COMPANIES),
            'website' => $this->faker->boolean(40) ? $this->faker->url() : null,
            'plan_id' => $this->faker->boolean(60) ? Plan::inRandomOrder()->first()?->id : null,
            'project_type' => $this->faker->randomElements(['web', 'mobile', 'design', 'seo', 'branding', 'automation'], $this->faker->numberBetween(1, 3)),
            'project_description' => $this->faker->randomElement(self::DESCRIPTIONS),
            'budget_range' => $this->faker->randomElement(['<50k', '50k-200k', '200k-500k', '500k+']),
            'timeline' => $this->faker->randomElement(['urgent', '1month', '3months', 'flexible']),
            'ai_estimated_price' => $this->faker->boolean(50) ? $this->faker->randomElement([50000, 99000, 150000, 250000, 400000]) : null,
            'ai_estimation_notes' => $this->faker->boolean(50) ? $this->faker->paragraph() : null,
            'source' => $this->faker->randomElement(['configurator', 'configurator', 'chat', 'referral', 'direct']),
            'status' => $this->faker->randomElement(['new', 'new', 'contacted', 'qualified', 'proposal_sent', 'won', 'lost']),
            'assigned_to' => $this->faker->boolean(60) ? User::inRandomOrder()->first()?->id : null,
            'notes' => $this->faker->boolean(40) ? $this->faker->paragraph() : null,
        ];
    }

    public function fresh(): static
    {
        return $this->state(fn (array $attributes): array => [
            'status' => 'new',
            'assigned_to' => null,
        ]);
    }

    public function won(): static
    {
        return $this->state(fn (array $attributes): array => [
            'status' => 'won',
        ]);
    }

    public function fromConfigurator(): static
    {
        return $this->state(fn (array $attributes): array => [
            'source' => 'configurator',
            'ai_estimated_price' => $this->faker->randomElement([50000, 99000, 150000, 250000]),
            'ai_estimation_notes' => 'Estimation générée par l\'IA Tetralis basée sur les exigences du projet.',
        ]);
    }
}
