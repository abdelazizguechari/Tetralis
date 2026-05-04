<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class Setting extends Model
{
    protected $fillable = ['group', 'key', 'value'];

    protected function casts(): array
    {
        return [
            'value' => 'json',
        ];
    }

    // -------------------------------------------------------------------------
    // Scopes
    // -------------------------------------------------------------------------

    public function scopeByGroup(Builder $query, string $group): void
    {
        $query->where('group', $group);
    }

    // -------------------------------------------------------------------------
    // Static helpers
    // -------------------------------------------------------------------------

    public static function get(string $group, string $key, mixed $default = null): mixed
    {
        $cacheKey = "settings.{$group}.{$key}";

        return Cache::remember($cacheKey, now()->addHour(), function () use ($group, $key, $default): mixed {
            $setting = static::where('group', $group)->where('key', $key)->first();

            return $setting?->value ?? $default;
        });
    }

    public static function set(string $group, string $key, mixed $value): void
    {
        static::updateOrCreate(
            ['group' => $group, 'key' => $key],
            ['value' => $value]
        );
        Cache::forget("settings.{$group}.{$key}");
    }

    /** @return array<string, mixed> */
    public static function group(string $group): array
    {
        return Cache::remember("settings.group.{$group}", now()->addHour(), function () use ($group): array {
            return static::where('group', $group)
                ->pluck('value', 'key')
                ->toArray();
        });
    }
}
