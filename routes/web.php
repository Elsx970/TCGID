<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'Welcome')->name('home');

use App\Http\Controllers\CardController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\CartController;

// Shared Routes (Accessed by both Admin and Buyer)
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        if (auth()->user()->is_admin) {
            return redirect()->route('admin.dashboard');
        }
        return redirect()->route('buyer.dashboard');
    })->name('dashboard');

    Route::get('/orders', [OrderController::class, 'index'])->name('orders');
    Route::post('/orders', [OrderController::class, 'store'])->name('orders.store');

    Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
    Route::post('/cart', [CartController::class, 'store'])->name('cart.store');
    Route::put('/cart/{id}', [CartController::class, 'update'])->name('cart.update');
    Route::delete('/cart/{id}', [CartController::class, 'destroy'])->name('cart.destroy');
    Route::post('/cart/checkout', [CartController::class, 'checkout'])->name('cart.checkout');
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
