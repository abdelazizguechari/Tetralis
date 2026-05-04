<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Article;
use App\Models\User;
use Illuminate\Database\Seeder;

class ArticleSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('email', 'admin@tetralis.dz')->first();
        $yasmine = User::where('email', 'yasmine@tetralis.dz')->first();
        $sofiane = User::where('email', 'sofiane@tetralis.dz')->first();

        $articles = [
            [
                'title' => 'Pourquoi Laravel reste le meilleur choix pour les startups algériennes en 2025',
                'slug' => 'pourquoi-laravel-reste-meilleur-choix-startups-algeriennes-2025',
                'excerpt' => 'Dans un marché en pleine effervescence, Laravel 11 s\'impose comme la technologie de référence pour les équipes qui veulent aller vite sans sacrifier la qualité. Voici pourquoi.',
                'content' => json_encode([
                    'type' => 'doc',
                    'content' => [
                        ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'La scène tech algérienne connaît une croissance sans précédent. Des centaines de startups émergent chaque année à Alger, Oran, et Constantine. Et parmi les choix technologiques qui s\'offrent aux fondateurs, Laravel reste le framework PHP le plus adopté pour une bonne raison : il combine rapidité de développement, robustesse en production, et une courbe d\'apprentissage accessible.']]],
                        ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Laravel 11 apporte des améliorations majeures : les typed properties, les readonly classes PHP 8.3, et le nouveau système de bootstrapping allégé. Ces features permettent d\'écrire un code plus expressif et moins sujet aux bugs. Chez Tetralis, nous avons migré tous nos projets vers cette version et les gains de productivité sont réels.']]],
                        ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'L\'écosystème est également un facteur décisif. Horizon pour les queues, Pulse pour le monitoring, Reverb pour les WebSockets, Scout pour la recherche — tout est first-party, bien documenté, et s\'intègre de façon transparente. Pour une startup qui n\'a pas de temps à perdre en configuration, c\'est invaluable.']]],
                    ],
                ]),
                'category' => 'tech',
                'author_id' => $admin?->id ?? 1,
                'reading_time_minutes' => 7,
                'is_featured' => true,
                'published_at' => now()->subDays(14),
            ],
            [
                'title' => 'Comment Tetralis a multiplié par 8 le trafic organique de Cevital',
                'slug' => 'comment-tetralis-multiplie-trafic-organique-cevital',
                'excerpt' => 'Retour d\'expérience sur 18 mois de stratégie SEO pour l\'un des plus grands groupes industriels algériens. Méthodes, outils, et résultats chiffrés.',
                'content' => json_encode([
                    'type' => 'doc',
                    'content' => [
                        ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Quand Cevital nous a contacté début 2024, leur site e-commerce était invisible sur Google Algérie. Première page pour aucun de leurs 150 mots-clés cibles. Le trafic organique représentait moins de 5% de leurs visites totales. 18 mois plus tard, c\'est 890% d\'augmentation du trafic organique et 150+ mots-clés en Top 3.']]],
                        ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Notre approche a commencé par un audit technique exhaustif. Nous avons identifié 340 problèmes critiques : pages en double, balises title manquantes, temps de chargement catastrophique (8.4 secondes sur mobile), et une structure d\'URL chaotique. La phase 1 du projet a entièrement consisté à corriger ces fondamentaux techniques avant de toucher au contenu.']]],
                        ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'La vraie différentiation a été notre approche multilingue. Nous avons créé une architecture de contenu en trois langues — français, arabe, et tamazight — ce qui nous a permis de capturer des segments de recherche que nos concurrents ignoraient complètement. Le contenu en arabe représente aujourd\'hui 38% du trafic organique total.']]],
                    ],
                ]),
                'category' => 'business',
                'author_id' => $yasmine?->id ?? 1,
                'reading_time_minutes' => 10,
                'is_featured' => true,
                'published_at' => now()->subDays(7),
            ],
            [
                'title' => 'Tutoriel : Intégrer l\'API Claude Anthropic dans Laravel avec streaming SSE',
                'slug' => 'tutoriel-integrer-api-claude-anthropic-laravel-streaming-sse',
                'excerpt' => 'Guide complet pour intégrer Claude dans votre application Laravel. De l\'installation au streaming en temps réel via Server-Sent Events.',
                'content' => json_encode([
                    'type' => 'doc',
                    'content' => [
                        ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'L\'IA générative n\'est plus un gadget — c\'est une fonctionnalité produit à part entière. Dans ce tutoriel, nous allons voir comment intégrer l\'API Claude d\'Anthropic dans une application Laravel 11, avec streaming des réponses via Server-Sent Events pour une expérience utilisateur fluide.']]],
                        ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'L\'installation commence par le package officiel PHP d\'Anthropic. Une fois configuré dans votre .env avec votre ANTHROPIC_API_KEY, vous créez un Service class qui encapsule tous les appels API. Le pattern Service est crucial ici — il centralise la logique, facilite le mocking pour les tests, et vous permet de switcher de modèle (claude-opus-4 vs claude-haiku-4-5) selon le contexte sans toucher aux controllers.']]],
                        ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Le streaming est la partie la plus intéressante. Avec Laravel, vous utilisez une StreamedResponse et vous émettez des événements SSE à chaque chunk reçu de l\'API Claude. Côté React, un simple EventSource suffit pour recevoir ces chunks et les afficher progressivement. L\'effet est spectaculaire et rend l\'IA beaucoup plus engageante.']]],
                    ],
                ]),
                'category' => 'tutorial',
                'author_id' => $admin?->id ?? 1,
                'reading_time_minutes' => 12,
                'is_featured' => false,
                'published_at' => now()->subDays(3),
            ],
            [
                'title' => 'Glassmorphism en 2025 : La tendance UI qui reste pertinente',
                'slug' => 'glassmorphism-2025-tendance-ui-reste-pertinente',
                'excerpt' => 'Contrairement aux prédictions, le glassmorphisme n\'est pas mort. Voici comment l\'utiliser correctement dans vos interfaces B2B en 2025.',
                'content' => json_encode([
                    'type' => 'doc',
                    'content' => [
                        ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'On annonçait le glassmorphisme mort en 2023. Deux ans plus tard, il domine les interfaces des apps les plus utilisées : Linear, Vercel, Apple\'s visionOS, et maintenant les dashboards entreprise les plus modernes. Pourquoi est-il si persistant ? Parce qu\'il résout un vrai problème de hiérarchie visuelle dans les interfaces complexes.']]],
                        ['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'La clé est dans la subtilité. Le glassmorphisme mal utilisé donne des interfaces illisibles. La version 2025 de cette esthétique est beaucoup plus retenue : blur entre 10px et 20px (pas 40px), opacité de fond entre 5% et 10%, et une bordure de 1px semi-transparente. Sur un fond sombre type #0A0F1E, l\'effet est élégant sans être criard.']]],
                    ],
                ]),
                'category' => 'design',
                'author_id' => $sofiane?->id ?? 1,
                'reading_time_minutes' => 5,
                'is_featured' => false,
                'published_at' => now()->subDays(21),
            ],
        ];

        foreach ($articles as $article) {
            Article::create($article);
        }

        // Additional factory articles
        Article::factory(12)->published()->create([
            'author_id' => $admin?->id ?? 1,
        ]);

        Article::factory(4)->draft()->create([
            'author_id' => $admin?->id ?? 1,
        ]);
    }
}
