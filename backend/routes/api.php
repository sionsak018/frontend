<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\Admin\AuthController;
use App\Http\Controllers\Api\Admin\CategoryController;
use App\Http\Controllers\Api\Admin\UserController;
use App\Http\Controllers\Api\Admin\RoleController;
use App\Http\Controllers\Api\Admin\PermissionController;
use App\Http\Controllers\Api\Admin\RolePermissionController;

/*
|--------------------------------------------------------------------------
| PUBLIC STOREFRONT ROUTES (For your React Home Page)
|--------------------------------------------------------------------------
*/
Route::prefix('shop')->group(function () {
    // ✅ Anyone can hit this route to see categories on the home page
    Route::get('/categories', [CategoryController::class, 'index']);

    // Future home page public routes can go here, like:
    // Route::get('/products', [ProductController::class, 'index']);
});

/*
|--------------------------------------------------------------------------
| AUTH ROUTES
|--------------------------------------------------------------------------
*/
Route::prefix('auth')->group(function () {
    // Public
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    // Protected
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/profile', [AuthController::class, 'profile']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

/*
|--------------------------------------------------------------------------
| ADMIN ROUTES (Protected)
|--------------------------------------------------------------------------
*/
Route::middleware(['auth:sanctum'])->prefix('admin')->group(function () {

    /* CATEGORY CRUD */
    Route::get('categories', [CategoryController::class, 'index'])->middleware('permission:view-category');
    Route::post('categories', [CategoryController::class, 'store'])->middleware('permission:create-category');
    Route::get('categories/{category}', [CategoryController::class, 'show'])->middleware('permission:view-category');
    Route::put('categories/{category}', [CategoryController::class, 'update'])->middleware('permission:update-category');
    Route::patch('categories/{category}', [CategoryController::class, 'update'])->middleware('permission:update-category');
    Route::delete('categories/{category}', [CategoryController::class, 'destroy'])->middleware('permission:delete-category');

    /* USER & ROLE MANAGEMENT */
    Route::apiResource('users', UserController::class)->except(['show']);
    Route::post('users/{id}/roles', [UserController::class, 'updateRoles']);
    Route::post('users/{id}/permissions', [UserController::class, 'updatePermissions']);

    Route::apiResource('roles', RoleController::class)->except(['show']);
    Route::post('roles/{id}/permissions', [RolePermissionController::class, 'update']);

    Route::apiResource('permissions', PermissionController::class)->except(['show']);
});
