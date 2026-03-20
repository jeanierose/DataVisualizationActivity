<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Feeds;
use App\Models\Sale;

class SaleSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Create 6 Feeds
        // 2. For each Feed, create 20 Sales
        Feeds::factory()
            ->count(6)
            ->has(
                Sale::factory()
                    ->count(20)
                    ->state(function (array $attributes, Feeds $feed) {
                        return [
                            'total_amount' => $attributes['quantity'] * $feed->price_per_bag,
                            'sale_date' => now()->subDays(rand(1, 180)),
                        ];
                    }),
                'sales' // matches the relationship name in Feeds model
            )
            ->create();
    }
}