<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ContactController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| All routes here are stateless and return JSON only.
|
*/

Route::middleware('api')->group(function () {
    Route::post('/contacts', [ContactController::class, 'store'])
        ->name('contacts.store');
});

