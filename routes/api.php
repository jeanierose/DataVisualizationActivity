<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\FeedController;
use App\Http\Controllers\API\SaleController;

Route::get('/feeds', [FeedController::class, 'index']);



Route::get('/sales', [SaleController::class, 'index']);