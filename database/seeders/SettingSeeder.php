<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            // Company info
            ['group' => 'company', 'key' => 'name', 'value' => 'Tetralis Solutions'],
            ['group' => 'company', 'key' => 'tagline', 'value' => 'On build digital products that matter'],
            ['group' => 'company', 'key' => 'email', 'value' => 'hello@tetralis.dz'],
            ['group' => 'company', 'key' => 'phone', 'value' => '+213 555 012 345'],
            ['group' => 'company', 'key' => 'address', 'value' => 'Hydra, Alger, Algérie'],
            ['group' => 'company', 'key' => 'founded_year', 'value' => '2022'],
            ['group' => 'company', 'key' => 'team_size', 'value' => '12'],

            // Social links
            ['group' => 'social', 'key' => 'linkedin', 'value' => 'https://linkedin.com/company/tetralis'],
            ['group' => 'social', 'key' => 'twitter', 'value' => 'https://x.com/tetralis_dz'],
            ['group' => 'social', 'key' => 'github', 'value' => 'https://github.com/tetralis'],
            ['group' => 'social', 'key' => 'instagram', 'value' => 'https://instagram.com/tetralis.dz'],

            // Stats for homepage
            ['group' => 'stats', 'key' => 'projects_completed', 'value' => '87'],
            ['group' => 'stats', 'key' => 'clients_served', 'value' => '64'],
            ['group' => 'stats', 'key' => 'years_experience', 'value' => '3'],
            ['group' => 'stats', 'key' => 'satisfaction_rate', 'value' => '98'],

            // SEO defaults
            ['group' => 'seo', 'key' => 'meta_title', 'value' => 'Tetralis Solutions — Agence Digitale Premium Algérie'],
            ['group' => 'seo', 'key' => 'meta_description', 'value' => 'Tetralis conçoit des produits digitaux sur mesure : sites web, applications mobiles, design UI/UX, SEO et automatisation. Basé en Algérie, rayonnant à l\'international.'],
            ['group' => 'seo', 'key' => 'og_image', 'value' => '/og-image.jpg'],

            // AI chatbot settings
            ['group' => 'ai', 'key' => 'chatbot_enabled', 'value' => true],
            ['group' => 'ai', 'key' => 'chatbot_name', 'value' => 'Tet'],
            ['group' => 'ai', 'key' => 'chatbot_greeting', 'value' => 'Bonjour ! Je suis Tet, l\'assistant IA de Tetralis. Comment puis-je vous aider aujourd\'hui ?'],
            ['group' => 'ai', 'key' => 'quoting_enabled', 'value' => true],

            // Feature flags
            ['group' => 'features', 'key' => 'events_enabled', 'value' => true],
            ['group' => 'features', 'key' => 'blog_enabled', 'value' => true],
            ['group' => 'features', 'key' => 'configurator_enabled', 'value' => true],
        ];

        foreach ($settings as $setting) {
            Setting::create($setting);
        }
    }
}
