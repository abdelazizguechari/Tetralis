<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Plan;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Plan>
 */
class PlanFactory extends Factory
{
    public function definition(): array
    {
        $name = $this->faker->randomElement(['Starter', 'Growth', 'Pro', 'Enterprise', 'Agency']);

        return [
            'name' => $name,
            'slug' => Str::slug($name).'-'.Str::random(4),
            'tagline' => $this->faker->sentence(6),
            'price_dzd' => $this->faker->randomElement([49000, 99000, 199000, 349000, 599000]),
            'price_eur' => $this->faker->randomElement([300, 650, 1200, 2100, 3500]),
            'billing_cycle' => $this->faker->randomElement(['once', 'monthly', 'quarterly', 'yearly']),
            'features' => [
                ['label' => 'Pages', 'value' => (string) $this->faker->randomElement([3, 5, 10, 20, 'Illimité']), 'included' => true],
                ['label' => 'Révisions', 'value' => (string) $this->faker->randomElement([2, 3, 5, 'Illimité']), 'included' => true],
                ['label' => 'Hébergement', 'value' => '1 an', 'included' => $this->faker->boolean(70)],
                ['label' => 'Maintenance', 'value' => '30 jours', 'included' => $this->faker->boolean(50)],
                ['label' => 'SEO de base', 'value' => 'Inclus', 'included' => $this->faker->boolean(60)],
                ['label' => 'Support prioritaire', 'value' => 'Email + Téléphone', 'included' => $this->faker->boolean(40)],
            ],
            'limits' => [
                'revisions' => $this->faker->randomElement([2, 3, 5, 10]),
                'support_days' => $this->faker->randomElement([30, 60, 90, 365]),
                'team_size' => $this->faker->randomElement([1, 3, 5, 10]),
            ],
            'highlight_color' => $this->faker->randomElement(['#00D4FF', '#FFB800', '#8B5CF6', '#10B981']),
            'is_active' => true,
            'is_popular' => false,
            'sort_order' => $this->faker->numberBetween(1, 10),
        ];
    }

    public function popular(): static
    {
        return $this->state(fn (array $attributes): array => [
            'is_popular' => true,
            'highlight_color' => '#00D4FF',
        ]);
    }

    public function inactive(): static
    {
        return $this->state(fn (array $attributes): array => [
            'is_active' => false,
        ]);
    }
}
