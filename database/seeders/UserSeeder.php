<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Create roles
        $adminRole = Role::firstOrCreate(['name' => 'Admin', 'guard_name' => 'web']);
        $managerRole = Role::firstOrCreate(['name' => 'Manager', 'guard_name' => 'web']);
        $clientRole = Role::firstOrCreate(['name' => 'Client', 'guard_name' => 'web']);
        Role::firstOrCreate(['name' => 'Partner', 'guard_name' => 'web']);

        // Primary admin — Tetralis founder
        $admin = User::create([
            'name' => 'Abdelaziz Guechari',
            'email' => 'admin@tetralis.dz',
            'password' => Hash::make('Tetralis2025!'),
            'locale' => 'fr',
            'phone' => '+213 555 012 345',
            'email_verified_at' => now(),
            'last_active_at' => now(),
        ]);
        $admin->assignRole($adminRole);

        // Second admin
        $admin2 = User::create([
            'name' => 'Yasmine Rahmani',
            'email' => 'yasmine@tetralis.dz',
            'password' => Hash::make('Tetralis2025!'),
            'locale' => 'fr',
            'phone' => '+213 554 987 654',
            'email_verified_at' => now(),
            'last_active_at' => now()->subHours(2),
        ]);
        $admin2->assignRole($adminRole);

        // Manager
        $manager = User::create([
            'name' => 'Sofiane Bouzid',
            'email' => 'sofiane@tetralis.dz',
            'password' => Hash::make('Tetralis2025!'),
            'locale' => 'fr',
            'phone' => '+213 553 456 789',
            'email_verified_at' => now(),
            'last_active_at' => now()->subDay(),
        ]);
        $manager->assignRole($managerRole);

        // Demo client users
        $clients = [
            ['name' => 'Karim Bensalem', 'email' => 'karim.bensalem@example.dz', 'locale' => 'fr'],
            ['name' => 'Amira Chaabane', 'email' => 'amira.chaabane@example.dz', 'locale' => 'ar'],
            ['name' => 'Nassim Idir', 'email' => 'nassim.idir@example.dz', 'locale' => 'en'],
        ];

        foreach ($clients as $clientData) {
            $client = User::create([
                ...$clientData,
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
                'last_active_at' => now()->subDays(rand(1, 30)),
            ]);
            $client->assignRole($clientRole);
        }

        // Random additional users
        User::factory(10)->create()->each(function (User $user) use ($clientRole): void {
            $user->assignRole($clientRole);
        });
    }
}
