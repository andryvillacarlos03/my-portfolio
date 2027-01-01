<?php

namespace App\Http\Controllers\Api;

use App\Enums\ProjectStatus;
use App\Http\Controllers\Controller;
use App\Http\Resources\ProjectResource;
use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller {

    public function index(Request $request) {

        return ProjectResource::collection(
            Project::published()
                ->when($request->boolean('featured'), fn ($q) => $q->featured())
                ->ordered()
                ->with(['skills' => fn ($q) => $q->visible()])
                ->paginate(9)
        );
    }

    public function show(Project $project) {
        abort_unless($project->status === ProjectStatus::Published, 404);

        return new ProjectResource(
            $project->load(['images', 'skills' => fn ($q) => $q->visible()])
        );
    }
}