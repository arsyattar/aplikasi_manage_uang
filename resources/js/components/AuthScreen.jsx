import React, { useState } from 'react';
import { Wallet, Mail, Lock, User, Key, ArrowRight, Sparkles, CheckCircle2, AlertCircle, Eye, EyeOff } from 'lucide-react';

// Web Audio API Synthesizer for iPhone Tactile Click Sound (0ms Latency)
const playIOSClickSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    
    // Quick frequency sweep simulating tactile physical switch click (1400Hz down to 150Hz in 8ms)
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.008);

    // Sharp exponential decay envelope for realistic soft pop/click
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.008);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.01);
  } catch (e) {
    // Ignore audio autoplay restrictions
  }
};

export default function AuthScreen({ onAuthSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [message, setMessage] = useState(null); // { type: 'success' | 'danger', text: '' }

  // Toggle Eye Intip Password States
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showRegisterPasswordConfirm, setShowRegisterPasswordConfirm] = useState(false);

  // OTP 60-Second Cooldown Timer State
  const [otpCooldown, setOtpCooldown] = useState(0);

  // Form Fields
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [loginInput, setLoginInput] = useState('');
  const [remember, setRemember] = useState(true);

  // Global iOS Click Sound Listener
  React.useEffect(() => {
    const handleGlobalClick = (e) => {
      const target = e.target.closest('button, a, input[type="submit"], input[type="checkbox"], [role="button"]');
      if (target) {
        playIOSClickSound();
      }
    };

    document.addEventListener('click', handleGlobalClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleGlobalClick, { capture: true });
    };
  }, []);

  // Countdown timer effect
  React.useEffect(() => {
    let timer;
    if (otpCooldown > 0) {
      timer = setInterval(() => {
        setOtpCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [otpCooldown]);

  // Handle Send OTP Code to Email
  const handleSendOtp = async () => {
    if (!email || !email.includes('@')) {
      setMessage({ type: 'danger', text: 'Masukkan alamat email yang valid terlebih dahulu!' });
      return;
    }

    if (otpCooldown > 0) return;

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
        setReferralCode(''); // Hapus auto-fill
        setOtpCooldown(60); // Mulai countdown 60 detik!
        setMessage({
          type: 'success',
          text: 'Kode OTP 6-digit berhasil dikirimkan ke email Anda! Silakan periksa Inbox/Spam Gmail Anda dan masukkan kodenya di bawah.'
        });
      } else {
        setMessage({ type: 'danger', text: data.message || 'Gagal mengirim kode OTP.' });
      }
    } catch (err) {
      setSendingOtp(false);
      setMessage({ type: 'danger', text: 'Terjadi kesalahan koneksi server.' });
    }
  };

  const [showRegisterConfirmModal, setShowRegisterConfirmModal] = useState(false);

  // Handle Register Form Prompt (Validasi awal & Buka Pop-up Konfirmasi)
  const handleRegisterPrompt = (e) => {
    e.preventDefault();
    if (!username.trim() || !email.trim() || !password) {
      setMessage({ type: 'danger', text: 'Mohon lengkapi seluruh kolom pendaftaran!' });
      return;
    }

    if (password.length < 6) {
      setMessage({ type: 'danger', text: 'Password minimal 6 karakter!' });
      return;
    }

    if (password !== passwordConfirmation) {
      setMessage({ type: 'danger', text: 'Pengulangan password tidak cocok!' });
      return;
    }

    setMessage(null);
    setShowRegisterConfirmModal(true);
  };

  // Execute Real Registration after Confirmation
  const executeRegister = async () => {
    setShowRegisterConfirmModal(false);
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
          username: username.trim(),
          email: email.trim(),
          password,
          password_confirmation: passwordConfirmation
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

      <div className="w-full max-w-md p-6 sm:p-8 rounded-[28px] bg-slate-900/80 border border-white/10 backdrop-blur-3xl shadow-2xl shadow-slate-950/80 space-y-6 relative z-10 animate-page-enter">
        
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
          <p className="text-xs text-slate-400 font-medium">
            {isRegister ? 'Buat akun baru untuk mulai mengelola keuangan' : 'Masuk ke akun MoneyManager Anda'}
          </p>
        </div>

        {/* Auth Toggle Tabs (Login / Register - iOS Glass Pill Switch) */}
        <div className="grid grid-cols-2 p-1.5 rounded-2xl bg-slate-950/80 border border-white/10 backdrop-blur-xl">
          <button
            type="button"
            onClick={() => { setIsRegister(false); setMessage(null); }}
            className={`py-2 rounded-xl text-xs font-bold transition-all active:scale-[0.96] ${
              !isRegister
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => { setIsRegister(true); setMessage(null); }}
            className={`py-2 rounded-xl text-xs font-bold transition-all active:scale-[0.96] ${
              isRegister
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Daftar Baru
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
                  type={showLoginPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-xs sm:text-sm font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-3 text-slate-400 hover:text-slate-200 transition-colors p-1"
                  title={showLoginPassword ? "Sembunyikan password" : "Intip password"}
                >
                  {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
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
          <form onSubmit={handleRegisterPrompt} className="space-y-3.5">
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
                  type={showRegisterPassword ? "text" : "password"}
                  placeholder="Minimal 6 karakter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-xs sm:text-sm font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                  className="absolute right-3 text-slate-400 hover:text-slate-200 transition-colors p-1"
                  title={showRegisterPassword ? "Sembunyikan password" : "Intip password"}
                >
                  {showRegisterPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Pengulangan Password</label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
                <input
                  type={showRegisterPasswordConfirm ? "text" : "password"}
                  placeholder="Ulangi password di atas"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-xs sm:text-sm font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowRegisterPasswordConfirm(!showRegisterPasswordConfirm)}
                  className="absolute right-3 text-slate-400 hover:text-slate-200 transition-colors p-1"
                  title={showRegisterPasswordConfirm ? "Sembunyikan password" : "Intip password"}
                >
                  {showRegisterPasswordConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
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

      {/* iOS Glassmorphism Confirmation Modal for Registration */}
      {showRegisterConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-sm rounded-[28px] bg-slate-900/95 border border-white/15 p-6 shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center mx-auto text-indigo-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Konfirmasi Pendaftaran</h3>
              <p className="text-xs text-slate-400 mt-1">Apakah data pendaftaran Anda sudah sesuai?</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-white/10 text-left text-xs space-y-2">
              <div className="flex justify-between items-center border-b border-slate-800/80 pb-1.5">
                <span className="text-slate-400">Username:</span>
                <span className="font-bold text-indigo-300">{username}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Email:</span>
                <span className="font-medium text-slate-200 truncate max-w-[180px]">{email}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowRegisterConfirmModal(false)}
                className="py-2.5 rounded-xl border border-slate-800 text-xs font-semibold text-slate-300 hover:bg-slate-800/80 transition-all active:scale-[0.96]"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                onClick={executeRegister}
                className="py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white shadow-lg shadow-indigo-900/40 transition-all active:scale-[0.96]"
              >
                Ya, Buat Akun
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
