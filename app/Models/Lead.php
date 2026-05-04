<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Activitylog\LogOptions;
use Spatie\Activitylog\Traits\LogsActivity;

class Lead extends Model
{
    use HasFactory;
    use LogsActivity;
    use SoftDeletes;

    protected $fillable = [
        'client_name',
        'email',
        'phone',
        'company',
        'website',
        'plan_id',
        'project_type',
        'project_description',
        'budget_range',
        'timeline',
        'ai_estimated_price',
        'ai_estimation_notes',
        'source',
        'status',
        'assigned_to',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'project_type' => 'array',
            'ai_estimated_price' => 'decimal:2',
        ];
    }

    // -------------------------------------------------------------------------
    // Relations
    // -------------------------------------------------------------------------

    public function plan(): BelongsTo
    {
        return $this->belongsTo(Plan::class);
    }

    public function assignedUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

    public function aiConversations(): HasMany
    {
        return $this->hasMany(AIConversation::class);
    }

    // -------------------------------------------------------------------------
    // Scopes
    // -------------------------------------------------------------------------

    public function scopeNew(Builder $query): void
    {
        $query->where('status', 'new');
    }

    public function scopeOpen(Builder $query): void
    {
        $query->whereNotIn('status', ['won', 'lost']);
    }

    public function scopeByStatus(Builder $query, string $status): void
    {
        $query->where('status', $status);
    }

    public function scopeBySource(Builder $query, string $source): void
    {
        $query->where('source', $source);
    }

    public function scopeAssignedTo(Builder $query, int $userId): void
    {
        $query->where('assigned_to', $userId);
    }

    public function scopeUnassigned(Builder $query): void
    {
        $query->whereNull('assigned_to');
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

    public function isOpen(): bool
    {
        return ! in_array($this->status, ['won', 'lost'], true);
    }

    public function getStatusColorAttribute(): string
    {
        return match ($this->status) {
            'new' => '#00D4FF',
            'contacted' => '#FFB800',
            'qualified' => '#8B5CF6',
            'proposal_sent' => '#F59E0B',
            'won' => '#10B981',
            'lost' => '#EF4444',
            default => '#94A3B8',
        };
    }
}
