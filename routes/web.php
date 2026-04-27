<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'Welcome')->name('home');

use App\Http\Controllers\CardController;
use App\Http\Controllers\OrderController;

// Shared Routes (Accessed by both Admin and Buyer)
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/orders', [OrderController::class, 'index'])->name('orders');
});

// Admin / Seller Routes (Strictly for Admins)
Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [CardController::class, 'dashboardIndex'])->name('dashboard');
    Route::get('/inventory', [CardController::class, 'inventoryIndex'])->name('inventory');
    Route::post('/cards', [CardController::class, 'store'])->name('cards.store');
    Route::post('/cards/{id}', [CardController::class, 'update'])->name('cards.update');
    Route::delete('/cards/{id}', [CardController::class, 'destroy'])->name('cards.destroy');
});

// Buyer / Collector Routes
Route::prefix('buyer')->name('buyer.')->group(function () {
    Route::get('/dashboard', [CardController::class, 'buyerDashboardIndex'])->name('dashboard');
    Route::get('/marketplace', [CardController::class, 'marketIndex'])->name('marketplace');
    Route::get('/product/{id}', [CardController::class, 'show'])->name('product');
});

require __DIR__.'/settings.php';
