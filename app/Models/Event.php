<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Event extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'description',
        'event_type',
        'event_date',
        'end_date',
        'location',
        'meeting_link',
        'max_attendees',
        'is_free',
        'price_dzd',
        'status',
        'registration_deadline',
    ];

    protected function casts(): array
    {
        return [
            'event_date' => 'datetime',
            'end_date' => 'datetime',
            'registration_deadline' => 'datetime',
            'is_free' => 'boolean',
            'max_attendees' => 'integer',
            'price_dzd' => 'decimal:2',
        ];
    }

    // -------------------------------------------------------------------------
    // Boot
    // -------------------------------------------------------------------------

    protected static function booted(): void
    {
        static::creating(function (Event $event): void {
            if (empty($event->slug)) {
                $event->slug = Str::slug($event->title);
            }
        });
    }

    // -------------------------------------------------------------------------
    // Relations
    // -------------------------------------------------------------------------

    public function registrations(): HasMany
    {
        return $this->hasMany(EventRegistration::class);
    }

    // -------------------------------------------------------------------------
    // Scopes
    // -------------------------------------------------------------------------

    public function scopeUpcoming(Builder $query): void
    {
        $query->where('status', 'upcoming')
            ->where('event_date', '>', now());
    }

    public function scopeByType(Builder $query, string $type): void
    {
        $query->where('event_type', $type);
    }

    public function scopeFree(Builder $query): void
    {
        $query->where('is_free', true);
    }

    // -------------------------------------------------------------------------
    // Helpers
    // -------------------------------------------------------------------------

    public function isRegistrationOpen(): bool
    {
        if ($this->status !== 'upcoming') {
            return false;
        }
        if ($this->registration_deadline !== null && $this->registration_deadline->isPast()) {
            return false;
        }
        if ($this->max_attendees !== null) {
            return $this->registrations()->where('status', '!=', 'cancelled')->count() < $this->max_attendees;
        }

        return true;
    }

    public function getAttendeeCountAttribute(): int
    {
        return $this->registrations()->where('status', '!=', 'cancelled')->count();
    }

    public function getSpotsRemainingAttribute(): ?int
    {
        if ($this->max_attendees === null) {
            return null;
        }

        return max(0, $this->max_attendees - $this->attendee_count);
    }

    public function isOnline(): bool
    {
        return strtolower((string) $this->location) === 'online' || $this->meeting_link !== null;
    }
}
