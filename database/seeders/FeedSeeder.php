<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Feeds; // ← make sure model is imported

class FeedSeeder extends Seeder
{
    public function run(): void
    {
        Feeds::factory()->count(20)->create();
    }
}