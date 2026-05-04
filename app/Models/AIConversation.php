<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AIConversation extends Model
{
    use HasFactory;

    protected $table = 'ai_conversations';

    protected $fillable = [
        'session_id',
        'user_id',
        'messages',
        'context_type',
        'lead_id',
    ];

    protected function casts(): array
    {
        return [
            'messages' => 'array',
        ];
    }

    // -------------------------------------------------------------------------
    // Relations
    // -------------------------------------------------------------------------

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function lead(): BelongsTo
    {
        return $this->belongsTo(Lead::class);
    }

    // -------------------------------------------------------------------------
    // Scopes
    // -------------------------------------------------------------------------

    public function scopeBySession(Builder $query, string $sessionId): void
    {
        $query->where('session_id', $sessionId);
    }

    public function scopeByContextType(Builder $query, string $contextType): void
    {
        $query->where('context_type', $contextType);
    }

    // -------------------------------------------------------------------------
    // Helpers
    // -------------------------------------------------------------------------

    /** @return array<int, array{role: string, content: string, timestamp: string}> */
    public function getMessages(): array
    {
        return $this->messages ?? [];
    }

    public function appendMessage(string $role, string $content): void
    {
        $messages = $this->getMessages();
        $messages[] = [
            'role' => $role,
            'content' => $content,
            'timestamp' => now()->toISOString(),
        ];
        $this->update(['messages' => $messages]);
    }

    public function getLastUserMessage(): ?string
    {
        $messages = array_filter(
            $this->getMessages(),
            fn (array $m): bool => $m['role'] === 'user'
        );

        $last = end($messages);

        return $last !== false ? $last['content'] : null;
    }
}
