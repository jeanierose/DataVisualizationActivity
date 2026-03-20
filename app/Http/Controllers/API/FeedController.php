<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Feeds;

class FeedController extends Controller
{
    public function index()
    {
       
    


    // Use 'with' to eager load the sales relationship
    return response()->json(Feeds::with('sales')->get());
}
}