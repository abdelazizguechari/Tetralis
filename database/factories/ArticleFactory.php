<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Article;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Article>
 */
class ArticleFactory extends Factory
{
    private const TITLES_FR = [
        'tech' => [
            'Laravel 11 et PHP 8.3 : Ce qui change pour les développeurs algériens',
            'Construire une API REST robuste avec Laravel et Sanctum',
            'React 19 : Les nouvelles fonctionnalités qui vont transformer le frontend',
            'Docker en production : Guide complet pour les startups algériennes',
            'Inertia.js vs API REST : Quelle architecture choisir en 2025 ?',
            'Optimiser les performances d\'une app Laravel avec Redis et Horizon',
        ],
        'design' => [
            'Glassmorphism en 2025 : Tendances UI pour les apps B2B',
            'Figma Auto Layout : Maîtriser les composants responsive',
            'Design System pour équipe de 1 : Guide pratique',
            'Dark Mode réussi : Principes et pièges à éviter',
            'Typographie arabe dans les interfaces numériques modernes',
        ],
        'business' => [
            'Créer une agence digitale en Algérie : Guide complet 2025',
            'Facturer en DZD vs EUR : Stratégies pour les freelances algériens',
            'Convertir des leads en clients : Méthodes éprouvées',
            'Lancer un SaaS B2B en Algérie : Retour d\'expérience',
            'L\'écosystème startup algérien en 2025 : État des lieux',
        ],
        'tutorial' => [
            'Construire un chatbot IA avec Laravel et l\'API Anthropic Claude',
            'Intégrer Framer Motion dans votre app React : Tutoriel complet',
            'Mise en place de Meilisearch avec Laravel Scout',
            'WebSockets en temps réel avec Laravel Reverb',
            'Déployer Laravel sur un VPS : Guide étape par étape',
        ],
        'news' => [
            'Tetralis remporte le prix de la meilleure startup digitale 2025',
            'Nouveau partenariat avec le cluster TIC d\'Alger',
            'Tetralis lance son programme de formation pour jeunes développeurs',
            'Ouverture du bureau de Constantine : Tetralis s\'étend',
        ],
    ];

    public function definition(): array
    {
        $category = $this->faker->randomElement(['tech', 'design', 'business', 'tutorial', 'news']);
        $titles = self::TITLES_FR[$category];
        $title = $this->faker->randomElement($titles).' '.($this->faker->boolean(30) ? '('.$this->faker->year().')' : '');

        $paragraphs = $this->faker->paragraphs($this->faker->numberBetween(4, 8));
        $content = json_encode([
            'type' => 'doc',
            'content' => array_map(fn (string $p): array => [
                'type' => 'paragraph',
                'content' => [['type' => 'text', 'text' => $p]],
            ], $paragraphs),
        ]);

        return [
            'title' => trim($title),
            'slug' => Str::slug($title).'-'.Str::random(4),
            'excerpt' => $this->faker->text(300),
            'content' => $content,
            'category' => $category,
            'author_id' => User::factory(),
            'reading_time_minutes' => $this->faker->numberBetween(3, 15),
            'is_featured' => $this->faker->boolean(20),
            'published_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
        ];
    }

    public function published(): static
    {
        return $this->state(fn (array $attributes): array => [
            'published_at' => $this->faker->dateTimeBetween('-6 months', '-1 day'),
        ]);
    }

    public function draft(): static
    {
        return $this->state(fn (array $attributes): array => [
            'published_at' => null,
        ]);
    }

    public function featured(): static
    {
        return $this->state(fn (array $attributes): array => [
            'is_featured' => true,
            'published_at' => $this->faker->dateTimeBetween('-3 months', '-1 day'),
        ]);
    }
}
