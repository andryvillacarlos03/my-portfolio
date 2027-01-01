<?php

use App\Http\Controllers\Auth\AuthenticationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\Admin\ProjectController as AdminProjectController;
use App\Http\Controllers\Api\ProjectController;

// Public
Route::post('/admin/login', [AuthenticationController::class, 'login'])
    ->middleware('throttle:5,1');

// Signed in only
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', fn (Request $request) => $request->user());
    Route::post('/admin/logout', [AuthenticationController::class, 'logout']);
});

Route::get('projects', [ProjectController::class, 'index']);
Route::get('projects/{project:slug}', [ProjectController::class, 'show']);

Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::apiResource('projects', AdminProjectController::class);
    Route::post('projects/{project}/images', [AdminProjectController::class, 'storeImage']);
    Route::delete('projects/{project}/images/{image}', [AdminProjectController::class, 'destroyImage'])
        ->scopeBindings();
});
