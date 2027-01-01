<?php

namespace App\Models;

use App\Observers\ProjectImageObserver;
use Illuminate\Database\Eloquent\Attributes\ObservedBy;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[ObservedBy(ProjectImageObserver::class)]
class ProjectImage extends Model {

    protected $fillable = ['image_path', 'alt_text', 'sort_order'];

    protected function casts(): array {

        return ['sort_order' => 'integer'];
    }

    public function project(): BelongsTo {
        
        return $this->belongsTo(Project::class);
    }
}