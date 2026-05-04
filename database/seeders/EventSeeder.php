<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Event;
use Illuminate\Database\Seeder;

class EventSeeder extends Seeder
{
    public function run(): void
    {
        $events = [
            [
                'title' => 'Webinaire : Construire une startup tech en Algérie — De l\'idée au produit',
                'slug' => 'webinaire-construire-startup-tech-algerie',
                'description' => 'Un webinaire de 2h animé par l\'équipe Tetralis pour guider les entrepreneurs algériens dans la création de leur startup tech. Nous couvrirons : validation d\'idée, stack technique, premier recrutement, et financement en Algérie.',
                'event_type' => 'webinar',
                'event_date' => now()->addDays(15)->setTime(18, 0),
                'end_date' => now()->addDays(15)->setTime(20, 0),
                'location' => 'Online',
                'meeting_link' => 'https://meet.google.com/abc-defg-hij',
                'max_attendees' => 200,
                'is_free' => true,
                'price_dzd' => null,
                'status' => 'upcoming',
                'registration_deadline' => now()->addDays(14),
            ],
            [
                'title' => 'Workshop React & Inertia.js — Bootcamp 2 jours',
                'slug' => 'workshop-react-inertiajs-bootcamp-2-jours',
                'description' => 'Formation intensive sur 2 jours pour maîtriser React 19 avec Inertia.js et Laravel. Vous repartirez avec une application complète construite from scratch, incluant SSR, animations Framer Motion, et déploiement.',
                'event_type' => 'workshop',
                'event_date' => now()->addDays(30)->setTime(9, 0),
                'end_date' => now()->addDays(31)->setTime(17, 0),
                'location' => 'Alger — Salle de formation Tetralis, Hydra',
                'meeting_link' => null,
                'max_attendees' => 20,
                'is_free' => false,
                'price_dzd' => 15000.00,
                'status' => 'upcoming',
                'registration_deadline' => now()->addDays(27),
            ],
            [
                'title' => 'AlgerTech Summit 2025 — L\'avenir du Digital en Algérie',
                'slug' => 'algertech-summit-2025',
                'description' => 'La plus grande conférence tech d\'Algérie revient pour sa 5ème édition. 500 participants, 30 speakers internationaux, et une journée de networking intense. Tetralis est sponsor Gold et présentera sa plateforme AI.',
                'event_type' => 'conference',
                'event_date' => now()->addDays(60)->setTime(8, 30),
                'end_date' => now()->addDays(60)->setTime(19, 0),
                'location' => 'Alger — Centre International des Conférences, Club des Pins',
                'meeting_link' => null,
                'max_attendees' => 500,
                'is_free' => false,
                'price_dzd' => 5000.00,
                'status' => 'upcoming',
                'registration_deadline' => now()->addDays(55),
            ],
            [
                'title' => 'Meetup Laravel DZ #8 — Alger',
                'slug' => 'meetup-laravel-dz-8-alger',
                'description' => 'Le 8ème meetup de la communauté Laravel Algérie. Au programme : présentation de Laravel Reverb pour les WebSockets, retour d\'expérience sur une migration Laravel 10 → 11, et session de networking.',
                'event_type' => 'meetup',
                'event_date' => now()->addDays(10)->setTime(17, 0),
                'end_date' => now()->addDays(10)->setTime(20, 0),
                'location' => 'Alger — Hub Artisanat Numérique, Bir Mourad Raïs',
                'meeting_link' => null,
                'max_attendees' => 80,
                'is_free' => true,
                'price_dzd' => null,
                'status' => 'upcoming',
                'registration_deadline' => now()->addDays(9),
            ],
        ];

        foreach ($events as $event) {
            Event::create($event);
        }

        // Additional events
        Event::factory(4)->upcoming()->free()->create();
        Event::factory(3)->completed()->create();
    }
}
