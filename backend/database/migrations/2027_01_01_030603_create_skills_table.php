<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {

    public function up(): void {

        Schema::create('skills', function (Blueprint $table) {
            $table->id();
            $table->string('name', 80)->unique();
            $table->string('category', 50);
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->boolean('is_visible')->default(true);
            $table->timestamps();

            $table->index(['is_visible', 'category', 'sort_order']);
        });
    }

    public function down(): void {
        
        Schema::dropIfExists('skills');
    }
};