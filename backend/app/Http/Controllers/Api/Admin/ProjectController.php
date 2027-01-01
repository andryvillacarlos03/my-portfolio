<?php

namespace App\Http\Controllers\Api\Admin;

use App\Enums\ProjectStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProjectImageRequest;
use App\Http\Requests\StoreProjectRequest;
use App\Http\Requests\UpdateProjectRequest;
use App\Http\Resources\ProjectResource;
use App\Models\Project;
use App\Models\ProjectImage;
use App\Services\ProjectService;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ProjectController extends Controller {

    public function __construct(private ProjectService $projects) {}

    public function index(Request $request) {

        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', Rule::enum(ProjectStatus::class)],
        ]);

        return ProjectResource::collection(
            Project::query()
                ->when($filters['search'] ?? null, fn ($q, $term) => $q->where('title', 'like', "%{$term}%"))
                ->when($filters['status'] ?? null, fn ($q, $status) => $q->where('status', $status))
                ->ordered()
                ->with('skills')
                ->paginate(10)
        );
    }

    public function store(StoreProjectRequest $request) {
        
        return (new ProjectResource($this->projects->create($request->validated())))
            ->response()
            ->setStatusCode(201);
    }

    public function show(Project $project)
    {
        return new ProjectResource($project->load(['images', 'skills']));
    }

    public function update(UpdateProjectRequest $request, Project $project)
    {
        return new ProjectResource($this->projects->update($project, $request->validated()));
    }

    public function destroy(Project $project)
    {
        $this->projects->delete($project);

        return response()->noContent();
    }

    public function storeImage(StoreProjectImageRequest $request, Project $project)
    {
        $image = $this->projects->addImage(
            $project,
            $request->file('image'),
            $request->validated('alt_text'),
        );

        return response()->json(['data' => ['id' => $image->id]], 201);
    }

    public function destroyImage(Project $project, ProjectImage $image)
    {
        $image->delete();

        return response()->noContent();
    }
}