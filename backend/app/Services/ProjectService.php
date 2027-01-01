<?php

namespace App\Services;

use App\Models\Project;
use App\Models\ProjectImage;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Throwable;

class ProjectService {

    public function create(array $data): Project {

        return $this->save(new Project, $data);
    }

    public function update(Project $project, array $data): Project {

        return $this->save($project, $data);
    }

    public function delete(Project $project): void {

        $project->delete();
    }

    public function addImage(Project $project, UploadedFile $file, string $altText): ProjectImage {

        $path = $this->store($file);

        try {
            return $project->images()->create([
                'image_path' => $path,
                'alt_text' => $altText,
                'sort_order' => (int) $project->images()->reorder()->max('sort_order') + 1,
            ]);
        } catch (Throwable $e) {
            Storage::disk('public')->delete($path);
            throw $e;
        }
    }

    private function save(Project $project, array $data): Project {

        $attributes = Arr::except($data, ['thumbnail', 'skills']);
        $path = null;

        if (isset($data['thumbnail'])) {
            $path = $this->store($data['thumbnail']);
            $attributes['thumbnail_path'] = $path;
        }

        try {
            DB::transaction(function () use ($project, $attributes, $data) {
                $project->fill($attributes)->save();

                if (array_key_exists('skills', $data)) {
                    $project->skills()->sync($data['skills'] ?? []);
                }
            });
        } catch (Throwable $e) {
            if ($path) {
                Storage::disk('public')->delete($path);
            }
            throw $e;
        }

        return $project->load(['images', 'skills']);
    }

    private function store(UploadedFile $file): string {
        
        return $file->store('projects', 'public')
            ?: throw new RuntimeException('The file could not be stored.');
    }
}