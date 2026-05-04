<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        // Curated featured projects with realistic Tetralis work
        $featured = [
            [
                'title' => 'Plateforme E-commerce Géant Algérie',
                'slug' => 'plateforme-ecommerce-geant-algerie',
                'subtitle' => 'Refonte complète et migration vers une architecture moderne',
                'description' => 'Tetralis a pris en charge la refonte complète de la plateforme e-commerce de Géant Algérie. Le projet comprenait la migration d\'une architecture monolithique vers Laravel 11 avec une interface React, l\'intégration d\'un système de paiement CIB et Dahabia, et l\'optimisation des performances pour supporter 50 000+ produits. Résultat : une augmentation de 340% des performances et une réduction du taux de rebond de 65%.',
                'category' => 'web',
                'tech_stack' => ['Laravel 11', 'React 19', 'Inertia.js', 'MySQL 8', 'Redis', 'Tailwind CSS', 'AWS S3'],
                'results' => [
                    ['metric' => 'Performance', 'value' => '+340%', 'icon' => 'zap'],
                    ['metric' => 'Taux de rebond', 'value' => '-65%', 'icon' => 'trending-down'],
                    ['metric' => 'Conversion', 'value' => '+127%', 'icon' => 'trending-up'],
                    ['metric' => 'Temps de chargement', 'value' => '0.8s', 'icon' => 'clock'],
                ],
                'client_name' => 'Géant Algérie',
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 1,
                'published_at' => now()->subMonths(3),
            ],
            [
                'title' => 'App Mobile Yassir Business — Tableau de bord partenaires',
                'slug' => 'app-mobile-yassir-business',
                'subtitle' => 'Dashboard temps réel pour les partenaires professionnels',
                'description' => 'Développement d\'une application mobile React Native pour le programme partenaires de Yassir. L\'app permet aux entreprises partenaires de suivre leurs commandes en temps réel, gérer leur catalogue, et accéder à des analytics détaillés. Intégration WebSocket pour les mises à jour en direct et synchronisation offline-first.',
                'category' => 'mobile',
                'tech_stack' => ['React Native', 'Expo', 'TypeScript', 'Laravel API', 'WebSockets', 'SQLite'],
                'results' => [
                    ['metric' => 'Partenaires actifs', 'value' => '2 400+', 'icon' => 'users'],
                    ['metric' => 'Note App Store', 'value' => '4.8/5', 'icon' => 'star'],
                    ['metric' => 'Rétention J30', 'value' => '78%', 'icon' => 'repeat'],
                    ['metric' => 'Temps réel', 'value' => '<200ms', 'icon' => 'zap'],
                ],
                'client_name' => 'Yassir Technology',
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 2,
                'published_at' => now()->subMonths(5),
            ],
            [
                'title' => 'Design System BNA Digital',
                'slug' => 'design-system-bna-digital',
                'subtitle' => 'Système de design unifié pour l\'écosystème digital de la BNA',
                'description' => 'Création d\'un Design System complet pour la Banque Nationale d\'Algérie couvrant leurs 12 produits digitaux. Le projet inclut 200+ composants Figma, une bibliothèque de tokens de design, des guidelines d\'accessibilité conformes WCAG 2.1, et une documentation interactive. Ce Design System a réduit le temps de design de 60% pour les équipes internes.',
                'category' => 'design',
                'tech_stack' => ['Figma', 'Storybook', 'React', 'Tailwind CSS', 'Chromatic'],
                'results' => [
                    ['metric' => 'Composants', 'value' => '200+', 'icon' => 'layers'],
                    ['metric' => 'Temps design', 'value' => '-60%', 'icon' => 'clock'],
                    ['metric' => 'Cohérence UI', 'value' => '98%', 'icon' => 'check-circle'],
                    ['metric' => 'Produits couverts', 'value' => '12', 'icon' => 'grid'],
                ],
                'client_name' => 'BNA Digital',
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 3,
                'published_at' => now()->subMonths(7),
            ],
            [
                'title' => 'Stratégie SEO Nationale — Cevital E-commerce',
                'slug' => 'strategie-seo-nationale-cevital',
                'subtitle' => 'De 0 à 450K visites organiques mensuelles en 18 mois',
                'description' => 'Mise en place d\'une stratégie SEO complète pour la division e-commerce de Cevital. Audit technique approfondi, création d\'une architecture de contenu en 3 langues (français, arabe, tamazight), optimisation des pages produits, et stratégie de netlinking nationale. La campagne a propulsé le site de la 8ème à la 1ère page Google Algérie sur 150+ mots-clés cibles.',
                'category' => 'seo',
                'tech_stack' => ['Google Search Console', 'Ahrefs', 'Semrush', 'Screaming Frog', 'WordPress', 'Schema.org'],
                'results' => [
                    ['metric' => 'Trafic organique', 'value' => '+890%', 'icon' => 'trending-up'],
                    ['metric' => 'Mots-clés Top 3', 'value' => '150+', 'icon' => 'search'],
                    ['metric' => 'Revenu organique', 'value' => '+420%', 'icon' => 'dollar-sign'],
                    ['metric' => 'Durée projet', 'value' => '18 mois', 'icon' => 'calendar'],
                ],
                'client_name' => 'Cevital Innovation',
                'status' => 'published',
                'is_featured' => true,
                'sort_order' => 4,
                'published_at' => now()->subMonths(9),
            ],
        ];

        foreach ($featured as $data) {
            Project::create($data);
        }

        // Generate additional projects with factory
        Project::factory(16)->published()->create();
        Project::factory(4)->draft()->create();
    }
}
