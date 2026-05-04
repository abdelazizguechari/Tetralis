<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            UserSeeder::class,     // Roles + Users (must be first)
            SettingSeeder::class,  // App config
            PlanSeeder::class,     // Plans (before Leads)
            ProjectSeeder::class,  // Portfolio projects
            ArticleSeeder::class,  // Blog articles
            EventSeeder::class,    // Events
            LeadSeeder::class,     // Leads (after Plans + Users)
        ]);
    }
}
