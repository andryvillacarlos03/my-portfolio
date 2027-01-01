<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {

    public function up(): void {

        Schema::create('profiles', function (Blueprint $table) {
            
            $table->id();
            $table->string('display_name', 100);
            $table->string('headline', 150);
            $table->string('short_intro', 300);
            $table->text('about')->nullable();
            $table->string('profile_image_path')->nullable();
            $table->string('resume_path')->nullable();
            $table->string('public_email')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void {

        Schema::dropIfExists('profiles');
    }
};