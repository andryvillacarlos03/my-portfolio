<?php

namespace App\Models;

use App\Enums\ProjectStatus;
use App\Observers\ProjectObserver;
use Illuminate\Database\Eloquent\Attributes\ObservedBy;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[ObservedBy(ProjectObserver::class)]
class Project extends Model {

    protected $fillable = [
        'title', 'slug', 'short_description', 'overview', 'problem_statement',
        'role_and_contribution', 'features', 'thumbnail_path', 'thumbnail_alt',
        'repository_url', 'demo_url', 'status', 'is_featured', 'sort_order',
    ];

    protected $attributes = [
        'status' => 'draft',
        'is_featured' => false,
        'sort_order' => 0,
    ];

    protected function casts(): array {

        return [
            'status' => ProjectStatus::class,
            'features' => 'array',
            'is_featured' => 'boolean',
            'sort_order' => 'integer',
            'published_at' => 'datetime',
        ];
    }

    public function images(): HasMany {

        return $this->hasMany(ProjectImage::class)->orderBy('sort_order');
    }

    public function skills(): BelongsToMany {

        return $this->belongsToMany(Skill::class);
    }

    public function scopePublished(Builder $query): void {

        $query->where('status', ProjectStatus::Published);
    }

    public function scopeFeatured(Builder $query): void {

        $query->where('is_featured', true);
    }

    public function scopeOrdered(Builder $query): void {
        
        $query->orderBy('sort_order')->orderByDesc('id');
    }
}