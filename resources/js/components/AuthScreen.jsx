import React, { useState } from 'react';
import { Wallet, Mail, Lock, User, Key, ArrowRight, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AuthScreen({ onAuthSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [message, setMessage] = useState(null); // { type: 'success' | 'danger', text: '' }
  const [simulatedCode, setSimulatedCode] = useState(null);

  // Form Fields
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [loginInput, setLoginInput] = useState('');
  const [remember, setRemember] = useState(true);

  // Handle Send OTP Code to Email
  const handleSendOtp = async () => {
    if (!email || !email.includes('@')) {
      setMessage({ type: 'danger', text: 'Masukkan alamat email yang valid terlebih dahulu!' });
      return;
    }

    setSendingOtp(true);
    setMessage(null);

    try {
      const response = await fetch('/api/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
        },
        body: JSON.stringify({ email })
      });

      const data = await response.json();
      setSendingOtp(false);

      if (data.success) {
        setSimulatedCode(data.simulated_code);
        setReferralCode(data.simulated_code); // Auto-fill for convenience
        setMessage({
          type: 'success',
          text: `Kode Referral / OTP berhasil dikirimkan! Kode Anda: ${data.simulated_code}`
        });
      } else {
        setMessage({ type: 'danger', text: data.message || 'Gagal mengirim kode referral.' });
      }
    } catch (err) {
      setSendingOtp(false);
      setMessage({ type: 'danger', text: 'Terjadi kesalahan koneksi server.' });
    }
  };

  // Handle Register Form Submit
  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== passwordConfirmation) {
      setMessage({ type: 'danger', text: 'Konfirmasi password tidak cocok!' });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
        },
        body: JSON.stringify({
          username,
          email,
          password,
          password_confirmation: passwordConfirmation,
          referral_code: referralCode
        })
      });

      const data = await response.json();
      setLoading(false);

      if (data.success) {
        onAuthSuccess(data.user);
      } else {
        setMessage({ type: 'danger', text: data.message || 'Registrasi gagal. Periksa data Anda.' });
      }
    } catch (err) {
      setLoading(false);
      setMessage({ type: 'danger', text: 'Terjadi kesalahan koneksi server.' });
    }
  };

  // Handle Login Form Submit
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
        },
        body: JSON.stringify({
          login: loginInput,
          password,
          remember
        })
      });

      const data = await response.json();
      setLoading(false);

      if (data.success) {
        onAuthSuccess(data.user);
      } else {
        setMessage({ type: 'danger', text: data.message || 'Login gagal. Periksa username/email dan password.' });
      }
    } catch (err) {
      setLoading(false);
      setMessage({ type: 'danger', text: 'Terjadi kesalahan koneksi server.' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-indigo-600/15 blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 backdrop-blur-2xl shadow-2xl space-y-6 relative z-10">
        
        {/* App Logo & Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 p-0.5 mx-auto shadow-lg shadow-indigo-900/40">
            <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center">
              <Wallet className="w-7 h-7 text-indigo-400" />
            </div>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 to-purple-300 bg-clip-text text-transparent">
            MoneyManager
          </h2>
          <p className="text-xs text-slate-400">
            {isRegister ? 'Buat akun baru & mulai kelola keuangan' : 'Masuk ke akun keuangan Anda'}
          </p>
        </div>

        {/* Form Mode Switcher */}
        <div className="grid grid-cols-2 p-1 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-semibold">
          <button
            type="button"
            onClick={() => { setIsRegister(false); setMessage(null); }}
            className={`py-2.5 rounded-xl transition-all ${!isRegister ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Masuk / Login
          </button>
          <button
            type="button"
            onClick={() => { setIsRegister(true); setMessage(null); }}
            className={`py-2.5 rounded-xl transition-all ${isRegister ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Daftar Akun Baru
          </button>
        </div>

        {/* Message Banner Notice */}
        {message && (
          <div className={`p-3.5 rounded-2xl border text-xs font-medium flex items-start gap-2.5 ${
            message.type === 'success'
              ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/60 border-rose-500/40 text-rose-300'
          }`}>
            {message.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> : <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
            <span className="leading-relaxed">{message.text}</span>
          </div>
        )}

        {/* Form Body */}
        {!isRegister ? (
          /* LOGIN FORM */
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Username atau Email</label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Masukkan username atau email"
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-xs sm:text-sm font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Password</label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
                <input
                  type="password"
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-xs sm:text-sm font-medium"
                  required
                />
              </div>
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none text-slate-300 hover:text-white transition-colors">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-700 bg-slate-950 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-slate-900 accent-indigo-600 cursor-pointer"
                />
                <span className="font-medium">Ingat Saya / Ingat Login</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-900/30 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              {loading ? 'Memproses...' : <><span>Masuk Ke Dashboard</span> <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>
        ) : (
          /* REGISTER FORM */
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Username</label>
              <div className="relative flex items-center">
                <User className="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Contoh: alex"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-xs sm:text-sm font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Alamat Email</label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
                <input
                  type="email"
                  placeholder="Contoh: alex@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-xs sm:text-sm font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Password</label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
                <input
                  type="password"
                  placeholder="Minimal 6 karakter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-xs sm:text-sm font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Pengulangan Password</label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
                <input
                  type="password"
                  placeholder="Ulangi password di atas"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-xs sm:text-sm font-medium"
                  required
                />
              </div>
            </div>

            {/* Referral / OTP Verification Code Input */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-400">Kode Referral / Email OTP</label>
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={sendingOtp}
                  className="text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1"
                >
                  {sendingOtp ? 'Mengirim...' : '📩 Kirim Kode ke Email'}
                </button>
              </div>
              <div className="relative flex items-center">
                <Key className="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Masukkan 6-digit kode OTP"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-xs sm:text-sm font-bold tracking-wider"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-900/30 transition-all active:scale-95 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? 'Mendaftarkan...' : <><span>Daftar Sekarang</span> <Sparkles className="w-4 h-4 text-amber-400" /></>}
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
