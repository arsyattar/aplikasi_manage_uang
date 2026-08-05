<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\FinancialController;

Route::get('/', function () {
    return view('welcome');
});

// Auth Routes
Route::post('/api/send-otp', [AuthController::class, 'sendOtp']);
Route::post('/api/register', [AuthController::class, 'register']);
Route::post('/api/login', [AuthController::class, 'login']);
Route::post('/api/logout', [AuthController::class, 'logout']);
Route::get('/api/user', [AuthController::class, 'currentUser']);

// Financial Routes
Route::get('/api/financial-data', [FinancialController::class, 'index']);
Route::post('/api/wallets', [FinancialController::class, 'storeWallet']);
Route::post('/api/wallets/{id}/delete', [FinancialController::class, 'deleteWallet']);
Route::post('/api/transactions', [FinancialController::class, 'storeTransaction']);
Route::post('/api/transactions/{id}/delete', [FinancialController::class, 'deleteTransaction']);
Route::post('/api/goals', [FinancialController::class, 'storeGoal']);
Route::post('/api/goals/{id}/update', [FinancialController::class, 'updateGoal']);
Route::post('/api/goals/{id}/delete', [FinancialController::class, 'deleteGoal']);

