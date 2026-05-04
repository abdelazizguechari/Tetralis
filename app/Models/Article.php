<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;
use Spatie\Activitylog\LogOptions;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\MediaCollections\Models\Media;

class Article extends Model implements HasMedia
{
    use HasFactory;
    use InteractsWithMedia;
    use LogsActivity;
    use SoftDeletes;

    protected $fillable = [
        'title',
        'slug',
        'excerpt',
        'content',
        'category',
        'author_id',
        'reading_time_minutes',
        'is_featured',
        'published_at',
    ];

    protected function casts(): array
    {
        return [
            'is_featured' => 'boolean',
            'reading_time_minutes' => 'integer',
            'published_at' => 'datetime',
        ];
    }

    // -------------------------------------------------------------------------
    // Boot
    // -------------------------------------------------------------------------

    protected static function booted(): void
    {
        static::creating(function (Article $article): void {
            if (empty($article->slug)) {
                $article->slug = Str::slug($article->title);
            }
            if ($article->reading_time_minutes === 1 && ! empty($article->content)) {
                $article->reading_time_minutes = self::calculateReadingTime($article->content);
            }
        });

        static::updating(function (Article $article): void {
            if ($article->isDirty('content')) {
                $article->reading_time_minutes = self::calculateReadingTime($article->content);
            }
        });
    }

    // -------------------------------------------------------------------------
    // Relations
    // -------------------------------------------------------------------------

    public function author(): BelongsTo
    {
        return $this->belongsTo(User::class, 'author_id');
    }

    // -------------------------------------------------------------------------
    // Media
    // -------------------------------------------------------------------------

    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('cover_image')
            ->singleFile()
            ->acceptsMimeTypes(['image/jpeg', 'image/png', 'image/webp']);
    }

    public function registerMediaConversions(?Media $media = null): void
    {
        $this->addMediaConversion('thumb')
            ->width(400)
            ->height(250)
            ->format('webp')
            ->performOnCollections('cover_image');

        $this->addMediaConversion('card')
            ->width(800)
            ->height(500)
            ->format('webp')
            ->performOnCollections('cover_image');
    }

    // -------------------------------------------------------------------------
    // Scopes
    // -------------------------------------------------------------------------

    public function scopePublished(Builder $query): void
    {
        $query->whereNotNull('published_at')
            ->where('published_at', '<=', now());
    }

    public function scopeFeatured(Builder $query): void
    {
        $query->where('is_featured', true);
    }

    public function scopeByCategory(Builder $query, string $category): void
    {
        $query->where('category', $category);
    }

    public function scopeByAuthor(Builder $query, int $authorId): void
    {
        $query->where('author_id', $authorId);
    }

    public function scopeLatest(Builder $query): void
    {
        $query->orderByDesc('published_at');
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

    public function isPublished(): bool
    {
        return $this->published_at !== null && $this->published_at->isPast();
    }

    public function getCoverImageUrlAttribute(): string
    {
        return $this->getFirstMediaUrl('cover_image', 'card') ?: '';
    }

    public function getCoverImageThumbAttribute(): string
    {
        return $this->getFirstMediaUrl('cover_image', 'thumb') ?: '';
    }

    private static function calculateReadingTime(string $content): int
    {
        // Strip JSON tags if Tiptap JSON, else plain text
        $text = strip_tags($content);
        $wordCount = str_word_count($text);
        $minutes = (int) ceil($wordCount / 200);

        return max(1, $minutes);
    }
}
