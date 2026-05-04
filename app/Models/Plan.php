<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Spatie\Activitylog\LogOptions;
use Spatie\Activitylog\Traits\LogsActivity;

class Plan extends Model
{
    use HasFactory;
    use LogsActivity;

    protected $fillable = [
        'name',
        'slug',
        'tagline',
        'price_dzd',
        'price_eur',
        'billing_cycle',
        'features',
        'limits',
        'highlight_color',
        'is_active',
        'is_popular',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'price_dzd' => 'decimal:2',
            'price_eur' => 'decimal:2',
            'features' => 'array',
            'limits' => 'array',
            'is_active' => 'boolean',
            'is_popular' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    // -------------------------------------------------------------------------
    // Relations
    // -------------------------------------------------------------------------

    public function leads(): HasMany
    {
        return $this->hasMany(Lead::class);
    }

    // -------------------------------------------------------------------------
    // Scopes
    // -------------------------------------------------------------------------

    public function scopeActive(Builder $query): void
    {
        $query->where('is_active', true);
    }

    public function scopeOrdered(Builder $query): void
    {
        $query->orderBy('sort_order');
    }

    public function scopePopular(Builder $query): void
    {
        $query->where('is_popular', true);
    }

    // -------------------------------------------------------------------------
    // Activity Log
    // -------------------------------------------------------------------------

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->logOnlyDirty()
            ->dontSubmitEmptyLogs();
    }

    // -------------------------------------------------------------------------
    // Helpers
    // -------------------------------------------------------------------------

    /** @return array<int, array{label: string, value: string, included: bool}> */
    public function getIncludedFeatures(): array
    {
        return array_filter(
            $this->features ?? [],
            fn (array $f): bool => (bool) ($f['included'] ?? false)
        );
    }

    public function getFormattedPriceDzd(): string
    {
        return number_format((float) $this->price_dzd, 0, ',', ' ').' DZD';
    }

    public function getFormattedPriceEur(): string
    {
        return number_format((float) $this->price_eur, 2, ',', ' ').' €';
    }
}
