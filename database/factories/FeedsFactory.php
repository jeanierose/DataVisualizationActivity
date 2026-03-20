<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Feeds;

class FeedsFactory extends Factory
{
    protected $model = Feeds::class;

    public function definition(): array
    {
        $feeds = [
            ['name' => 'Broiler Starter', 'category' => 'Poultry', 'price_per_bag' => 1450],
            ['name' => 'Broiler Grower', 'category' => 'Poultry', 'price_per_bag' => 1420],
            ['name' => 'Broiler Finisher', 'category' => 'Poultry', 'price_per_bag' => 1400],
            ['name' => 'Hog Starter', 'category' => 'Swine', 'price_per_bag' => 1600],
            ['name' => 'Hog Grower', 'category' => 'Swine', 'price_per_bag' => 1580],
            ['name' => 'Corn Bran Mix', 'category' => 'Raw Material', 'price_per_bag' => 900],
        ];

        $feedData = $this->faker->randomElement($feeds);

        return [
            'name' => $feedData['name'],
            'category' => $feedData['category'],
            'formula' => $this->faker->sentence(),
            'price_per_bag' => $feedData['price_per_bag'],
            'bag_weight' => 50,
            'code' => strtoupper(substr($feedData['name'], 0, 2)) . '-' . $this->faker->unique()->numberBetween(100, 999),
        ];
    }
}