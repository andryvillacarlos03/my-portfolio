<?php

use App\Http\Controllers\Auth\AuthenticationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Public
Route::post('/admin/login', [AuthenticationController::class, 'login'])
    ->middleware('throttle:5,1');

// Signed in only
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', fn (Request $request) => $request->user());
    Route::post('/admin/logout', [AuthenticationController::class, 'logout']);
});