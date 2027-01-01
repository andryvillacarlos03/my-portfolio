<?php

namespace App\Http\Requests;

use App\Enums\ProjectStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreProjectRequest extends FormRequest {

    public function authorize(): bool {

        return true;
    }

    public function rules(): array {

        return [
            'title' => ['required', 'string', 'max:150'],
            'slug' => [
                'nullable', 'string', 'max:170', 'regex:/^[a-z0-9]+(-[a-z0-9]+)*$/',
                Rule::unique('projects', 'slug')->ignore($this->route('project')),
            ],
            'short_description' => ['required', 'string', 'max:300'],
            'overview' => ['nullable', 'string', 'max:10000'],
            'problem_statement' => ['nullable', 'string', 'max:5000'],
            'role_and_contribution' => ['nullable', 'string', 'max:5000'],
            'features' => ['nullable', 'array', 'max:30'],
            'features.*' => ['required', 'string', 'max:200'],
            'repository_url' => ['nullable', 'url:https', 'max:500'],
            'demo_url' => ['nullable', 'url:https', 'max:500'],
            'status' => ['sometimes', Rule::enum(ProjectStatus::class)],
            'is_featured' => ['sometimes', 'boolean'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:65535'],
            'thumbnail' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'thumbnail_alt' => ['nullable', 'required_with:thumbnail', 'string', 'max:255'],
            'skills' => ['nullable', 'array'],
            'skills.*' => ['integer', 'distinct', 'exists:skills,id'],
        ];
    }
}