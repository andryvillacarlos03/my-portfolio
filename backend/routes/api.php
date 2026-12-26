<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;

Route::get('/db-test', function () {
    try {
        return response()->json([
            'success' => true,
            'database' => DB::connection()->getDatabaseName(),
            'migrations' => DB::table('migrations')->count(),
        ]);
    } catch (\Throwable $e) {
        report($e); // details go to the Railway logs

        return response()->json([
            'success' => false,
            'message' => 'Database test failed',
        ], 500);
    }
});

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');



Route::get('/test', function () {
  return response()->json(['success' => true, 'message' => 'Laravel API is connected successfully!',]);
});
