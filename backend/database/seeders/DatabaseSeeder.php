<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use RuntimeException;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder {

    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void {

        $admin = config('admin');
       
        if (empty($admin['password'])) {
            throw new RuntimeException('Set ADMIN_PASSWORD in your environment first.');
        }

        User::updateOrCreate(
            ['username' => $admin['username']],
            [
                'name' => $admin['name'],
                'password' => Hash::make($admin['password']),
            ]
        );

    }
}
