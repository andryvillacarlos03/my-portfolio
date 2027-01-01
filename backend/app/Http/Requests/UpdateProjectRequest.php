<?php

namespace App\Http\Requests;

class UpdateProjectRequest extends StoreProjectRequest {
    
    public function rules(): array {
        $rules = parent::rules();

        array_unshift($rules['title'], 'sometimes');
        array_unshift($rules['short_description'], 'sometimes');

        return $rules;
    }
}