<?php

namespace App\Http\Controllers;

use App\Models\Wallet;
use App\Models\Transaction;
use App\Models\Budget;
use App\Models\SavingsGoal;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class FinancialController extends Controller
{
    /**
     * Get All User Data (Wallets, Transactions, Budgets, Savings Goals)
     */
    public function index()
    {
        $userId = Auth::id();

        if (!$userId) {
            return response()->json(['error' => 'Unauthenticated'], 401);
        }

        $wallets = Wallet::where('user_id', $userId)->orderBy('id', 'desc')->get();
        $transactions = Transaction::where('user_id', $userId)->orderBy('id', 'desc')->get();
        $budgets = Budget::where('user_id', $userId)->get();
        $goals = SavingsGoal::where('user_id', $userId)->get();

        return response()->json([
            'wallets' => $wallets,
            'transactions' => $transactions,
            'budgets' => $budgets,
            'goals' => $goals
        ]);
    }

    /**
     * Store New Wallet
     */
    public function storeWallet(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:100',
            'type' => 'required|string',
            'balance' => 'required|numeric|min:0',
            'icon' => 'nullable|string',
            'color' => 'nullable|string'
        ]);

        $wallet = Wallet::create([
            'user_id' => Auth::id(),
            'name' => $request->name,
            'type' => $request->type,
            'balance' => $request->balance,
            'icon' => $request->icon ?? '💳',
            'color' => $request->color ?? 'from-blue-600 to-indigo-700'
        ]);

        return response()->json(['success' => true, 'wallet' => $wallet]);
    }

    /**
     * Delete Wallet
     */
    public function deleteWallet($id)
    {
        $wallet = Wallet::where('user_id', Auth::id())->where('id', $id)->firstOrFail();
        $wallet->delete();
        return response()->json(['success' => true]);
    }

    /**
     * Store New Transaction
     */
    public function storeTransaction(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'amount' => 'required|numeric|gt:0',
            'type' => 'required|in:income,expense',
            'category' => 'required|string',
            'wallet' => 'required|string',
            'date' => 'required|string',
            'icon' => 'nullable|string'
        ]);

        $userId = Auth::id();

        // Update Wallet Balance
        $wallet = Wallet::where('user_id', $userId)->where('name', $request->wallet)->first();
        if ($wallet) {
            if ($request->type === 'expense' && $wallet->balance < $request->amount) {
                return response()->json([
                    'success' => false,
                    'message' => "Saldo pada dompet \"{$wallet->name}\" tidak mencukupi."
                ], 422);
            }

            $wallet->balance = $request->type === 'income'
                ? $wallet->balance + $request->amount
                : $wallet->balance - $request->amount;
            $wallet->save();
        }

        $transaction = Transaction::create([
            'user_id' => $userId,
            'title' => $request->title,
            'amount' => $request->amount,
            'type' => $request->type,
            'category' => $request->category,
            'wallet' => $request->wallet,
            'date' => $request->date,
            'icon' => $request->icon ?? ($request->type === 'income' ? '💵' : '💸')
        ]);

        return response()->json(['success' => true, 'transaction' => $transaction]);
    }

    /**
     * Delete Transaction
     */
    public function deleteTransaction($id)
    {
        $transaction = Transaction::where('user_id', Auth::id())->where('id', $id)->firstOrFail();
        $transaction->delete();
        return response()->json(['success' => true]);
    }

    /**
     * Store New Savings Goal
     */
    public function storeGoal(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'target' => 'required|numeric|gt:0',
            'current' => 'nullable|numeric|min:0',
            'category' => 'nullable|string'
        ]);

        $goal = SavingsGoal::create([
            'user_id' => Auth::id(),
            'title' => $request->title,
            'target' => $request->target,
            'current' => $request->current ?? 0,
            'category' => $request->category ?? 'Investasi',
            'color' => 'bg-emerald-500'
        ]);

        return response()->json(['success' => true, 'goal' => $goal]);
    }

    /**
     * Update Savings Goal (e.g. deposit progress)
     */
    public function updateGoal(Request $request, $id)
    {
        $goal = SavingsGoal::where('user_id', Auth::id())->where('id', $id)->firstOrFail();

        if ($request->has('current')) {
            $goal->current = $request->current;
        }
        if ($request->has('title')) {
            $goal->title = $request->title;
        }
        if ($request->has('target')) {
            $goal->target = $request->target;
        }
        $goal->save();

        return response()->json(['success' => true, 'goal' => $goal]);
    }

    /**
     * Delete Savings Goal
     */
    public function deleteGoal($id)
    {
        $goal = SavingsGoal::where('user_id', Auth::id())->where('id', $id)->firstOrFail();
        $goal->delete();
        return response()->json(['success' => true]);
    }
}
