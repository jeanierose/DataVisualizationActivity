<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class SaleFactory extends Factory
{
    public function definition(): array
    {
        return [
            'quantity' => $this->faker->numberBetween(5, 60),
            // 'feed_id' and 'total_amount' are handled by the Seeder logic
        ];
    }
}