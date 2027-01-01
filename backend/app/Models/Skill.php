<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Skill extends Model {

    protected $fillable = ['name', 'category', 'sort_order', 'is_visible'];

    protected function casts(): array {

        return ['is_visible' => 'boolean', 'sort_order' => 'integer'];
    }

    public function projects(): BelongsToMany {

        return $this->belongsToMany(Project::class);
    }

    public function scopeVisible(Builder $query): void {

        $query->where('is_visible', true);
    }

    public function scopeOrdered(Builder $query): void {
        
        $query->orderBy('category')->orderBy('sort_order')->orderBy('name');
    }
}