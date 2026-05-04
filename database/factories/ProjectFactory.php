<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Project;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Project>
 */
class ProjectFactory extends Factory
{
    private const ALGERIAN_COMPANIES = [
        'Algérie Télécom', 'Sonatrach Digital', 'Ooredoo Algérie', 'Djezzy Tech',
        'CNEP Banque', 'BNA Digital', 'Air Algérie Connect', 'Cevital Innovation',
        'Yassir Technology', 'Temtem One', 'Géant Algérie', 'Condor Electronics',
        'OriflAme Algérie', 'Mobilis Digital', 'Naftal Services', 'Cosider Group',
    ];

    private const TECH_STACKS = [
        'web' => ['Laravel', 'React', 'MySQL', 'Redis', 'Tailwind CSS', 'Vite'],
        'mobile' => ['React Native', 'Expo', 'TypeScript', 'Node.js', 'MongoDB'],
        'design' => ['Figma', 'Adobe XD', 'Illustrator', 'After Effects'],
        'seo' => ['WordPress', 'Yoast SEO', 'Google Analytics', 'Search Console', 'Ahrefs'],
        'branding' => ['Figma', 'Illustrator', 'Photoshop', 'After Effects'],
        'automation' => ['Python', 'Laravel', 'n8n', 'Zapier', 'MySQL', 'Redis'],
    ];

    public function definition(): array
    {
        $category = $this->faker->randomElement(['web', 'mobile', 'design', 'seo', 'branding', 'automation']);
        $title = $this->generateTitle($category);

        return [
            'title' => $title,
            'slug' => Str::slug($title).'-'.Str::random(4),
            'subtitle' => $this->faker->sentence(8),
            'description' => $this->faker->paragraphs(3, true),
            'category' => $category,
            'tech_stack' => $this->faker->randomElements(self::TECH_STACKS[$category], min($this->faker->numberBetween(3, 6), count(self::TECH_STACKS[$category]))),
            'results' => [
                ['metric' => 'Performance', 'value' => '+'.$this->faker->numberBetween(100, 500).'%', 'icon' => 'zap'],
                ['metric' => 'Visiteurs', 'value' => '+'.$this->faker->numberBetween(50, 300).'%', 'icon' => 'users'],
                ['metric' => 'Conversion', 'value' => '+'.$this->faker->numberBetween(20, 150).'%', 'icon' => 'trending-up'],
            ],
            'client_name' => $this->faker->randomElement(self::ALGERIAN_COMPANIES),
            'client_logo_url' => null,
            'status' => $this->faker->randomElement(['draft', 'published', 'published', 'published']),
            'is_featured' => $this->faker->boolean(25),
            'sort_order' => $this->faker->numberBetween(1, 20),
            'published_at' => $this->faker->dateTimeBetween('-2 years', 'now'),
        ];
    }

    public function published(): static
    {
        return $this->state(fn (array $attributes): array => [
            'status' => 'published',
            'published_at' => $this->faker->dateTimeBetween('-1 year', '-1 day'),
        ]);
    }

    public function featured(): static
    {
        return $this->state(fn (array $attributes): array => [
            'is_featured' => true,
            'status' => 'published',
            'published_at' => $this->faker->dateTimeBetween('-6 months', '-1 day'),
        ]);
    }

    public function draft(): static
    {
        return $this->state(fn (array $attributes): array => [
            'status' => 'draft',
            'published_at' => null,
        ]);
    }

    private function generateTitle(string $category): string
    {
        return match ($category) {
            'web' => $this->faker->randomElement([
                'Refonte Site E-commerce', 'Plateforme SaaS B2B', 'Portail Client en ligne',
                'Application Web Progressive', 'Dashboard Analytique', 'Marketplace Multi-vendeurs',
            ]).' '.$this->faker->randomElement(self::ALGERIAN_COMPANIES),
            'mobile' => $this->faker->randomElement([
                'Application Mobile iOS/Android', 'App de Livraison', 'Wallet Mobile',
                'App de Réservation', 'Super App Commerciale',
            ]).' pour '.$this->faker->randomElement(self::ALGERIAN_COMPANIES),
            'design' => $this->faker->randomElement([
                'Refonte UI/UX', 'Design System', 'Identité Visuelle',
                'Prototype Interactif', 'UX Audit Complet',
            ]).' '.$this->faker->randomElement(self::ALGERIAN_COMPANIES),
            'seo' => $this->faker->randomElement([
                'Stratégie SEO Nationale', 'Optimisation Technique SEO',
                'Content Strategy', 'Audit & Migration SEO',
            ]).' pour '.$this->faker->randomElement(self::ALGERIAN_COMPANIES),
            'branding' => $this->faker->randomElement([
                'Brand Identity', 'Rebranding Complet', 'Charte Graphique',
                'Brand Guidelines', 'Logo & Visual Identity',
            ]).' '.$this->faker->randomElement(self::ALGERIAN_COMPANIES),
            'automation' => $this->faker->randomElement([
                'Automatisation CRM', 'Pipeline de Données', 'Workflow Automatisé',
                'Intégration API', 'Bot de Traitement',
            ]).' '.$this->faker->randomElement(self::ALGERIAN_COMPANIES),
            default => $this->faker->sentence(4),
        };
    }
}
