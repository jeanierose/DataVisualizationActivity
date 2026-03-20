<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Feeds extends Model
{
    use HasFactory; // Critical for ::factory() to work

    protected $fillable = [
        'name', 'code', 'category', 'formula', 'price_per_bag', 'bag_weight'
    ];

    public function sales()
    {
        return $this->hasMany(Sale::class, 'feed_id');
    }
}