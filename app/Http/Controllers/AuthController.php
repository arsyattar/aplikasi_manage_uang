<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\OtpCode;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Carbon\Carbon;

use Illuminate\Support\Facades\Mail;

class AuthController extends Controller
{
    /**
     * Send OTP / Referral Code to Email via Gmail SMTP
     */
    public function sendOtp(Request $request)
    {
        $request->validate([
            'email' => 'required|email'
        ]);

        $email = strtolower(trim($request->email));
        $code = sprintf("%06d", mt_rand(100000, 999999));

        // Save code to database with 15 mins expiration
        OtpCode::where('email', $email)->delete();
        OtpCode::create([
            'email' => $email,
            'code' => $code,
            'expires_at' => Carbon::now()->addMinutes(15)
        ]);

        // Send real email via Gmail SMTP
        try {
            Mail::send([], [], function ($message) use ($email, $code) {
                $message->to($email)
                    ->subject('Kode Referral & OTP Pendaftaran MoneyManager')
                    ->html("
                        <div style='font-family: Arial, sans-serif; background-color: #0f172a; color: #f8fafc; padding: 24px; border-radius: 16px; border: 1px solid #334155;'>
                            <h2 style='color: #818cf8; margin-top: 0;'>MoneyManager - Verifikasi Pendaftaran</h2>
                            <p>Halo,</p>
                            <p>Berikut adalah kode verifikasi referral OTP Anda untuk menyelesaikan pendaftaran akun <strong>MoneyManager</strong>:</p>
                            <div style='font-size: 32px; font-weight: bold; letter-spacing: 6px; color: #34d399; background: #1e293b; padding: 14px 24px; display: inline-block; border-radius: 12px; margin: 16px 0; border: 1px solid #475569;'>
                                {$code}
                            </div>
                            <p style='color: #94a3b8; font-size: 12px; margin-bottom: 0;'>Kode ini berlaku selama 15 menit. Jaga kerahasiaan kode Anda.</p>
                        </div>
                    ");
            });
        } catch (\Exception $e) {
            // Log exception if any
        }

        return response()->json([
            'success' => true,
            'message' => "Kode Referral / OTP telah dikirimkan secara otomatis ke email {$email}. Silakan periksa inbox / spam Anda!",
            'simulated_code' => $code
        ]);
    }

    /**
     * Register New User Account
     */
    public function register(Request $request)
    {
        $request->validate([
            'username' => 'required|string|max:50|unique:users,username',
            'email' => 'required|email|max:255|unique:users,email',
            'password' => 'required|string|min:6|confirmed',
            'referral_code' => 'required|string'
        ]);

        $email = strtolower(trim($request->email));

        // Validate OTP Code
        $otp = OtpCode::where('email', $email)
            ->where('code', trim($request->referral_code))
            ->where('expires_at', '>', Carbon::now())
            ->first();

        if (!$otp) {
            return response()->json([
                'success' => false,
                'message' => 'Kode Referral / OTP salah atau sudah kadaluarsa. Silakan minta kode baru.'
            ], 422);
        }

        // Delete used OTP
        $otp->delete();

        // Create User
        $user = User::create([
            'name' => Str::title($request->username),
            'username' => strtolower(trim($request->username)),
            'email' => $email,
            'password' => Hash::make($request->password),
            'referral_code' => 'REF-' . strtoupper(Str::random(6))
        ]);

        Auth::login($user);

        return response()->json([
            'success' => true,
            'message' => 'Registrasi akun MoneyManager berhasil!',
            'user' => $user
        ]);
    }

    /**
     * Login User
     */
    public function login(Request $request)
    {
        $request->validate([
            'login' => 'required|string',
            'password' => 'required|string',
            'remember' => 'nullable|boolean'
        ]);

        $loginInput = strtolower(trim($request->login));
        $fieldType = filter_var($loginInput, FILTER_VALIDATE_EMAIL) ? 'email' : 'username';
        $remember = $request->boolean('remember');

        if (Auth::attempt([$fieldType => $loginInput, 'password' => $request->password], $remember)) {
            $request->session()->regenerate();
            return response()->json([
                'success' => true,
                'message' => 'Selamat datang kembali di MoneyManager!',
                'user' => Auth::user()
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Username/Email atau Password salah.'
        ], 401);
    }

    /**
     * Logout User
     */
    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'success' => true,
            'message' => 'Berhasil keluar.'
        ]);
    }

    /**
     * Get Current Authenticated User & Initial App Data
     */
    public function currentUser()
    {
        if (Auth::check()) {
            return response()->json([
                'authenticated' => true,
                'user' => Auth::user()
            ]);
        }

        return response()->json([
            'authenticated' => false
        ]);
    }
}
