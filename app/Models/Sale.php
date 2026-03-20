<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory; // <--- Add this
use Illuminate\Database\Eloquent\Model;

class Sale extends Model
{
    use HasFactory; // <--- Add this

    protected $fillable = [
        'feed_id',
        'quantity',
        'total_amount',
        'sale_date'
    ];

    public function feed()
    {
        // Explicitly defining 'feed_id' ensures no naming mismatches
        return $this->belongsTo(Feeds::class, 'feed_id');
    }
}