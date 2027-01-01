<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {

    public function up(): void {

        Schema::create('journey_entries', function (Blueprint $table) {
            $table->id();
            $table->string('title', 150);
            $table->string('organization', 150)->nullable();
            $table->enum('entry_type', ['education', 'milestone'])->default('education');
            $table->text('description')->nullable();
            $table->date('start_date')->nullable();
            $table->date('end_date')->nullable();
            $table->boolean('is_visible')->default(true);
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['is_visible', 'sort_order']);
        });
    }

    public function down(): void {
        
        Schema::dropIfExists('journey_entries');
    }
};