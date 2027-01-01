<?php

namespace App\Http\Resources;

use Illuminate\Filesystem\FilesystemAdapter;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ProjectResource extends JsonResource {

    public function toArray(Request $request): array {
        
        /** @var FilesystemAdapter $disk */
        $disk = Storage::disk('public');

        return [
            ...$this->only([
                'id', 'title', 'slug', 'short_description', 'overview', 'problem_statement',
                'role_and_contribution', 'features', 'thumbnail_alt', 'repository_url',
                'demo_url', 'status', 'is_featured', 'sort_order', 'published_at', 'updated_at',
            ]),
            'thumbnail_url' => $this->thumbnail_path
                ? $disk->url($this->thumbnail_path)
                : null,
            'images' => $this->whenLoaded('images', fn () => $this->images->map(fn ($image) => [
                'id' => $image->id,
                'url' => $disk->url($image->image_path),
                'alt_text' => $image->alt_text,
            ])),
            'skills' => $this->whenLoaded('skills', fn () => $this->skills->map->only(['id', 'name'])),
        ];
    }
}