<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends Factory<User>
 */
class UserFactory extends Factory
{
    /** Algerian first names — mix of Arabic, Berber, French-influenced */
    private const FIRST_NAMES = [
        'Amine', 'Yacine', 'Sofiane', 'Riad', 'Nassim', 'Anis', 'Billal',
        'Hicham', 'Mehdi', 'Zakaria', 'Ilyes', 'Ayoub', 'Hamza', 'Walid',
        'Samir', 'Karim', 'Nour', 'Lina', 'Amira', 'Yasmine', 'Sonia',
        'Fatima', 'Sara', 'Rania', 'Leila', 'Amel', 'Meriem', 'Dounia',
    ];

    private const LAST_NAMES = [
        'Bensalem', 'Bouaziz', 'Chaabane', 'Djelloul', 'Ferrahi', 'Guechari',
        'Hadj', 'Idir', 'Kaci', 'Larbi', 'Mansouri', 'Nait', 'Ouali',
        'Rahmani', 'Saadi', 'Tebboune', 'Zerrouk', 'Aissaoui', 'Bouzid',
        'Chérif', 'Djamel', 'Hamidouche', 'Mouloud', 'Slimane',
    ];

    protected static ?string $password = null;

    public function definition(): array
    {
        $firstName = $this->faker->randomElement(self::FIRST_NAMES);
        $lastName = $this->faker->randomElement(self::LAST_NAMES);

        return [
            'name' => "{$firstName} {$lastName}",
            'email' => Str::lower("{$firstName}.{$lastName}").'@'.$this->faker->randomElement(['gmail.com', 'yahoo.fr', 'hotmail.com', 'outlook.com']),
            'email_verified_at' => now(),
            'password' => self::$password ??= Hash::make('password'),
            'locale' => $this->faker->randomElement(['fr', 'fr', 'fr', 'ar', 'en']),
            'phone' => '+213 '.$this->faker->numerify('5## ### ###'),
            'avatar' => null,
            'remember_token' => Str::random(10),
            'last_active_at' => $this->faker->dateTimeBetween('-30 days', 'now'),
        ];
    }

    public function unverified(): static
    {
        return $this->state(fn (array $attributes): array => [
            'email_verified_at' => null,
        ]);
    }

    public function admin(): static
    {
        return $this->state(fn (array $attributes): array => [
            'locale' => 'fr',
        ]);
    }
}
