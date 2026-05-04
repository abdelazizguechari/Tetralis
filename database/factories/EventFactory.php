<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Event;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Event>
 */
class EventFactory extends Factory
{
    private const TITLES = [
        'webinar' => [
            'Webinaire : Lancer son agence digitale en Algérie',
            'IA & Business : Opportunités pour les entreprises algériennes',
            'Laravel en production : Meilleures pratiques 2025',
            'Marketing Digital pour PME algériennes',
        ],
        'workshop' => [
            'Workshop React & Inertia.js — Bootcamp 2 jours',
            'Atelier Figma : Créer un Design System from Scratch',
            'Workshop Laravel Avancé : API, Queues & Cache',
            'Atelier SEO Technique pour Développeurs',
        ],
        'conference' => [
            'AlgerTech Summit 2025',
            'Conférence : L\'avenir du Digital en Algérie',
            'DevDZ Conference — La rencontre des développeurs algériens',
        ],
        'meetup' => [
            'Meetup Laravel DZ — Alger',
            'React Algeria Meetup #12',
            'Startup Pitch Night — Alger Tech Hub',
            'Meetup Design & UX Algérie',
        ],
        'launch' => [
            'Lancement de la plateforme Tetralis v2.0',
            'Présentation du nouveau programme de formation Tetralis',
        ],
    ];

    private const LOCATIONS = [
        'Alger — Salle des conférences Tetralis, Hydra',
        'Oran — Business Center, Hai Yasmine',
        'Constantine — Technopôle Constantine',
        'Online',
        'Online',
        'Online',
        'Alger — Hub Artisanat Numérique, Bir Mourad Raïs',
    ];

    public function definition(): array
    {
        $type = $this->faker->randomElement(['webinar', 'workshop', 'conference', 'meetup', 'launch']);
        $title = $this->faker->randomElement(self::TITLES[$type]);
        $eventDate = $this->faker->dateTimeBetween('+1 week', '+6 months');
        $location = $this->faker->randomElement(self::LOCATIONS);

        return [
            'title' => $title,
            'slug' => Str::slug($title).'-'.Str::random(4),
            'description' => $this->faker->paragraphs(2, true),
            'event_type' => $type,
            'event_date' => $eventDate,
            'end_date' => (clone $eventDate)->modify('+'.($type === 'workshop' ? '2 days' : '2 hours')),
            'location' => $location,
            'meeting_link' => str_contains(strtolower($location), 'online') ? 'https://meet.google.com/'.$this->faker->lexify('???-????-???') : null,
            'max_attendees' => $this->faker->randomElement([50, 100, 200, null]),
            'is_free' => $this->faker->boolean(70),
            'price_dzd' => $this->faker->boolean(30) ? $this->faker->randomElement([2000, 5000, 10000, 15000]) : null,
            'status' => 'upcoming',
            'registration_deadline' => (clone $eventDate)->modify('-2 days'),
        ];
    }

    public function upcoming(): static
    {
        return $this->state(fn (array $attributes): array => [
            'status' => 'upcoming',
            'event_date' => $this->faker->dateTimeBetween('+3 days', '+3 months'),
        ]);
    }

    public function completed(): static
    {
        return $this->state(fn (array $attributes): array => [
            'status' => 'completed',
            'event_date' => $this->faker->dateTimeBetween('-6 months', '-1 day'),
        ]);
    }

    public function free(): static
    {
        return $this->state(fn (array $attributes): array => [
            'is_free' => true,
            'price_dzd' => null,
        ]);
    }
}
