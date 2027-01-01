<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {

    public function up(): void {

        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title', 150);
            $table->string('slug', 170)->unique();
            $table->string('short_description', 300);
            $table->text('overview')->nullable();
            $table->text('problem_statement')->nullable();
            $table->text('role_and_contribution')->nullable();
            $table->json('features')->nullable();
            $table->string('thumbnail_path')->nullable();
            $table->string('thumbnail_alt')->nullable();
            $table->string('repository_url', 500)->nullable();
            $table->string('demo_url', 500)->nullable();
            $table->enum('status', ['draft', 'published'])->default('draft');
            $table->boolean('is_featured')->default(false);
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamp('published_at')->nullable();
            $table->timestamps();

            $table->index(['status', 'sort_order']);
            $table->index(['status', 'is_featured', 'sort_order']);
        });
    }

    public function down(): void {
        
        Schema::dropIfExists('projects');
    }
};