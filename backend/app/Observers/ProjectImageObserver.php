<?php

namespace App\Observers;

use App\Models\ProjectImage;
use Illuminate\Support\Facades\Storage;

class ProjectImageObserver {

    public function deleted(ProjectImage $image): void {
        
        Storage::disk('public')->delete($image->image_path);
    }
}