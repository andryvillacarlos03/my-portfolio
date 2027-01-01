<?php

namespace App\Observers;

use App\Enums\ProjectStatus;
use App\Models\Project;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ProjectObserver {

    public function saving(Project $project): void {

        if (blank($project->slug)) {
            $project->slug = $this->uniqueSlug($project);
        }

        if ($project->status === ProjectStatus::Published && ! $project->published_at) {
            $project->published_at = now();
        }
    }

    public function updated(Project $project): void {

        $old = $project->getOriginal('thumbnail_path');

        if ($project->wasChanged('thumbnail_path') && $old) {
            DB::afterCommit(fn () => Storage::disk('public')->delete($old));
        }
    }

    public function deleting(Project $project): void {

        $project->images()->get()->each->delete();
    }

    public function deleted(Project $project): void {

        if ($project->thumbnail_path) {
            Storage::disk('public')->delete($project->thumbnail_path);
        }
    }

    private function uniqueSlug(Project $project): string {
        
        $base = Str::slug($project->title) ?: 'project';
        $slug = $base;
        $i = 2;

        while (Project::where('slug', $slug)->whereKeyNot($project->getKey())->exists()) {
            $slug = $base.'-'.$i++;
        }

        return $slug;
    }
}