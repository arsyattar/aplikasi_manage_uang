import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Eye,
  EyeOff,
  Sun,
  Moon,
  Download,
  CreditCard,
  PieChart,
  TrendingUp,
  Target,
  Smartphone,
  X,
  TrendingDown,
  DollarSign,
  Trash2,
  AlertTriangle,
  Sparkles,
  Check,
  BarChart3,
  ChevronRight,
  ChevronDown,
  ListFilter,
  Calendar,
  User as UserIcon,
  Minus,
  Landmark,
  Coins,
  PiggyBank,
  Briefcase,
  Building2,
  ShoppingBag,
  Utensils,
  Coffee,
  Car,
  Home,
  Plane,
  ShieldCheck,
  HeartPulse,
  Gift,
  Fuel,
  Gamepad2,
  Wifi,
  Wrench,
  GraduationCap,
  Gem,
  Search,
  CheckCircle,
  HelpCircle,
  Loader2
} from 'lucide-react';

import LoadingScreen from './LoadingScreen';
import AuthScreen from './AuthScreen';
import ProfileModal from './ProfileModal';

// ============================================================
// MODAL PORTAL: Render modal langsung ke document.body
// Solusi definitif agar posisi modal SELALU 100% dead-center
// di viewport, tidak terpengaruh CSS parent manapun.
// ============================================================
const ModalPortal = ({ children }) => {
  return ReactDOM.createPortal(
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px',
        overflow: 'hidden',
      }}
    >
      {children}
    </div>,
    document.body
  );
};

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

// Dynamic Lucide Icon Mapper (Replaces string icon keys like "shopping", "food", etc. with SVG Lucide Icons)
const renderDynamicIcon = (iconKey, className = "w-5 h-5") => {
  if (!iconKey) return <Wallet className={className} />;
  
  const key = String(iconKey).toLowerCase().trim();
  
  switch (key) {
    case 'shopping':
    case 'belanja':
    case 'shopping-bag':
    case 'bag':
      return <ShoppingBag className={className} />;
    case 'food':
    case 'kuliner':
    case 'makanan':
    case 'utensils':
      return <Utensils className={className} />;
    case 'car':
    case 'transport':
    case 'mobil':
      return <Car className={className} />;
    case 'phone':
    case 'ewallet':
    case 'pulsa':
      return <Smartphone className={className} />;
    case 'card':
    case 'debit':
    case 'kredit':
      return <CreditCard className={className} />;
    case 'coins':
    case 'cash':
    case 'tunai':
      return <Coins className={className} />;
    case 'landmark':
    case 'bank':
      return <Landmark className={className} />;
    case 'invest':
    case 'trending-up':
    case 'saham':
      return <TrendingUp className={className} />;
    default:
      // If it's an emoji (1-4 characters)
      if (iconKey.length <= 4) {
        return <span className="text-base leading-none">{iconKey}</span>;
      }
      return <Wallet className={className} />;
  }
};

// Custom Select Component (Modern Glassmorphism Dropdown - Zero Mobile Overflow)
const CustomSelect = ({ value, onChange, options, isDarkMode, placeholder = 'Pilih' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = options.find(o => String(o.value) === String(value)) || options[0];

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-3.5 py-2.5 rounded-2xl border text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 transition-all active:scale-[0.98] ${
          isDarkMode
            ? 'bg-slate-950/80 border-white/10 text-slate-100 hover:border-indigo-500/50 backdrop-blur-xl'
            : 'bg-white/90 border-slate-200 text-slate-900 hover:border-indigo-500/50 shadow-sm backdrop-blur-xl'
        }`}
      >
        <span className="truncate text-left">{selectedOption?.label || placeholder}</span>
        <ChevronDown className={`w-4 h-4 text-indigo-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}></div>
          <div className={`absolute left-0 right-0 top-full mt-1.5 z-50 max-h-56 overflow-y-auto rounded-2xl border p-1.5 shadow-2xl space-y-0.5 animate-dropdown-pop ${
            isDarkMode ? 'bg-slate-900/95 border-white/10 backdrop-blur-2xl text-slate-100' : 'bg-white/95 border-slate-200 backdrop-blur-2xl text-slate-900'
          }`}>
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-left flex items-center justify-between gap-2 transition-all active:scale-[0.98] ${
                  String(value) === String(opt.value)
                    ? 'bg-indigo-600 text-white font-semibold'
                    : isDarkMode ? 'hover:bg-slate-800/80 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {String(value) === String(opt.value) && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// Modern Lucide Icon Library for Wallets & Categories
const ICON_LIST = [
  { id: 'wallet', name: 'Dompet / Kas', tags: ['dompet', 'wallet', 'kas', 'uang', 'money'], icon: Wallet },
  { id: 'landmark', name: 'Bank (BCA / Mandiri / BRI / BNI)', tags: ['bank', 'bca', 'mandiri', 'bri', 'bni', 'cimb', 'jago', 'seabank', 'bsi'], icon: Landmark },
  { id: 'card', name: 'Kartu Kredit / Debit ATM', tags: ['kartu', 'card', 'debit', 'kredit', 'atm'], icon: CreditCard },
  { id: 'phone', name: 'E-Wallet (GoPay / OVO / DANA)', tags: ['ewallet', 'phone', 'gopay', 'ovo', 'dana', 'shopeepay', 'hp'], icon: Smartphone },
  { id: 'coins', name: 'Koin / Cash / Tunai', tags: ['koin', 'cash', 'tunai', 'koin', 'uang'], icon: Coins },
  { id: 'piggy', name: 'Celengan / Tabungan', tags: ['celengan', 'piggy', 'tabungan', 'simpanan'], icon: PiggyBank },
  { id: 'invest', name: 'Investasi / Saham / Reksadana', tags: ['investasi', 'saham', 'reksadana', 'crypto', 'bibit', 'stockbit', 'ajaib'], icon: TrendingUp },
  { id: 'dollar', name: 'Dollar / Valas', tags: ['dollar', 'uang', 'valas', 'kas'], icon: DollarSign },
  { id: 'briefcase', name: 'Gaji / Bisnis / Usaha', tags: ['gaji', 'bisnis', 'pekerjaan', 'kantor', 'salary', 'income'], icon: Briefcase },
  { id: 'building', name: 'Perusahaan / PT', tags: ['perusahaan', 'gedung', 'pt', 'cv'], icon: Building2 },
  { id: 'shopping', name: 'Belanja / Mall / Baju', tags: ['belanja', 'shopping', 'mall', 'baju', 'pasar'], icon: ShoppingBag },
  { id: 'food', name: 'Kuliner / Makanan / Resto', tags: ['makanan', 'kuliner', 'resto', 'makan', 'food', 'utensils'], icon: Utensils },
  { id: 'coffee', name: 'Kopi / Cafe / Nongkrong', tags: ['kopi', 'coffee', 'cafe', 'nongkrong', 'minum'], icon: Coffee },
  { id: 'car', name: 'Transportasi / Bensin / Mobil', tags: ['mobil', 'car', 'transport', 'bensin', 'ojek', 'gojek', 'grab'], icon: Car },
  { id: 'home', name: 'Rumah / Tagihan / Properti', tags: ['rumah', 'home', 'properti', 'kontrakan', 'kost', 'listrik'], icon: Home },
  { id: 'plane', name: 'Travel / Tiket / Liburan', tags: ['travel', 'liburan', 'pesawat', 'tiket', 'hotel'], icon: Plane },
  { id: 'shield', name: 'Asuransi / Proteksi', tags: ['asuransi', 'proteksi', 'shield', 'bpjs'], icon: ShieldCheck },
  { id: 'health', name: 'Kesehatan / Obat / RS', tags: ['kesehatan', 'obat', 'dokter', 'rumah sakit'], icon: HeartPulse },
  { id: 'gift', name: 'Hadiah / Bonus / THR', tags: ['hadiah', 'gift', 'bonus', 'thr', 'pemberian'], icon: Gift },
  { id: 'fuel', name: 'Bensin / BBM', tags: ['bensin', 'bbm', 'pertamax', 'shell'], icon: Fuel },
  { id: 'game', name: 'Hiburan / Game / Topup', tags: ['game', 'hiburan', 'topup', 'steam', 'gamepad'], icon: Gamepad2 },
  { id: 'wifi', name: 'Internet / Wifi / Pulsa', tags: ['internet', 'wifi', 'pulsa', 'kuota', 'indihome'], icon: Wifi },
  { id: 'wrench', name: 'Servis / Perbaikan', tags: ['servis', 'perbaikan', 'bengkel', 'maintenance'], icon: Wrench },
  { id: 'education', name: 'Pendidikan / Kursus / SPP', tags: ['pendidikan', 'sekolah', 'kuliah', 'spp', 'kursus'], icon: GraduationCap },
  { id: 'gem', name: 'Emas / Perhiasan / Aset', tags: ['emas', 'perhiasan', 'aset', 'gem', 'diamond'], icon: Gem },
];

const emojiToIconId = {
  '🏦': 'landmark',
  '💳': 'card',
  '📱': 'phone',
  '💵': 'coins',
  '🌱': 'invest',
  '📈': 'invest',
  '🪙': 'coins',
  '🥇': 'gem',
  '💎': 'gem',
  '🏆': 'gift',
  '🏠': 'home',
  '🚗': 'car',
  '💼': 'briefcase',
  '💸': 'coins',
  '🛍️': 'shopping',
  '🍔': 'food',
  '☕': 'coffee',
};

// Searchable Modern Icon Picker Modal
const IconPickerModal = ({ isOpen, onClose, onSelectIcon, selectedIcon }) => {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredIcons = ICON_LIST.filter(item => {
    const q = searchQuery.toLowerCase();
    return item.name.toLowerCase().includes(q) || item.tags.some(t => t.toLowerCase().includes(q));
  });

  return (
    <ModalPortal>
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md animate-fade-in" onClick={onClose}></div>
      <div className="relative z-10 w-full max-w-md max-h-[85vh] flex flex-col rounded-3xl bg-slate-900 border border-slate-800 p-5 sm:p-6 space-y-4 shadow-2xl overflow-hidden animate-modal-bounce">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <span>Pilih Ikon Modern</span>
          </h3>
          <button onClick={onClose} className="p-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari ikon (contoh: bank, card, cash, food, car)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500 font-medium"
          />
        </div>

        {/* Grid Icons */}
        <div className="grid grid-cols-5 gap-2.5 max-h-60 overflow-y-auto p-1 custom-scrollbar">
          {filteredIcons.map((item) => {
            const IconComp = item.icon;
            const isSelected = selectedIcon === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectIcon(item.id);
                  onClose();
                }}
                title={item.name}
                className={`p-3 rounded-2xl flex flex-col items-center justify-center gap-1.5 border transition-all ${
                  isSelected
                    ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-900/50 scale-105'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-indigo-500/50 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <IconComp className="w-5 h-5" />
                <span className="text-[10px] truncate max-w-full font-medium">{item.id}</span>
              </button>
            );
          })}
          {filteredIcons.length === 0 && (
            <div className="col-span-5 text-center py-6 text-xs text-slate-400">
              Ikon "{searchQuery}" tidak ditemukan.
            </div>
          )}
        </div>
      </div>
    </ModalPortal>
  );
};

export default function HomeDashboard() {
  // 1. Dark Mode state (Strictly Dark Mode Locked)
  const isDarkMode = true;

  // Auth & App Loading States
  const [user, setUser] = useState(null);
  const [isAppLoading, setIsAppLoading] = useState(true);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // User Profile Avatar State (Supports Emojis & Custom Base64 Gallery Images)
  const [userAvatar, setUserAvatar] = useState(() => {
    return localStorage.getItem('mm_user_avatar') || '🦊';
  });

  const handleUpdateAvatar = (newAvatar) => {
    setUserAvatar(newAvatar);
    localStorage.setItem('mm_user_avatar', newAvatar);
  };

  // Real Database Financial Data States (Declared at Top)
  const [wallets, setWallets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [goals, setGoals] = useState([]);
  const [budgets, setBudgets] = useState([]);

  // 2. Hide / Show Balance state & Action Loading Overlay State
  const [showBalance, setShowBalance] = useState(false);
  const [isSavingData, setIsSavingData] = useState(false);
  const [savingActionMessage, setSavingActionMessage] = useState('Menyimpan Data...');

  // State untuk Riwayat Per Hari & Master Peek Seluruh Dompet Modal
  const [isDailyHistoryModalOpen, setIsDailyHistoryModalOpen] = useState(false);
  const [historySelectedDate, setHistorySelectedDate] = useState(() => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  });
  const [showAllWalletsDetailBalance, setShowAllWalletsDetailBalance] = useState(true);

  // 14. Transfer Antar Dompet State
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [transferFromWallet, setTransferFromWallet] = useState('');
  const [transferToWallet, setTransferToWallet] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [transferFee, setTransferFee] = useState('0');

  // Handler Submit Transfer Antar Dompet
  const handleTransferSubmit = (e) => {
    e.preventDefault();

    const fromW = wallets.find(w => w.name === transferFromWallet);
    const toW = wallets.find(w => w.name === transferToWallet);

    if (!fromW || !toW) {
      alert('Pilih dompet asal dan dompet tujuan yang valid!');
      return;
    }

    if (fromW.id === toW.id) {
      alert('Dompet asal dan dompet tujuan tidak boleh sama!');
      return;
    }

    const amount = Number(transferAmount);
    const fee = Number(transferFee) || 0;

    if (isNaN(amount) || amount <= 0) {
      alert('Masukkan nominal transfer yang valid!');
      return;
    }

    const totalDeduction = amount + fee;

    if (Number(fromW.balance) < totalDeduction) {
      alert(`Saldo dompet "${fromW.name}" tidak mencukupi! Butuh ${formatRupiah(totalDeduction)} (termasuk biaya admin ${formatRupiah(fee)}).`);
      return;
    }

    triggerConfirm({
      title: 'Konfirmasi Transfer Antar Dompet?',
      message: `Apakah Anda yakin ingin memindahkan ${formatRupiah(amount)} dari "${fromW.name}" ke "${toW.name}"${fee > 0 ? ` (Biaya Admin ${formatRupiah(fee)})` : ''}?`,
      type: 'info',
      confirmText: 'Ya, Transfer Sekarang',
      onConfirm: async () => {
        setIsSavingData(true);
        setSavingActionMessage(`Memproses Transfer Dari ${fromW.name} Ke ${toW.name}...`);
        try {
          const startTime = Date.now();

          // 1. Catat Transaksi Keluar Utama dari Dompet Asal
          await fetch('/api/transactions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            },
            body: JSON.stringify({
              title: `Transfer ${fromW.name} ➔ ${toW.name}`,
              type: 'expense',
              amount: amount,
              category: 'Transfer Dompet',
              wallet: fromW.name,
              date: new Date().toISOString().split('T')[0],
              icon: 'arrows-exchange'
            })
          });

          // 2. Catat Transaksi Masuk ke Dompet Tujuan
          await fetch('/api/transactions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            },
            body: JSON.stringify({
              title: `Transfer Dari ${fromW.name}`,
              type: 'income',
              amount: amount,
              category: 'Transfer Dompet',
              wallet: toW.name,
              date: new Date().toISOString().split('T')[0],
              icon: 'arrows-exchange'
            })
          });

          // 3. Jika Ada Biaya Admin, Catat Transaksi Pengeluaran Biaya Admin Secara Eksplisit
          if (fee > 0) {
            await fetch('/api/transactions', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
              },
              body: JSON.stringify({
                title: `Biaya Admin Transfer (${fromW.name} ➔ ${toW.name})`,
                type: 'expense',
                amount: fee,
                category: 'Biaya Admin',
                wallet: fromW.name,
                date: new Date().toISOString().split('T')[0],
                icon: 'receipt'
              })
            });
          }

          const elapsedTime = Date.now() - startTime;
          if (elapsedTime < 700) {
            await new Promise(resolve => setTimeout(resolve, 700 - elapsedTime));
          }

          await fetchFinancialData();
          showSuccessToast(`Transfer ${formatRupiah(amount)} Ke "${toW.name}" Berhasil!${fee > 0 ? ` (Biaya Admin ${formatRupiah(fee)})` : ''}`);
        } catch (err) {
          console.error(err);
        } finally {
          setIsSavingData(false);
          setTransferAmount('');
          setTransferFee('0');
          setIsTransferModalOpen(false);
        }
      }
    });
  };

  // Load User & Financial Data on App Start & Global iOS Haptic Audio Click Listener
  useEffect(() => {
    const handleGlobalClick = (e) => {
      const target = e.target.closest('button, a, input[type="submit"], input[type="checkbox"], [role="button"]');
      if (target) {
        playIOSClickSound();
      }
    };

    document.addEventListener('click', handleGlobalClick, { capture: true });

    const timer = setTimeout(() => {
      checkAuthAndFetchData();
    }, 1200);

    return () => {
      document.removeEventListener('click', handleGlobalClick, { capture: true });
      clearTimeout(timer);
    };
  }, []);

  const checkAuthAndFetchData = async () => {
    try {
      const res = await fetch('/api/user');
      const data = await res.json();
      if (data.authenticated) {
        setUser(data.user);
        await fetchFinancialData();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAppLoading(false);
    }
  };

  const fetchFinancialData = async () => {
    try {
      const res = await fetch('/api/financial-data');
      const data = await res.json();
      if (data.wallets) setWallets(data.wallets);
      if (data.transactions) setTransactions(data.transactions);
      if (data.goals) setGoals(data.goals);
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    setUser(null);
    setIsProfileModalOpen(false);
  };

  // 3. PWA Install Prompt state
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);

  // 4. Modal Transaction State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [txType, setTxType] = useState('expense'); // 'income' or 'expense'
  const [txAmount, setTxAmount] = useState('');
  const getTodayDateString = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [txDate, setTxDate] = useState(getTodayDateString);
  const [txCategory, setTxCategory] = useState('Kuliner');
  const [txWallet, setTxWallet] = useState('Bank BCA');
  const [txNotes, setTxNotes] = useState('');

  // 5. Modal Tambah Dompet State
  const subCategoriesMap = {
    Bank: ['Bank BCA', 'Bank Mandiri', 'Bank BRI', 'Bank BNI', 'Bank Jago', 'Blu by BCA', 'SeaBank', 'CIMB Niaga', 'Lainnya (Tulis Sendiri)'],
    'E-Wallet': ['GoPay', 'OVO', 'DANA', 'ShopeePay', 'LinkAja', 'Lainnya (Tulis Sendiri)'],
    Investasi: ['Bibit (Reksadana)', 'Stockbit', 'Pluang', 'Bareksa', 'Ajaib', 'Lainnya (Tulis Sendiri)'],
    Cash: ['Uang Tunai / Dompet', 'Brankas Pribadi', 'Celengan', 'Lainnya (Tulis Sendiri)'],
    'Kripto/Saham': ['Indodax', 'Tokocrypto', 'Binance', 'Ajaib Sekuritas', 'Lainnya (Tulis Sendiri)']
  };

  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [newWalletType, setNewWalletType] = useState('Bank'); // 'Bank', 'E-Wallet', 'Cash', 'Investasi', 'Kripto/Saham'
  const [selectedSubProvider, setSelectedSubProvider] = useState('Bank BCA');
  const [newWalletName, setNewWalletName] = useState('Bank BCA');
  const [newWalletBalance, setNewWalletBalance] = useState('');
  const [newWalletIcon, setNewWalletIcon] = useState('🏦');

  // 6. Confirm Modal State (Popup Konfirmasi Yakin/Tidak)
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    type: 'danger', // 'danger' | 'info'
    confirmText: 'Ya, Lanjutkan',
    cancelText: 'Batal',
    onConfirm: null
  });

  const triggerConfirm = ({ title, message, type = 'danger', confirmText = 'Ya, Lanjutkan', onConfirm }) => {
    setConfirmModal({
      isOpen: true,
      title,
      message,
      type,
      confirmText,
      cancelText: 'Batal',
      onConfirm: () => {
        if (onConfirm) onConfirm();
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
      }
    });
  };

  // 7. Shortcut Nominal Transaksi State
  const [amountShortcuts, setAmountShortcuts] = useState(() => {
    const saved = localStorage.getItem('mm_amount_shortcuts');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.sort((a, b) => a.value - b.value);
      } catch (e) {}
    }
    return [
      { label: '10rb', value: 10000 },
      { label: '20rb', value: 20000 },
      { label: '50rb', value: 50000 },
      { label: '100rb', value: 100000 },
      { label: '500rb', value: 500000 },
      { label: '1Jt', value: 1000000 },
    ];
  });

  const [isAddShortcutOpen, setIsAddShortcutOpen] = useState(false);
  const [newShortcutVal, setNewShortcutVal] = useState('');

  // Mengganti nominal sesuai shortcut yang diklik (bukan menjumlahkan)
  const handleAddShortcutAmount = (value) => {
    setTxAmount(value.toString());
  };

  // Buat shortcut nominal kustom baru dan diurutkan dari terkecil ke terbesar
  const handleCreateCustomShortcut = (e) => {
    e.preventDefault();
    const val = Number(newShortcutVal);
    if (!val || val <= 0) return;

    let label = `${val / 1000}rb`;
    if (val >= 1000000) {
      label = `${(val / 1000000).toFixed(val % 1000000 === 0 ? 0 : 1)}Jt`;
    }

    // Hindari duplikat jika nilai sudah ada
    const filtered = amountShortcuts.filter(s => s.value !== val);
    const updated = [...filtered, { label, value: val }].sort((a, b) => a.value - b.value);

    setAmountShortcuts(updated);
    localStorage.setItem('mm_amount_shortcuts', JSON.stringify(updated));
    setNewShortcutVal('');
    setIsAddShortcutOpen(false);
  };

  // 8. Dynamic Chart State & Real Datasets (Hari, 1 Bulan, 6 Bulan, 1 Tahun, 3 Tahun)
  const [chartTimeframe, setChartTimeframe] = useState('hari');
  const [showIncomeCompare, setShowIncomeCompare] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const getDynamicChartData = () => {
    if (chartTimeframe === 'hari') {
      const labels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Ming'];
      const expenses = [0, 0, 0, 0, 0, 0, 0];
      const income = [0, 0, 0, 0, 0, 0, 0];

      transactions.forEach(t => {
        if (t.date) {
          const d = new Date(t.date);
          const dayIdx = (d.getDay() + 6) % 7; // Monday = 0
          if (t.type === 'expense') expenses[dayIdx] += Number(t.amount);
          if (t.type === 'income') income[dayIdx] += Number(t.amount);
        }
      });
      return { labels, expenses, income };
    } else if (chartTimeframe === '1bulan') {
      const labels = ['Mgg 1', 'Mgg 2', 'Mgg 3', 'Mgg 4'];
      const expenses = [0, 0, 0, 0];
      const income = [0, 0, 0, 0];

      transactions.forEach(t => {
        if (t.date) {
          const day = new Date(t.date).getDate();
          const wIdx = Math.min(3, Math.floor((day - 1) / 7));
          if (t.type === 'expense') expenses[wIdx] += Number(t.amount);
          if (t.type === 'income') income[wIdx] += Number(t.amount);
        }
      });
      return { labels, expenses, income };
    } else if (chartTimeframe === '6bulan') {
      const labels = ['Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu'];
      const expenses = [0, 0, 0, 0, 0, 0];
      const income = [0, 0, 0, 0, 0, 0];

      transactions.forEach(t => {
        if (t.date) {
          const m = new Date(t.date).getMonth();
          const idx = m % 6;
          if (t.type === 'expense') expenses[idx] += Number(t.amount);
          if (t.type === 'income') income[idx] += Number(t.amount);
        }
      });
      return { labels, expenses, income };
    } else if (chartTimeframe === '1tahun') {
      const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      const expenses = Array(12).fill(0);
      const income = Array(12).fill(0);

      transactions.forEach(t => {
        if (t.date) {
          const m = new Date(t.date).getMonth();
          if (t.type === 'expense') expenses[m] += Number(t.amount);
          if (t.type === 'income') income[m] += Number(t.amount);
        }
      });
      return { labels, expenses, income };
    } else {
      const labels = ['2024', '2025', '2026'];
      const expenses = [0, 0, 0];
      const income = [0, 0, 0];

      transactions.forEach(t => {
        if (t.date) {
          const yr = new Date(t.date).getFullYear();
          const idx = yr === 2024 ? 0 : yr === 2025 ? 1 : 2;
          if (t.type === 'expense') expenses[idx] += Number(t.amount);
          if (t.type === 'income') income[idx] += Number(t.amount);
        }
      });
      return { labels, expenses, income };
    }
  };

  const currentChartData = getDynamicChartData();

  // 9. Transactions Filter & Category Filter
  const [filterType, setFilterType] = useState('all'); // 'all', 'income', 'expense'
  const [filterCategory, setFilterCategory] = useState('all');

  // 10. Detail Modals State (Limit 5 items di dashboard & tombol Detail)
  const [isDetailChartModalOpen, setIsDetailChartModalOpen] = useState(false);
  const [isDetailTxModalOpen, setIsDetailTxModalOpen] = useState(false);

  // 11. Wallet Intip (Eye Toggle) & Limit Display State (Default tertutup/sembunyi)
  const [showAllWalletsBalance, setShowAllWalletsBalance] = useState(false);
  const [individualVisibleWalletIds, setIndividualVisibleWalletIds] = useState([]);
  const [isAllWalletsModalOpen, setIsAllWalletsModalOpen] = useState(false);

  const toggleIndividualWalletBalance = (id) => {
    if (individualVisibleWalletIds.includes(id)) {
      setIndividualVisibleWalletIds(individualVisibleWalletIds.filter(wId => wId !== id));
    } else {
      setIndividualVisibleWalletIds([...individualVisibleWalletIds, id]);
    }
  };

  const isWalletBalanceVisible = (id) => {
    if (showAllWalletsBalance) return true;
    return individualVisibleWalletIds.includes(id);
  };

  // 13. Sistem Pendukung Keputusan (SPK) State (Dinamis berdasarkan transaksi pengguna)
  const [spkRecommendations, setSpkRecommendations] = useState([]);

  // Generasi rekomendasi SPK dinamis jika terdapat pola transaksi berulang
  useEffect(() => {
    if (!transactions || transactions.length === 0) {
      setSpkRecommendations([]);
      return;
    }

    const categoryCounts = {};
    transactions.forEach(t => {
      if (t.type === 'expense') {
        categoryCounts[t.category] = (categoryCounts[t.category] || 0) + 1;
      }
    });

    const generated = [];
    let idCounter = 1;

    Object.keys(categoryCounts).forEach(cat => {
      if (categoryCounts[cat] >= 2) {
        const sampleTx = transactions.find(t => t.category === cat && t.type === 'expense');
        if (sampleTx) {
          generated.push({
            id: idCounter++,
            title: `Pencatatan Rutin ${cat}`,
            description: `Berdasarkan pola ${categoryCounts[cat]}x transaksi Anda di kategori ${cat}, sistem menyarankan pencatatan otomatis berkala.`,
            amount: sampleTx.amount,
            type: 'expense',
            category: cat,
            wallet: sampleTx.wallet,
            badge: '💡 Rekomendasi SPK'
          });
        }
      }
    });

    setSpkRecommendations(generated);
  }, [transactions]);

  const handleAcceptSPK = (spk) => {
    const targetWallet = wallets.find(w => w.name === spk.wallet) || wallets[0];
    if (!targetWallet) {
      alert('Dompet untuk rekomendasi ini tidak ditemukan!');
      return;
    }

    if (spk.type === 'expense' && targetWallet.balance < spk.amount) {
      triggerConfirm({
        title: 'Saldo Tidak Mencukupi!',
        message: `Saldo pada dompet "${targetWallet.name}" (${formatRupiah(targetWallet.balance)}) tidak mencukupi untuk rekomendasi sebesar ${formatRupiah(spk.amount)}. Transaksi dibatalkan.`,
        type: 'danger',
        confirmText: 'Mengerti',
        onConfirm: () => {}
      });
      return;
    }

    const newTx = {
      id: Date.now(),
      title: spk.title,
      amount: spk.amount,
      type: spk.type,
      category: spk.category,
      wallet: targetWallet.name,
      date: getTodayDateString(),
      icon: spk.category.includes('Bibit') || spk.category.includes('Investasi') ? '🌱' : '🚗'
    };
    setTransactions([newTx, ...transactions]);
    setWallets(wallets.map(w => {
      if (w.name === targetWallet.name) {
        return {
          ...w,
          balance: spk.type === 'income' ? w.balance + spk.amount : w.balance - spk.amount
        };
      }
      return w;
    }));
    setSpkRecommendations(spkRecommendations.filter(item => item.id !== spk.id));
    alert(`Berhasil mengeksekusi rekomendasi SPK: "${spk.title}"! Transaksi telah dicatat.`);
  };

  const handleRejectSPK = (id) => {
    setSpkRecommendations(spkRecommendations.filter(item => item.id !== id));
  };

  // Modal Tambah Target State
  const [isAddGoalModalOpen, setIsAddGoalModalOpen] = useState(false);
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState('');
  const [newGoalCurrent, setNewGoalCurrent] = useState('');
  const [newGoalCategory, setNewGoalCategory] = useState('Investasi');

  // Modal Setor Tabungan State
  const [isDepositGoalModalOpen, setIsDepositGoalModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [depositAmount, setDepositAmount] = useState('');
  const [depositWallet, setDepositWallet] = useState('');

  const handleOpenDepositModal = (goal) => {
    setSelectedGoal(goal);
    setDepositWallet(wallets[0]?.name || 'Bank BCA');
    setDepositAmount('');
    setIsDepositGoalModalOpen(true);
  };

  const handleDepositGoalSubmit = (e) => {
    e.preventDefault();
    if (!selectedGoal || !depositAmount || Number(depositAmount) <= 0) {
      alert('Masukkan nominal setoran yang valid!');
      return;
    }

    const amount = Number(depositAmount);
    const targetWallet = wallets.find(w => w.name === depositWallet) || wallets[0];

    if (targetWallet && Number(targetWallet.balance) < amount) {
      triggerConfirm({
        title: 'Saldo Tidak Mencukupi!',
        message: `Saldo dompet "${targetWallet.name}" (${formatRupiah(targetWallet.balance)}) tidak mencukupi untuk setor tabungan sebesar ${formatRupiah(amount)}.`,
        type: 'danger',
        confirmText: 'Mengerti',
        onConfirm: () => {}
      });
      return;
    }

    triggerConfirm({
      title: 'Konfirmasi Setor Tabungan',
      message: `Apakah Anda yakin ingin menyetor ${formatRupiah(amount)} dari dompet "${targetWallet.name}" ke target "${selectedGoal.title}"? Saldo dompet akan otomatis terpotong.`,
      type: 'info',
      confirmText: 'Ya, Setor Sekarang',
      onConfirm: async () => {
        setIsDepositGoalModalOpen(false);
        setIsSavingData(true);
        setSavingActionMessage(`Menyetor Tabungan "${selectedGoal.title}"...`);
        try {
          const startTime = Date.now();
          // 1. Update Goal Progress on API
          const newCurrent = Number(selectedGoal.current) + amount;
          await fetch(`/api/goals/${selectedGoal.id}/update`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            },
            body: JSON.stringify({ current: newCurrent })
          });

          // 2. Create Transaction (Pengeluaran / Setoran)
          await fetch('/api/transactions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            },
            body: JSON.stringify({
              title: `Setoran Target: ${selectedGoal.title}`,
              amount: amount,
              type: 'expense',
              category: 'Investasi (Bibit)',
              wallet: targetWallet.name,
              date: getTodayDateString(),
              icon: 'piggy'
            })
          });

          const elapsedTime = Date.now() - startTime;
          if (elapsedTime < 700) {
            await new Promise(resolve => setTimeout(resolve, 700 - elapsedTime));
          }

          // 3. Refresh Data & Show Toast
          await fetchFinancialData();
          showSuccessToast(`Setoran ${formatRupiah(amount)} ke target "${selectedGoal.title}" Berhasil!`);

        } catch (err) {
          console.error(err);
        } finally {
          setIsSavingData(false);
          setDepositAmount('');
        }
      }
    });
  };

  const handleDeleteGoal = (goalId, goalTitle) => {
    triggerConfirm({
      title: 'Hapus Target Tabungan?',
      message: `Apakah Anda yakin ingin menghapus target tabungan "${goalTitle}"?`,
      type: 'danger',
      confirmText: 'Ya, Hapus Target',
      onConfirm: async () => {
        setIsSavingData(true);
        setSavingActionMessage(`Menghapus Target "${goalTitle}"...`);
        try {
          const startTime = Date.now();
          await fetch(`/api/goals/${goalId}/delete`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            },
            body: JSON.stringify({})
          });
          setGoals(prev => prev.filter(g => String(g.id) !== String(goalId)));
          const elapsedTime = Date.now() - startTime;
          if (elapsedTime < 700) {
            await new Promise(resolve => setTimeout(resolve, 700 - elapsedTime));
          }
          await fetchFinancialData();
          showSuccessToast(`Target "${goalTitle}" Berhasil Dihapus!`);
        } catch (err) {
          console.error(err);
        } finally {
          setIsSavingData(false);
        }
      }
    });
  };

  const handleAddGoal = (e) => {
    e.preventDefault();
    if (!newGoalTitle.trim() || !newGoalTarget || Number(newGoalTarget) <= 0) {
      alert('Masukkan judul target dan nominal target yang valid!');
      return;
    }

    const title = newGoalTitle.trim();
    const target = Number(newGoalTarget);
    const current = Number(newGoalCurrent) || 0;

    triggerConfirm({
      title: 'Simpan Target Tabungan?',
      message: `Apakah Anda yakin ingin membuat target tabungan "${title}" sebesar ${formatRupiah(target)}?`,
      type: 'info',
      confirmText: 'Ya, Simpan Target',
      onConfirm: async () => {
        setIsSavingData(true);
        setSavingActionMessage('Menyimpan Target Tabungan Baru...');
        try {
          const res = await fetch('/api/goals', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            },
            body: JSON.stringify({
              title,
              target,
              current,
              category: newGoalCategory
            })
          });
          const data = await res.json();
          if (data.success) {
            await fetchFinancialData();
            showSuccessToast(`Target "${title}" Berhasil Disimpan!`);
          }
        } catch (err) {
          console.error(err);
        } finally {
          setIsSavingData(false);
        }

        setNewGoalTitle('');
        setNewGoalTarget('');
        setNewGoalCurrent('');
        setIsAddGoalModalOpen(false);
      }
    });
  };

  // 12. Anggaran Bulanan & Target Tabungan History & Modal Detail State
  const [selectedBudgetMonth, setSelectedBudgetMonth] = useState('Agustus 2026');
  const [selectedBudgetFilterMonth, setSelectedBudgetFilterMonth] = useState('Agustus');
  const [selectedBudgetFilterYear, setSelectedBudgetFilterYear] = useState('2026');
  const [isDetailBudgetModalOpen, setIsDetailBudgetModalOpen] = useState(false);
  const [isGoalHistoryModalOpen, setIsGoalHistoryModalOpen] = useState(false);

  // Modal Buat Anggaran State
  const [isAddBudgetModalOpen, setIsAddBudgetModalOpen] = useState(false);
  const [newBudgetCategory, setNewBudgetCategory] = useState('Kuliner');
  const [newBudgetLimit, setNewBudgetLimit] = useState('');

  const handleAddBudget = (e) => {
    e.preventDefault();
    if (!newBudgetLimit || Number(newBudgetLimit) <= 0) {
      alert('Masukkan limit nominal anggaran yang valid!');
      return;
    }

    const limit = Number(newBudgetLimit);

    triggerConfirm({
      title: 'Simpan Anggaran Bulanan?',
      message: `Apakah Anda yakin ingin membuat anggaran untuk "${newBudgetCategory}" dengan limit ${formatRupiah(limit)}?`,
      type: 'info',
      confirmText: 'Ya, Simpan Anggaran',
      onConfirm: async () => {
        setIsSavingData(true);
        setSavingActionMessage(`Menyimpan Anggaran "${newBudgetCategory}"...`);
        try {
          const startTime = Date.now();
          const colorOptions = ['bg-amber-500', 'bg-cyan-500', 'bg-emerald-500', 'bg-rose-500', 'bg-purple-500', 'bg-indigo-500'];
          const randomColor = colorOptions[budgets.length % colorOptions.length];

          const newB = {
            id: Date.now(),
            category: newBudgetCategory,
            limit: limit,
            color: randomColor
          };

          setBudgets(prev => [...prev, newB]);

          const elapsedTime = Date.now() - startTime;
          if (elapsedTime < 700) {
            await new Promise(resolve => setTimeout(resolve, 700 - elapsedTime));
          }

          showSuccessToast(`Anggaran "${newBudgetCategory}" Berhasil Disimpan!`);
        } catch (err) {
          console.error(err);
        } finally {
          setIsSavingData(false);
          setNewBudgetLimit('');
          setIsAddBudgetModalOpen(false);
        }
      }
    });
  };

  // Calculate dynamic spent amount for each budget category from CURRENT MONTH transactions only
  const currentBudgets = budgets.map(b => {
    const spent = transactions
      .filter(t => {
        if (t.type !== 'expense' || t.category !== b.category) return false;
        const d = new Date(t.date || t.created_at || Date.now());
        const now = new Date();
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      })
      .reduce((acc, t) => acc + Number(t.amount || 0), 0);

    return {
      ...b,
      spent
    };
  });

  // Helper date checker for "Today" (Resets automatically at 00:00 midnight)
  const isTodayDate = (dateStr) => {
    if (!dateStr) return false;
    const now = new Date();
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      return d.getDate() === now.getDate() &&
             d.getMonth() === now.getMonth() &&
             d.getFullYear() === now.getFullYear();
    }
    const todayFormatted = now.toLocaleDateString('id-ID');
    return String(dateStr).trim() === todayFormatted.trim();
  };

  // Helper date checker for specific date (YYYY-MM-DD)
  const isTargetDate = (dateStr, targetYmd) => {
    if (!dateStr || !targetYmd) return false;
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}` === targetYmd;
    }
    return false;
  };

  // Calculate Total Balance, Today's Income, Today's Expense (Resets at 00:00)
  const totalBalance = wallets.reduce((acc, curr) => acc + Number(curr.balance || 0), 0);
  const totalIncome = transactions
    .filter(t => t.type === 'income' && t.category !== 'Transfer Dompet' && isTodayDate(t.date || t.created_at))
    .reduce((acc, t) => acc + Number(t.amount || 0), 0);
  const totalExpense = transactions
    .filter(t => t.type === 'expense' && t.category !== 'Transfer Dompet' && isTodayDate(t.date || t.created_at))
    .reduce((acc, t) => acc + Number(t.amount || 0), 0);

  const todayTransactions = transactions.filter(t => isTodayDate(t.date || t.created_at));

  // Toggle Dark/Light Mode
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  // 3. PWA Install Prompt & Standalone Mode Detection
  const isStandalone = typeof window !== 'undefined' && (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true ||
    document.referrer.includes('android-app://')
  );

  // Toast Notifikasi Sukses Warna Hijau
  const [toast, setToast] = useState(null); // { message: '' }
  const [isIconPickerOpen, setIsIconPickerOpen] = useState(false);

  const showSuccessToast = (msg = 'Berhasil Disimpan!') => {
    setToast({ message: msg });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Listen for PWA Install Prompt (Hide if in Standalone mode)
  useEffect(() => {
    if (isStandalone) {
      setShowInstallBanner(false);
      return;
    }

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [isStandalone]);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowInstallBanner(false);
      }
      setDeferredPrompt(null);
    } else {
      alert('Untuk menginstall di HP:\n- Android (Chrome): Klik titik tiga (⋮) > pilih "Install App" / "Tambahkan ke Layar Utama".\n- iPhone (Safari): Klik tombol Share (⬆) > pilih "Add to Home Screen".');
    }
  };

  // 🔒 Body Scroll Lock — Kunci scroll halaman saat ada modal terbuka
  useEffect(() => {
    const anyModalOpen =
      isModalOpen ||
      isWalletModalOpen ||
      isTransferModalOpen ||
      confirmModal.isOpen ||
      isDetailChartModalOpen ||
      isDetailTxModalOpen ||
      isAllWalletsModalOpen ||
      isDepositGoalModalOpen ||
      isAddGoalModalOpen ||
      isAddBudgetModalOpen ||
      isDetailBudgetModalOpen ||
      isGoalHistoryModalOpen ||
      isDailyHistoryModalOpen ||
      isProfileModalOpen ||
      isIconPickerOpen ||
      isSavingData;

    if (anyModalOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [
    isModalOpen, isWalletModalOpen, isTransferModalOpen, confirmModal.isOpen,
    isDetailChartModalOpen, isDetailTxModalOpen, isAllWalletsModalOpen,
    isDepositGoalModalOpen, isAddGoalModalOpen, isAddBudgetModalOpen,
    isDetailBudgetModalOpen, isGoalHistoryModalOpen, isDailyHistoryModalOpen,
    isProfileModalOpen, isIconPickerOpen, isSavingData
  ]);

  // Add Transaction Handler (Database Sync & Pop-Up Konfirmasi)
  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!txAmount || isNaN(txAmount) || Number(txAmount) <= 0) {
      alert('Masukkan jumlah transaksi yang valid!');
      return;
    }

    const newAmount = Number(txAmount);

    // Validate wallet selection & balance for expense
    const targetWallet = wallets.find(w => w.name === txWallet) || wallets[0];
    if (txType === 'expense' && targetWallet && targetWallet.balance < newAmount) {
      triggerConfirm({
        title: 'Saldo Tidak Mencukupi!',
        message: `Saldo pada dompet "${targetWallet.name}" (${formatRupiah(targetWallet.balance)}) tidak mencukupi untuk pengeluaran sebesar ${formatRupiah(newAmount)}. Transaksi dibatalkan.`,
        type: 'danger',
        confirmText: 'Mengerti',
        onConfirm: () => {}
      });
      return;
    }

    // Trigger Popup Konfirmasi Simpan Transaksi
    triggerConfirm({
      title: 'Simpan Transaksi?',
      message: `Apakah Anda yakin ingin menyimpan transaksi ${txType === 'income' ? 'Pemasukan' : 'Pengeluaran'} sebesar ${formatRupiah(newAmount)} ke dompet "${txWallet}"?`,
      type: 'info',
      confirmText: 'Ya, Simpan Transaksi',
      onConfirm: async () => {
        setIsSavingData(true);
        setSavingActionMessage(`Menyimpan Transaksi ${txType === 'income' ? 'Pemasukan' : 'Pengeluaran'}...`);
        try {
          const startTime = Date.now();
          const res = await fetch('/api/transactions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            },
            body: JSON.stringify({
              title: txNotes || (txType === 'income' ? 'Pemasukan Baru' : 'Pengeluaran Baru'),
              amount: newAmount,
              type: txType,
              category: txCategory,
              wallet: txWallet,
              date: txDate || getTodayDateString(),
              icon: txCategory.includes('Investasi') ? 'invest' : (txType === 'income' ? 'coins' : 'shopping')
            })
          });
          const data = await res.json();

          const elapsedTime = Date.now() - startTime;
          if (elapsedTime < 700) {
            await new Promise(resolve => setTimeout(resolve, 700 - elapsedTime));
          }

          if (data.success) {
            await fetchFinancialData();
            showSuccessToast(`Transaksi ${txType === 'income' ? 'Pemasukan' : 'Pengeluaran'} Berhasil Disimpan!`);
          } else {
            alert(data.message || 'Gagal menyimpan transaksi.');
          }
        } catch (err) {
          console.error(err);
        } finally {
          setIsSavingData(false);
          setTxAmount('');
          setTxNotes('');
          setTxDate(getTodayDateString());
          setIsModalOpen(false);
        }
      }
    });
  };

  // Handle Category Change (e.g. Bank -> Investasi)
  const handleCategoryTypeChange = (type) => {
    setNewWalletType(type);
    const availableSubs = subCategoriesMap[type] || [];
    const defaultSub = availableSubs[0] || '';
    setSelectedSubProvider(defaultSub);
    
    if (defaultSub && !defaultSub.includes('Lainnya')) {
      setNewWalletName(defaultSub);
    } else {
      setNewWalletName('');
    }

    // Set Default Icon by Category
    if (type === 'Investasi') setNewWalletIcon('🌱');
    else if (type === 'Bank') setNewWalletIcon('🏦');
    else if (type === 'E-Wallet') setNewWalletIcon('📱');
    else if (type === 'Cash') setNewWalletIcon('💵');
    else if (type === 'Kripto/Saham') setNewWalletIcon('📈');
  };

  // Handle Sub-Provider Change (e.g. Bank BCA -> Bank Mandiri)
  const handleSubProviderChange = (sub) => {
    setSelectedSubProvider(sub);
    if (sub.includes('Lainnya')) {
      setNewWalletName('');
    } else {
      setNewWalletName(sub);
    }
  };

  // Add Wallet Handler (Database Sync & Pop-Up Konfirmasi)
  const handleAddWallet = (e) => {
    e.preventDefault();
    const isCustom = selectedSubProvider.includes('Lainnya');
    const finalWalletName = isCustom ? newWalletName.trim() : selectedSubProvider;

    if (!finalWalletName) {
      alert('Tuliskan nama dompet kustom Anda!');
      return;
    }

    const initBalance = Number(newWalletBalance) || 0;

    triggerConfirm({
      title: 'Simpan Dompet Baru?',
      message: `Apakah Anda yakin ingin menambahkan dompet "${finalWalletName}" dengan saldo awal ${formatRupiah(initBalance)}?`,
      type: 'info',
      confirmText: 'Ya, Simpan Dompet',
      onConfirm: async () => {
        setIsSavingData(true);
        setSavingActionMessage(`Menyimpan Dompet "${finalWalletName}"...`);

        let colorGradient = 'from-blue-600 to-indigo-700';
        let iconPreset = newWalletIcon;

        if (newWalletType === 'Investasi') {
          colorGradient = 'from-emerald-600 to-teal-800';
          if (newWalletIcon === 'landmark') iconPreset = 'invest';
        } else if (newWalletType === 'E-Wallet') {
          colorGradient = 'from-sky-500 to-blue-600';
          if (newWalletIcon === 'landmark') iconPreset = 'phone';
        } else if (newWalletType === 'Cash') {
          colorGradient = 'from-amber-600 to-orange-700';
          if (newWalletIcon === 'landmark') iconPreset = 'coins';
        } else if (newWalletType === 'Kripto/Saham') {
          colorGradient = 'from-purple-600 to-pink-700';
          if (newWalletIcon === 'landmark') iconPreset = 'invest';
        }

        try {
          const startTime = Date.now();
          const res = await fetch('/api/wallets', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            },
            body: JSON.stringify({
              name: finalWalletName,
              type: newWalletType,
              balance: initBalance,
              icon: iconPreset,
              color: colorGradient
            })
          });
          const data = await res.json();

          const elapsedTime = Date.now() - startTime;
          if (elapsedTime < 700) {
            await new Promise(resolve => setTimeout(resolve, 700 - elapsedTime));
          }

          if (data.success) {
            await fetchFinancialData();
            showSuccessToast(`Dompet "${finalWalletName}" Berhasil Disimpan!`);
          }
        } catch (err) {
          console.error(err);
        } finally {
          setIsSavingData(false);
          setNewWalletName('');
          setNewWalletBalance('');
          setIsWalletModalOpen(false);
        }
      }
    });
  };

  // Delete Wallet Handler (Database Sync & Loading Toast)
  const handleDeleteWallet = (walletId, walletName) => {
    triggerConfirm({
      title: 'Hapus Dompet?',
      message: `Apakah Anda yakin ingin menghapus dompet "${walletName}"? Saldo dompet ini tidak akan dapat diakses lagi.`,
      type: 'danger',
      confirmText: 'Ya, Hapus Dompet',
      onConfirm: async () => {
        setIsSavingData(true);
        setSavingActionMessage(`Menghapus Dompet "${walletName}"...`);
        try {
          const startTime = Date.now();
          await fetch(`/api/wallets/${walletId}/delete`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            },
            body: JSON.stringify({})
          });
          const elapsedTime = Date.now() - startTime;
          if (elapsedTime < 700) {
            await new Promise(resolve => setTimeout(resolve, 700 - elapsedTime));
          }
          await fetchFinancialData();
          showSuccessToast(`Dompet "${walletName}" Berhasil Dihapus!`);
        } catch (err) {
          console.error(err);
        } finally {
          setIsSavingData(false);
        }
      }
    });
  };

  // Delete Transaction Handler (Database Sync & Loading Toast)
  const handleDeleteTransaction = (txId, txTitle) => {
    triggerConfirm({
      title: 'Hapus Transaksi?',
      message: `Apakah Anda yakin ingin menghapus transaksi "${txTitle}"?`,
      type: 'danger',
      confirmText: 'Ya, Hapus',
      onConfirm: async () => {
        setIsSavingData(true);
        setSavingActionMessage(`Menghapus Transaksi "${txTitle}"...`);
        try {
          const startTime = Date.now();
          await fetch(`/api/transactions/${txId}/delete`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            },
            body: JSON.stringify({})
          });
          const elapsedTime = Date.now() - startTime;
          if (elapsedTime < 700) {
            await new Promise(resolve => setTimeout(resolve, 700 - elapsedTime));
          }
          await fetchFinancialData();
          showSuccessToast(`Transaksi "${txTitle}" Berhasil Dihapus!`);
        } catch (err) {
          console.error(err);
        } finally {
          setIsSavingData(false);
        }
      }
    });
  };

  // Filter transactions
  const filteredTransactions = transactions.filter(t => {
    const matchType = filterType === 'all' ? true : t.type === filterType;
    const matchCat = filterCategory === 'all' ? true : t.category === filterCategory;
    return matchType && matchCat;
  });

  // Helper format currency IDR
  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(number);
  };

  // Render Loading Screen
  if (isAppLoading) {
    return <LoadingScreen />;
  }

  // Render Auth Screen (Login / Register) if user is not authenticated
  if (!user) {
    return (
      <AuthScreen
        onAuthSuccess={(usr) => {
          setUser(usr);
          fetchFinancialData();
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 animate-page-enter transition-colors duration-300">

      {/* Top Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/80 border-b border-slate-800 transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                MoneyManager
              </h1>
              <p className="text-xs text-slate-400">Personal Finance Tracker</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Install PWA Button */}
            <button
              onClick={handleInstallClick}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition-all active:scale-95"
              title="Download / Install Aplikasi ke HP"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Install App</span>
            </button>

            {/* User Profile Button */}
            <button
              onClick={() => setIsProfileModalOpen(true)}
              className="flex items-center gap-2 p-1.5 pr-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 hover:bg-slate-800 transition-all active:scale-95 shadow-md"
              title="Buka Profil Pengguna"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center font-extrabold text-xs text-white shadow overflow-hidden">
                {userAvatar && userAvatar.startsWith('data:image') ? (
                  <img src={userAvatar} alt="Foto Profil" className="w-full h-full object-cover" />
                ) : userAvatar ? (
                  <span className="text-sm">{userAvatar}</span>
                ) : (
                  <span>{user?.name ? user.name.charAt(0).toUpperCase() : 'U'}</span>
                )}
              </div>
              <span className="text-xs font-semibold max-w-[100px] truncate hidden sm:inline">
                {user?.name || user?.username || 'Profil'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 pb-24 sm:pb-12">

        {/* PWA Install Banner Notice (if available) */}
        {showInstallBanner && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-900/60 to-purple-900/60 border border-indigo-500/30 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Smartphone className="w-6 h-6 text-indigo-400 shrink-0" />
              <div>
                <h4 className="text-sm font-semibold">Install Aplikasi MoneyManager</h4>
                <p className="text-xs text-slate-300">Akses cepat langsung dari layar utama HP Anda!</p>
              </div>
            </div>
            <button
              onClick={handleInstallClick}
              className="px-4 py-2 text-xs font-bold bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl shadow-lg shrink-0"
            >
              Install Sekarang
            </button>
          </div>
        )}

        {/* Total Balance Card */}
        <div className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 border ${isDarkMode ? 'border-slate-800' : 'border-indigo-200'} shadow-2xl space-y-4`}>
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none"></div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                <span>Total Saldo Keseluruhan</span>
                <button
                  onClick={() => setShowBalance(!showBalance)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2">
                {showBalance ? formatRupiah(totalBalance) : '••••••••••••'}
              </div>
            </div>

            {/* Income & Expense Summary Pills (Hari Ini - Reset 00:00) */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl bg-slate-950/40 backdrop-blur-md border border-emerald-500/20">
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                  <ArrowUpRight className="w-3.5 h-3.5" /> Pemasukan Hari Ini
                </div>
                <div className="text-sm font-semibold text-emerald-400 mt-0.5">
                  {formatRupiah(totalIncome)}
                </div>
              </div>

              <div className="flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl bg-slate-950/40 backdrop-blur-md border border-rose-500/20">
                <div className="flex items-center gap-1.5 text-xs text-rose-400 font-medium">
                  <ArrowDownLeft className="w-3.5 h-3.5" /> Pengeluaran Hari Ini
                </div>
                <div className="text-sm font-semibold text-rose-400 mt-0.5">
                  {formatRupiah(totalExpense)}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons - 4 Tombol Vertikal pada Card Utama Total Saldo Keseluruhan */}
          <div className="space-y-2.5 pt-3 border-t border-slate-800/80">
            {/* 1. Tombol Pemasukan */}
            <button
              type="button"
              onClick={() => { setTxType('income'); setIsModalOpen(true); }}
              className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-950/40 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Pemasukan</span>
            </button>

            {/* 2. Tombol Pengeluaran */}
            <button
              type="button"
              onClick={() => { setTxType('expense'); setIsModalOpen(true); }}
              className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-rose-950/40 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Minus className="w-4 h-4 stroke-[2.5]" />
              <span>Pengeluaran</span>
            </button>

            {/* 3. Tombol Transfer Antar Dompet */}
            <button
              type="button"
              onClick={() => {
                if (wallets.length >= 2) {
                  setTransferFromWallet(wallets[0]?.name || '');
                  setTransferToWallet(wallets[1]?.name || '');
                }
                setIsTransferModalOpen(true);
              }}
              className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-950/40 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              <span>Transfer Antar Dompet</span>
            </button>

            {/* 4. Tombol Riwayat Transaksi Harian (Filter Kalender) */}
            <button
              type="button"
              onClick={() => setIsDailyHistoryModalOpen(true)}
              className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-slate-950/70 hover:bg-indigo-950/90 border border-indigo-500/40 text-indigo-300 hover:text-white font-bold text-xs sm:text-sm transition-all active:scale-95 flex items-center justify-center gap-2 shadow-md"
              title="Buka riwayat transaksi harian dan filter tanggal"
            >
              <Calendar className="w-4 h-4 text-indigo-400" />
              <span>Riwayat Transaksi Harian</span>
            </button>
          </div>
        </div>

        {/* Section Fitur Baru: Transaksi Hari Ini (Looping Auto-Scroll Ticker Max 3 Baris) */}
        <section className={`p-4 sm:p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} shadow-lg space-y-3`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                <ListFilter className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
                <span>Transaksi Hari Ini</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-semibold">
                  {todayTransactions.length}
                </span>
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setIsDetailTxModalOpen(true)}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
            >
              <span>Lihat Semua</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {todayTransactions.length === 0 ? (
            <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/60 text-center">
              <p className="text-xs text-slate-400 font-medium">Belum ada transaksi pengeluaran / pemasukan hari ini.</p>
            </div>
          ) : (
            <div className="relative h-[168px] overflow-hidden rounded-xl bg-slate-950/50 border border-slate-800/80 p-2 group">
              <div className={`space-y-2 ${todayTransactions.length > 3 ? 'animate-ticker-loop group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused] [animation-play-state:running]' : ''}`}>
                {/* Duplikasi array jika > 3 agar loop berjalan seamless */}
                {(todayTransactions.length > 3 ? [...todayTransactions, ...todayTransactions] : todayTransactions).map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className={`p-2.5 rounded-xl border ${
                      isDarkMode ? 'bg-slate-900/80 border-slate-800/80' : 'bg-white border-slate-200'
                    } flex items-center justify-between gap-3 shadow-sm h-12`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm shrink-0">
                        {renderDynamicIcon(item.icon, "w-4 h-4")}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-xs truncate max-w-[160px] sm:max-w-[240px]">
                          {item.title}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {item.category} • {item.wallet}
                        </div>
                      </div>
                    </div>

                    <div className={`font-bold text-xs shrink-0 ${item.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {item.type === 'income' ? '+' : '-'} {formatRupiah(item.amount)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Section: Multi-Dompet / Accounts (Dibatasi 3 Dompet di depan + Tombol Intip Semua & Intip Per Dompet) */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg sm:text-xl tracking-tight flex items-center gap-2">
                Dompet Saya
                {/* Tombol Intip Mewakili Semuanya */}
                <button
                  type="button"
                  onClick={() => setShowAllWalletsBalance(!showAllWalletsBalance)}
                  className="p-1.5 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-white transition-colors"
                  title={showAllWalletsBalance ? 'Sembunyikan semua saldo dompet' : 'Tampilkan semua saldo dompet'}
                >
                  {showAllWalletsBalance ? <EyeOff className="w-4 h-4 text-indigo-400" /> : <Eye className="w-4 h-4 text-slate-400" />}
                </button>
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Tombol Seluruh Dompet (Jika > 3 dompet) */}
              {wallets.length > 3 && (
                <button
                  type="button"
                  onClick={() => setIsAllWalletsModalOpen(true)}
                  className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-indigo-400 font-semibold text-xs transition-all active:scale-95 flex items-center gap-1.5"
                >
                  <span>Seluruh Dompet ({wallets.length})</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}

              {/* Tombol Tambah Dompet */}
              <button
                type="button"
                onClick={() => setIsWalletModalOpen(true)}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm shadow-md shadow-indigo-900/30 transition-all flex items-center justify-center gap-1.5 shrink-0 active:scale-95"
              >
                <Plus className="w-4 h-4" /> Tambah Dompet
              </button>
            </div>
          </div>

          {/* Grid Dompet (Jika kosong, tampilkan Empty State Card) */}
          {wallets.length === 0 ? (
            <div className={`p-8 rounded-2xl border-2 border-dashed ${isDarkMode ? 'bg-slate-900/40 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-300 text-slate-600'} text-center space-y-2`}>
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h4 className={`font-bold text-sm sm:text-base ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                  Anda belum memiliki dompet & tabungan
                </h4>
                <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                  Tambahkan dompet pertama Anda (Bank, E-Wallet, Cash, atau Tabungan) untuk mulai mencatat keuangan secara teratur.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {wallets.slice(0, 3).map((wallet) => (
              <div
                key={wallet.id}
                className={`p-5 rounded-2xl bg-gradient-to-br ${wallet.color} text-white shadow-xl relative overflow-hidden transition-all hover:-translate-y-1 group`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{wallet.icon}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs bg-white/20 px-2.5 py-1 rounded-full font-medium backdrop-blur-md">
                      {wallet.type}
                    </span>

                    {/* Tombol Intip Masing-masing Dompet */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleIndividualWalletBalance(wallet.id);
                      }}
                      className="p-1 rounded-full bg-black/20 hover:bg-black/40 text-white/80 hover:text-white transition-all backdrop-blur-md"
                      title="Intip saldo dompet ini"
                    >
                      {isWalletBalanceVisible(wallet.id) ? <EyeOff className="w-3.5 h-3.5 text-indigo-200" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>

                    {/* Tombol Hapus Dompet */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteWallet(wallet.id, wallet.name);
                      }}
                      className="p-1 rounded-full bg-black/20 hover:bg-rose-600 text-white/80 hover:text-white transition-all backdrop-blur-md"
                      title={`Hapus dompet ${wallet.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="text-xs text-white/80 font-medium">{wallet.name}</div>
                  <div className="text-xl font-bold mt-1">
                    {isWalletBalanceVisible(wallet.id) ? formatRupiah(wallet.balance) : '••••••••'}
                  </div>
              </div>
            </div>
          ))}
        </div>
      )}
        </section>

        {/* Section Grid: Budgeting & Saving Goals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Budgeting Progress */}
          <section className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} shadow-lg space-y-4`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <PieChart className="w-5 h-5 text-amber-400 shrink-0" />
                <h3 className={`font-bold text-base sm:text-lg tracking-tight flex items-center gap-2 ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                  <span>Anggaran Bulanan</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Bulan Ini
                  </span>
                </h3>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsAddBudgetModalOpen(true)}
                  className="px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1 transition-all active:scale-95 shadow-md shadow-indigo-900/30"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Buat Anggaran</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsDetailBudgetModalOpen(true)}
                  className="px-2.5 py-1.5 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/60 text-indigo-400 border border-indigo-800/40 text-xs font-semibold flex items-center gap-1 transition-all active:scale-95"
                >
                  <span>Detail / Riwayat</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {currentBudgets.length === 0 ? (
                <div className="text-center py-6 px-4 rounded-2xl bg-slate-950/40 border border-slate-800/60 space-y-2">
                  <PieChart className="w-10 h-10 text-amber-400/40 mx-auto" />
                  <div>
                    <p className="text-xs text-slate-300 font-semibold">Belum Ada Anggaran Bulanan</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Tentukan batas pengeluaran bulanan Anda agar keuangan lebih teratur.</p>
                  </div>
                </div>
              ) : (
                currentBudgets.slice(0, 5).map((b, idx) => {
                  const percent = Math.min(Math.round((b.spent / b.limit) * 100), 100);
                  return (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <span>{b.category}</span>
                        <span className="text-slate-400">
                          {formatRupiah(b.spent)} / <span className="text-slate-300 font-semibold">{formatRupiah(b.limit)}</span>
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${b.color}`}
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          {/* Saving Goals */}
          <section className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} shadow-lg`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400 shrink-0" />
                <h3 className="font-bold text-base sm:text-lg tracking-tight">
                  Target Tabungan & Investasi
                </h3>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsAddGoalModalOpen(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-900/30 transition-all flex items-center justify-center gap-1 shrink-0 active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" /> Buat Target
                </button>

                <button
                  type="button"
                  onClick={() => setIsGoalHistoryModalOpen(true)}
                  className="px-2.5 py-1.5 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/60 text-indigo-400 border border-indigo-800/40 text-xs font-semibold flex items-center gap-1 transition-all active:scale-95 shrink-0"
                >
                  <span>Detail / Riwayat</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {(() => {
                const activeProgressGoals = goals.filter(g => Number(g.current || 0) < Number(g.target || 1));

                if (activeProgressGoals.length === 0) {
                  return (
                    <div className="text-center py-7 px-4 rounded-2xl bg-slate-950/40 border border-slate-800/60 space-y-2.5 relative overflow-hidden">
                      {/* Subtle Background Icon Illustration */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.05] text-indigo-400">
                        <Target className="w-32 h-32" />
                      </div>

                      <div className="relative z-10 space-y-2">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto shadow-inner">
                          <Target className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-slate-200">
                            {goals.length === 0 ? 'Belum ada target tabungan & investasi' : 'Seluruh target telah 100% terkumpul! 🏆'}
                          </h4>
                          <p className="text-[11px] text-slate-400 max-w-xs mx-auto mt-0.5 leading-relaxed">
                            {goals.length === 0
                              ? 'Mulai buat target impianmu (seperti dana darurat, gadget, kendaraan, atau liburan) untuk menabung lebih terencana!'
                              : 'Semua target impian Anda telah berhasil tercapai. Buka Detail / Riwayat untuk melihat seluruh arsip target.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                }

                return activeProgressGoals.slice(0, 3).map((g) => {
                  const percent = Math.min(Math.round((g.current / g.target) * 100), 100);
                  return (
                    <div key={g.id} className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-2.5 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-white">{g.title}</span>
                        <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                          {percent}%
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${g.color || 'bg-emerald-500'}`}
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
                        <span>Terkumpul: <strong className="text-emerald-400">{formatRupiah(g.current)}</strong></span>
                        <span>Target: <strong className="text-slate-200">{formatRupiah(g.target)}</strong></span>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 mt-1">
                        <button
                          type="button"
                          onClick={() => handleOpenDepositModal(g)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-950/40 transition-all active:scale-95"
                        >
                          <Plus className="w-3.5 h-3.5" /> Setor Tabungan
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteGoal(g.id, g.title);
                          }}
                          className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 active:scale-95 transition-all cursor-pointer"
                          title="Hapus target ini"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </section>

        </div>

        {/* Section: Grafik Pengeluaran & Perbandingan Pemasukan */}
        <section className={`p-5 sm:p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} shadow-lg space-y-5`}>
          
          {/* Header & Controls */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3 border-b pb-3 border-slate-800/80">
              <div>
                <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-rose-400" /> Grafik Pengeluaran
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Tren pengeluaran {chartTimeframe === 'hari' ? 'harian (7 hari)' : chartTimeframe === '1bulan' ? 'mingguan (1 bulan)' : chartTimeframe === '6bulan' ? '6 bulan' : chartTimeframe === '1tahun' ? '12 bulan' : '3 tahun'}
                </p>
              </div>

              {/* Tombol Detail Dipojok Kanan Atas */}
              <button
                type="button"
                onClick={() => setIsDetailChartModalOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/60 text-indigo-400 border border-indigo-800/40 text-xs font-semibold flex items-center gap-1 transition-all active:scale-95 shrink-0"
              >
                <span>Detail</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              {/* Compare Button */}
              <button
                type="button"
                onClick={() => setShowIncomeCompare(!showIncomeCompare)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  showIncomeCompare
                    ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/50 shadow-md shadow-emerald-950/30'
                    : isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200' : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Bandingkan Pemasukan</span>
                {showIncomeCompare && <Check className="w-3.5 h-3.5 text-emerald-400" />}
              </button>

              {/* Timeframe Filter Buttons */}
              <div className={`flex flex-wrap items-center gap-1 p-1 rounded-xl border text-xs ${
                isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}>
                {[
                  { id: 'hari', label: 'Hari' },
                  { id: '1bulan', label: '1 Bulan' },
                  { id: '6bulan', label: '6 Bulan' },
                  { id: '1tahun', label: '1 Tahun' },
                  { id: '3tahun', label: '3 Tahun' }
                ].map((tf) => (
                  <button
                    key={tf.id}
                    onClick={() => { setChartTimeframe(tf.id); setHoveredIndex(null); }}
                    className={`px-2.5 py-1 rounded-lg transition-all font-medium ${
                      chartTimeframe === tf.id
                        ? 'bg-rose-600 text-white font-semibold shadow'
                        : isDarkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tf.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chart Display Area */}
          <div className="relative pt-4 pb-2">
            
            {/* Hover Tooltip display */}
            {hoveredIndex !== null && currentChartData.labels[hoveredIndex] && (
              <div className="absolute top-0 right-0 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs shadow-xl flex items-center gap-3 animate-fade-in z-10">
                <span className="font-bold text-slate-300">{currentChartData.labels[hoveredIndex]}</span>
                <span className="text-rose-400 font-semibold">
                  Keluar: {formatRupiah(currentChartData.expenses[hoveredIndex])}
                </span>
                {showIncomeCompare && (
                  <span className="text-emerald-400 font-semibold">
                    Masuk: {formatRupiah(currentChartData.income[hoveredIndex])}
                  </span>
                )}
              </div>
            )}

            {/* Interactive SVG Line Chart */}
            <div className="relative w-full h-56 sm:h-64 pt-6 pb-2">
              {(() => {
                const labels = currentChartData.labels;
                const expData = currentChartData.expenses;
                const incData = currentChartData.income;
                const count = labels.length;

                const maxVal = Math.max(
                  ...expData,
                  ...(showIncomeCompare ? incData : [0])
                ) || 1;

                // SVG dimensions & padding (Full Width on Desktop)
                const width = 800;
                const height = 200;
                const padX = 12;
                const padY = 20;
                const usableW = width - padX * 2;
                const usableH = height - padY * 2;

                // Compute point coordinates
                const getPoints = (data) => data.map((val, idx) => {
                  const x = padX + (count === 1 ? usableW / 2 : (idx / (count - 1)) * usableW);
                  const y = height - padY - (maxVal > 0 ? (val / maxVal) * usableH : 0);
                  return { x, y, val };
                });

                const expPoints = getPoints(expData);
                const incPoints = getPoints(incData);

                // Smooth Path / Line builder
                const buildPath = (pts) => {
                  return pts.reduce((acc, pt, i) => {
                    return i === 0 ? `M ${pt.x},${pt.y}` : `${acc} L ${pt.x},${pt.y}`;
                  }, '');
                };

                const expLinePath = buildPath(expPoints);
                const expAreaPath = `${expLinePath} L ${expPoints[count - 1].x},${height - padY} L ${expPoints[0].x},${height - padY} Z`;

                const incLinePath = buildPath(incPoints);
                const incAreaPath = `${incLinePath} L ${incPoints[count - 1].x},${height - padY} L ${incPoints[0].x},${height - padY} Z`;

                return (
                  <div className="w-full h-full flex flex-col justify-between">
                    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44 sm:h-52 overflow-visible">
                      <defs>
                        {/* Expense Gradient Fill (Rose) */}
                        <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.0" />
                        </linearGradient>

                        {/* Income Gradient Fill (Emerald) */}
                        <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Horizontal Gridlines */}
                      {[0, 0.33, 0.66, 1].map((ratio, i) => {
                        const gridY = padY + ratio * usableH;
                        return (
                          <line
                            key={i}
                            x1={padX}
                            y1={gridY}
                            x2={width - padX}
                            y2={gridY}
                            stroke={isDarkMode ? '#334155' : '#e2e8f0'}
                            strokeWidth="1"
                            strokeDasharray="4 4"
                          />
                        );
                      })}

                      {/* Income Area & Line (Appears when compare enabled) */}
                      {showIncomeCompare && (
                        <>
                          <path d={incAreaPath} fill="url(#incomeGradient)" />
                          <path
                            d={incLinePath}
                            fill="none"
                            stroke="#10b981"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {incPoints.map((pt, idx) => (
                            <circle
                              key={`inc-pt-${idx}`}
                              cx={pt.x}
                              cy={pt.y}
                              r={hoveredIndex === idx ? 6 : 4}
                              fill="#10b981"
                              stroke="#022c22"
                              strokeWidth="2"
                              className="transition-all duration-200"
                            />
                          ))}
                        </>
                      )}

                      {/* Expense Area & Line (Default) */}
                      <path d={expAreaPath} fill="url(#expenseGradient)" />
                      <path
                        d={expLinePath}
                        fill="none"
                        stroke="#f43f5e"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {expPoints.map((pt, idx) => (
                        <circle
                          key={`exp-pt-${idx}`}
                          cx={pt.x}
                          cy={pt.y}
                          r={hoveredIndex === idx ? 6 : 4}
                          fill="#f43f5e"
                          stroke="#4c0519"
                          strokeWidth="2"
                          className="transition-all duration-200"
                        />
                      ))}

                      {/* Vertical Hover Tracking Line & Transparent Hit Targets */}
                      {expPoints.map((pt, idx) => (
                        <g key={`target-${idx}`}>
                          {hoveredIndex === idx && (
                            <line
                              x1={pt.x}
                              y1={padY}
                              x2={pt.x}
                              y2={height - padY}
                              stroke="#64748b"
                              strokeWidth="1.5"
                              strokeDasharray="3 3"
                            />
                          )}
                          <rect
                            x={pt.x - usableW / (count * 2)}
                            y={0}
                            width={usableW / count}
                            height={height}
                            fill="transparent"
                            className="cursor-pointer"
                            onMouseEnter={() => setHoveredIndex(idx)}
                            onMouseLeave={() => setHoveredIndex(null)}
                          />
                        </g>
                      ))}
                    </svg>

                    {/* X-Axis Labels */}
                    <div className="flex items-center justify-between px-6 pt-1 text-[11px] border-t border-slate-800">
                      {labels.map((lbl, idx) => (
                        <span
                          key={idx}
                          onMouseEnter={() => setHoveredIndex(idx)}
                          onMouseLeave={() => setHoveredIndex(null)}
                          className={`cursor-pointer transition-colors font-medium ${
                            hoveredIndex === idx ? 'text-white font-bold' : 'text-slate-400'
                          }`}
                        >
                          {lbl}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Chart Legend & Summary */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs pt-3 gap-2 text-slate-400">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-rose-500"></div>
                  <span className="font-semibold text-slate-300">Pengeluaran</span>
                </div>
                {showIncomeCompare && (
                  <div className="flex items-center gap-1.5 animate-fade-in">
                    <div className="w-3 h-3 rounded bg-emerald-500"></div>
                    <span className="font-semibold text-slate-300">Pemasukan</span>
                  </div>
                )}
              </div>

              <div className="text-[11px]">
                Total Pengeluaran Periode Ini: <span className="font-bold text-rose-400">{formatRupiah(currentChartData.expenses.reduce((a, b) => a + b, 0))}</span>
              </div>
            </div>

          </div>
        </section>

        {/* Section: Transaksi Terakhir (Dibatasi 5 Riwayat Terbaru) */}
        <section className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} shadow-lg space-y-4`}>
          
          <div className="flex items-center justify-between gap-3 border-b pb-3 border-slate-800/80">
            <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-400" /> Riwayat Transaksi
            </h3>

            {/* Tombol Detail Dipojok Kanan Atas */}
            <button
              onClick={() => setIsDetailTxModalOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/60 text-indigo-400 border border-indigo-800/40 text-xs font-semibold flex items-center gap-1 transition-all active:scale-95 shrink-0"
            >
              <span>Detail</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Controls: Filter Tabs & Filter Kategori */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Filter Tabs Centered & Presisi Equal-Width */}
            <div className={`flex items-center justify-center w-full sm:w-auto p-1 rounded-xl border text-xs ${
              isDarkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}>
              <button
                onClick={() => setFilterType('all')}
                className={`px-4 py-1.5 rounded-lg text-center font-medium transition-all ${
                  filterType === 'all'
                    ? 'bg-indigo-600 text-white font-semibold shadow-md'
                    : isDarkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Semua
              </button>
              <button
                onClick={() => setFilterType('income')}
                className={`px-4 py-1.5 rounded-lg text-center font-medium transition-all ${
                  filterType === 'income'
                    ? 'bg-emerald-600 text-white font-semibold shadow-md'
                    : isDarkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Pemasukan
              </button>
              <button
                onClick={() => setFilterType('expense')}
                className={`px-4 py-1.5 rounded-lg text-center font-medium transition-all ${
                  filterType === 'expense'
                    ? 'bg-rose-600 text-white font-semibold shadow-md'
                    : isDarkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Pengeluaran
              </button>
            </div>

            {/* Filter Kategori Dropdown (Modern & Presisi) */}
            <div className="w-full sm:w-56">
              <CustomSelect
                value={filterCategory}
                onChange={(val) => setFilterCategory(val)}
                isDarkMode={isDarkMode}
                options={[
                  { value: 'all', label: '🔍 Semua Kategori' },
                  ...Array.from(new Set(transactions.map(t => t.category))).map(cat => ({
                    value: cat,
                    label: cat
                  }))
                ]}
              />
            </div>
          </div>

          {/* Transactions List (Dibatasi 5 Terbaru) */}
          <div className="space-y-2.5">
            {filteredTransactions.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-sm">
                Belum ada transaksi pada filter ini.
              </div>
            ) : (
              filteredTransactions.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className={`p-3.5 sm:p-4 rounded-2xl border ${
                    isDarkMode
                      ? 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-800/50'
                      : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'
                  } flex items-center justify-between gap-3 transition-all`}
                >
                  {/* Left Icon */}
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-lg shrink-0 ${
                    isDarkMode ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-400' : 'bg-indigo-50 border border-indigo-100 text-indigo-600'
                  }`}>
                    {renderDynamicIcon(item.icon, "w-5 h-5")}
                  </div>

                  {/* Middle Details (Title, Category Badge, Wallet, Date) */}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h4 className={`font-semibold text-xs sm:text-sm truncate ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                        {item.title}
                      </h4>
                      <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] font-semibold whitespace-nowrap shrink-0">
                        {item.category}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-400 flex items-center gap-1.5 truncate">
                      <span className="truncate">{item.wallet}</span>
                      <span>•</span>
                      <span className="shrink-0">{item.date}</span>
                    </div>
                  </div>

                  {/* Right Nominal & Trash */}
                  <div className="flex items-center gap-2 shrink-0 text-right">
                    <div className={`font-bold text-xs sm:text-sm whitespace-nowrap ${item.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {item.type === 'income' ? '+' : '-'} {formatRupiah(item.amount)}
                    </div>
                    <button
                      onClick={() => handleDeleteTransaction(item.id, item.title)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                      title="Hapus transaksi ini"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

      </main>

      {/* Modal Tambah Transaksi */}
      {isModalOpen && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setIsModalOpen(false)}></div>
          <div className={`relative z-10 w-full max-w-md max-h-[85vh] flex flex-col rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl overflow-hidden animate-modal-bounce`}>
            
            {/* HEADER - Selalu terlihat, tidak ikut scroll */}
            <div className="flex items-center justify-between border-b pb-2.5 border-slate-800 px-4 sm:px-5 pt-4 sm:pt-5 shrink-0">
              <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                {txType === 'income' ? '➕ Tambah Pemasukan' : '➖ Tambah Pengeluaran'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* BODY - Hanya bagian ini yang bisa di-scroll jika konten terlalu panjang */}
            <form onSubmit={handleAddTransaction} className="overflow-y-auto flex-1 px-4 sm:px-5 py-3 space-y-2.5">
              {/* Type Switcher */}
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs sm:text-sm font-semibold">
                <button
                  type="button"
                  onClick={() => setTxType('income')}
                  className={`py-1.5 sm:py-2 rounded-lg transition-all ${txType === 'income' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
                >
                  Pemasukan
                </button>
                <button
                  type="button"
                  onClick={() => setTxType('expense')}
                  className={`py-1.5 sm:py-2 rounded-lg transition-all ${txType === 'expense' ? 'bg-rose-600 text-white' : 'text-slate-400'}`}
                >
                  Pengeluaran
                </button>
              </div>

              {/* Amount Input with Quick Shortcuts */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-400">Jumlah Transaksi (Rp)</label>
                  <span className="text-[10px] sm:text-[11px] text-indigo-400 font-medium">Pilih shortcut nominal</span>
                </div>
                <input
                  type="number"
                  placeholder="Contoh: 50000"
                  value={txAmount}
                  onChange={(e) => setTxAmount(e.target.value)}
                  className="w-full px-3.5 py-2 sm:py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-base sm:text-lg font-bold"
                  autoFocus
                />

                {/* Shortcut Pills Container */}
                <div className="flex flex-wrap items-center gap-1 mt-2">
                  {amountShortcuts.map((sc, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAddShortcutAmount(sc.value)}
                      className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-semibold bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white border border-slate-700/80 transition-all active:scale-95 shadow-sm"
                      title={`Pilih ${formatRupiah(sc.value)}`}
                    >
                      {sc.label}
                    </button>
                  ))}

                  {/* Button / Form to create custom shortcut */}
                  {!isAddShortcutOpen ? (
                    <button
                      type="button"
                      onClick={() => setIsAddShortcutOpen(true)}
                      className="px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-indigo-950/60 text-indigo-400 border border-indigo-800/40 hover:bg-indigo-900/60 transition-all flex items-center gap-1"
                      title="Buat shortcut nominal baru"
                    >
                      <Plus className="w-3 h-3" /> Custom
                    </button>
                  ) : (
                    <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-indigo-500/50 animate-fade-in">
                      <input
                        type="number"
                        placeholder="Rp"
                        value={newShortcutVal}
                        onChange={(e) => setNewShortcutVal(e.target.value)}
                        className="w-24 sm:w-28 px-2 py-0.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={handleCreateCustomShortcut}
                        className="px-2 py-0.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs transition-all"
                      >
                        OK
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsAddShortcutOpen(false)}
                        className="p-0.5 text-slate-400 hover:text-white"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Kategori Transaksi</label>
                <CustomSelect
                  value={txCategory}
                  onChange={(val) => setTxCategory(val)}
                  isDarkMode={isDarkMode}
                  options={
                    txType === 'expense'
                      ? [
                          { value: 'Kuliner', label: '🍔 Kuliner / Makanan' },
                          { value: 'Transportasi', label: '🚗 Transportasi' },
                          { value: 'Investasi (Bibit)', label: '🌱 Investasi Bibit' },
                          { value: 'Tagihan', label: '🧾 Tagihan & Utilities' },
                          { value: 'Belanja', label: '🛍️ Belanja Harian' },
                          { value: 'Hiburan', label: '🎬 Hiburan & Lifestyle' }
                        ]
                      : [
                          { value: 'Gaji Bulanan', label: '💰 Gaji Bulanan' },
                          { value: 'Freelance / Proyek', label: '💻 Freelance / Proyek' },
                          { value: 'Investasi (Bibit)', label: '🌱 Pencairan Bibit' },
                          { value: 'Pemasukan Lainnya', label: '💵 Pemasukan Lainnya' }
                        ]
                  }
                />
              </div>

              {/* Wallet Select (Hanya Dompet Milik Pengguna) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-400">Sumber Dompet</label>
                  <span className="text-[10px] sm:text-[11px] text-emerald-400 font-medium">Hanya dompet aktif</span>
                </div>
                <CustomSelect
                  value={txWallet}
                  onChange={(val) => setTxWallet(val)}
                  isDarkMode={isDarkMode}
                  options={wallets.map(w => ({
                    value: w.name,
                    label: `${w.icon} ${w.name} (${formatRupiah(w.balance)})`
                  }))}
                />
              </div>

              {/* Tanggal Transaksi (Default Hari Ini, Dapat Diedit Bebas) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-400">Tanggal Transaksi</label>
                  <span className="text-[10px] sm:text-[11px] text-indigo-400 font-medium">Bisa diubah jika lampau</span>
                </div>
                <input
                  type="date"
                  value={txDate}
                  onChange={(e) => setTxDate(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-xs sm:text-sm font-semibold cursor-pointer"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Catatan (Opsional)</label>
                <input
                  type="text"
                  placeholder="Contoh: Top up Bibit Reksadana"
                  value={txNotes}
                  onChange={(e) => setTxNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-xs sm:text-sm"
                />
              </div>

              {/* Submit Button (dalam form agar tombol Enter submit form) */}
              <button
                type="submit"
                className={`w-full py-2.5 rounded-xl font-bold text-white shadow-lg transition-all active:scale-[0.98] ${
                  txType === 'income' ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/30' : 'bg-rose-600 hover:bg-rose-500 shadow-rose-900/30'
                }`}
              >
                Simpan Transaksi
              </button>
            </form>
          </div>
        </ModalPortal>
      )}

      {/* Modal Tambah Dompet Baru */}
      {isWalletModalOpen && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setIsWalletModalOpen(false)}></div>
          <div className={`relative z-10 w-full max-w-md max-h-[85vh] flex flex-col rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl overflow-hidden animate-modal-bounce`}>
            
            {/* HEADER - Selalu terlihat */}
            <div className="flex items-center justify-between border-b pb-3 border-slate-800 px-4 sm:px-5 pt-4 sm:pt-5 shrink-0">
              <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                💼 Tambah Dompet / Tabungan Baru
              </h3>
              <button
                onClick={() => setIsWalletModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* BODY - Inner scrollable */}
            <form onSubmit={handleAddWallet} className="overflow-y-auto flex-1 px-4 sm:px-5 py-3 space-y-3">
              {/* Kategori / Jenis Dompet */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Kategori / Jenis Dompet</label>
                <CustomSelect
                  value={newWalletType}
                  onChange={(val) => handleCategoryTypeChange(val)}
                  isDarkMode={isDarkMode}
                  options={[
                    { value: 'Bank', label: '🏦 Rekening Bank' },
                    { value: 'E-Wallet', label: '📱 E-Wallet' },
                    { value: 'Cash', label: '💵 Uang Tunai' },
                    { value: 'Kripto/Saham', label: '📈 Kripto & Saham' }
                  ]}
                />
              </div>

              {/* Dropdown Penyedia Spesifik (BCA, Mandiri, Bibit, GoPay, dsb) */}
              <div>
                <label className="block text-xs font-semibold text-indigo-400 mb-1">
                  Pilih Bank / Aplikasi / Penyedia
                </label>
                <CustomSelect
                  value={selectedSubProvider}
                  onChange={(val) => handleSubProviderChange(val)}
                  isDarkMode={isDarkMode}
                  options={(subCategoriesMap[newWalletType] || []).map((sub) => ({
                    value: sub,
                    label: sub
                  }))}
                />
              </div>

              {/* Nama Dompet Kustom (HANYA MUNCUL jika memilih opsi yang diawali/mengandung 'Lainnya') */}
              {selectedSubProvider.includes('Lainnya') && (
                <div>
                  <label className="block text-xs font-semibold text-indigo-400 mb-1">
                    Tulis Nama Dompet / Akun Kustom
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Bank Danamon, Wise, Revolut, dll"
                    value={newWalletName}
                    onChange={(e) => setNewWalletName(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm font-semibold focus:outline-none focus:border-indigo-500 ${
                      isDarkMode ? 'bg-slate-950 border-indigo-500/50 text-white' : 'bg-slate-50 border-indigo-300 text-slate-900 placeholder:text-slate-400'
                    }`}
                    required
                    autoFocus
                  />
                </div>
              )}

              {/* Saldo Awal */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Saldo Awal (Rp)</label>
                <input
                  type="number"
                  placeholder="Contoh: 1000000"
                  value={newWalletBalance}
                  onChange={(e) => setNewWalletBalance(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${
                    isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400'
                  }`}
                />
              </div>

              {/* Icon Choice Button with Search Modal */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">Pilih Ikon Dompet (Modern Lucide Icon)</label>
                <button
                  type="button"
                  onClick={() => setIsIconPickerOpen(true)}
                  className="w-full px-4 py-2.5 rounded-xl border bg-slate-950 border-slate-800 text-white hover:border-indigo-500/50 transition-all flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
                      {renderDynamicIcon(newWalletIcon, "w-4 h-4")}
                    </div>
                    <span className="text-xs font-semibold">{ICON_LIST.find(i => i.id === newWalletIcon)?.name || newWalletIcon}</span>
                  </div>
                  <span className="text-xs font-bold text-indigo-400 flex items-center gap-1">
                    <Search className="w-3.5 h-3.5" /> Ubah / Cari Ikon
                  </span>
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-900/30 transition-all"
              >
                Simpan Dompet Baru
              </button>
            </form>
          </div>
        </ModalPortal>
      )}

      {/* Modal Transfer Antar Dompet (Input Manual Nominal & Biaya Admin) */}
      {isTransferModalOpen && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setIsTransferModalOpen(false)}></div>
          <div className={`relative z-10 w-full max-w-md max-h-[85vh] flex flex-col rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl overflow-hidden animate-modal-bounce`}>
            
            <div className={`flex items-center justify-between border-b pb-3 border-slate-800 px-4 sm:px-5 pt-4 sm:pt-5 shrink-0`}>
              <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                <ArrowUpRight className="w-5 h-5 text-emerald-400" /> Transfer Antar Dompet
              </h3>
              <button
                type="button"
                onClick={() => setIsTransferModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleTransferSubmit} className="overflow-y-auto overscroll-contain flex-1 p-4 sm:p-5 space-y-4">
              {/* Dompet Asal */}
              <div>
                <label className="block text-xs font-semibold text-rose-400 mb-1">Dompet Asal (Potong Saldo)</label>
                <CustomSelect
                  value={transferFromWallet}
                  onChange={(val) => setTransferFromWallet(val)}
                  isDarkMode={isDarkMode}
                  options={wallets.map(w => ({
                    value: w.name,
                    label: `${w.name} (${formatRupiah(w.balance)})`
                  }))}
                />
              </div>

              {/* Dompet Tujuan */}
              <div>
                <label className="block text-xs font-semibold text-emerald-400 mb-1">Dompet Tujuan (Tambah Saldo)</label>
                <CustomSelect
                  value={transferToWallet}
                  onChange={(val) => setTransferToWallet(val)}
                  isDarkMode={isDarkMode}
                  options={wallets.map(w => ({
                    value: w.name,
                    label: `${w.name} (${formatRupiah(w.balance)})`
                  }))}
                />
              </div>

              {/* Nominal Transfer */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Nominal Transfer (Rp)</label>
                <input
                  type="number"
                  placeholder="Contoh: 50000"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm font-bold focus:outline-none focus:border-emerald-500 ${
                    isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400'
                  }`}
                  required
                />
              </div>

              {/* Biaya Admin / Transfer Manual */}
              <div>
                <label className="block text-xs font-semibold text-amber-400 mb-1 flex items-center justify-between">
                  <span>Biaya Admin / Transfer (Rp)</span>
                  <span className="text-[11px] text-slate-400 font-normal">Input 0 jika bebas biaya</span>
                </label>
                <input
                  type="number"
                  placeholder="Contoh: 2500 atau 0"
                  value={transferFee}
                  onChange={(e) => setTransferFee(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm font-bold focus:outline-none focus:border-amber-500 ${
                    isDarkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400'
                  }`}
                />
              </div>

              {/* Rincian Total Deduction */}
              {transferAmount && Number(transferAmount) > 0 && (
                <div className="p-3 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 text-xs space-y-1.5 animate-fade-in">
                  <div className="flex justify-between text-slate-300">
                    <span>Nominal Diterima:</span>
                    <span className="font-bold text-emerald-400">{formatRupiah(transferAmount)}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Biaya Admin:</span>
                    <span className="font-bold text-amber-400">{formatRupiah(Number(transferFee) || 0)}</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-indigo-500/30 text-slate-200 font-bold">
                    <span>Total Potong Dompet Asal:</span>
                    <span className="text-rose-400">{formatRupiah(Number(transferAmount) + (Number(transferFee) || 0))}</span>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSavingData}
                className="w-full py-3 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-900/30 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <ArrowUpRight className="w-4 h-4" />
                <span>Proses Transfer Saldo</span>
              </button>
            </form>
          </div>
        </ModalPortal>
      )}

      {/* Custom Confirmation Popup Modal (Yakin / Tidak) */}
      {confirmModal.isOpen && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}></div>
          <div className={`relative z-10 w-full max-w-sm p-6 rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl space-y-4 text-center animate-modal-bounce`}>
            <div className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center ${confirmModal.type === 'danger' ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'}`}>
              {confirmModal.type === 'danger' ? <AlertTriangle className="w-7 h-7" /> : <Sparkles className="w-7 h-7" />}
            </div>

            <div>
              <h3 className="font-bold text-lg">{confirmModal.title}</h3>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                {confirmModal.message}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
                className={`py-2.5 px-4 rounded-xl font-semibold text-xs transition-all active:scale-95 ${
                  isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 shadow-sm'
                }`}
              >
                {confirmModal.cancelText || 'Batal'}
              </button>
              <button
                type="button"
                onClick={confirmModal.onConfirm}
                className={`py-2.5 px-4 rounded-xl font-bold text-xs text-white shadow-lg transition-all active:scale-95 ${
                  confirmModal.type === 'danger' ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-900/30' : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-900/30'
                }`}
              >
                {confirmModal.confirmText}
              </button>
            </div>
          </div>
        </ModalPortal>
      )}

      {/* Modal Detail Grafik & Analisis */}
      {isDetailChartModalOpen && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setIsDetailChartModalOpen(false)}></div>
          <div className={`relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl overflow-hidden animate-modal-bounce`}>
            
            {/* 1. HEADER (STATIC TOP) */}
            <div className={`flex items-center justify-between p-4 sm:p-5 border-b shrink-0 ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <div>
                <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-rose-400" /> Detail & Rincian Grafik Pengeluaran
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Laporan detail periode: <span className="font-semibold text-indigo-400 uppercase">{chartTimeframe}</span>
                </p>
              </div>
              <button
                onClick={() => setIsDetailChartModalOpen(false)}
                className={`p-1.5 rounded-lg transition-colors ${isDarkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 2. INNER SCROLL BODY */}
            <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-5">
              {/* Stat Cards Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className={`p-3.5 rounded-2xl border ${isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-100 border-slate-200 shadow-sm'}`}>
                  <div className="text-xs text-slate-400 font-medium">Total Pengeluaran</div>
                  <div className="text-sm sm:text-base font-bold text-rose-500 mt-1">
                    {formatRupiah(currentChartData.expenses.reduce((a, b) => a + b, 0))}
                  </div>
                </div>
                <div className={`p-3.5 rounded-2xl border ${isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-100 border-slate-200 shadow-sm'}`}>
                  <div className="text-xs text-slate-400 font-medium">Total Pemasukan</div>
                  <div className="text-sm sm:text-base font-bold text-emerald-500 mt-1">
                    {formatRupiah(currentChartData.income.reduce((a, b) => a + b, 0))}
                  </div>
                </div>
                <div className={`col-span-2 sm:col-span-1 p-3.5 rounded-2xl border ${isDarkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-100 border-slate-200 shadow-sm'}`}>
                  <div className="text-xs text-slate-400 font-medium">Rata-rata / Periode</div>
                  <div className={`text-sm sm:text-base font-bold mt-1 ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                    {formatRupiah(Math.round(currentChartData.expenses.reduce((a, b) => a + b, 0) / (currentChartData.labels.length || 1)))}
                  </div>
                </div>
              </div>

              {/* Breakdown Table */}
              <div>
                <h4 className="text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">Tabel Rincian Periode</h4>
                <div className={`overflow-x-auto rounded-2xl border ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                  <table className="w-full text-xs text-left">
                    <thead className={`border-b uppercase font-semibold ${isDarkMode ? 'bg-slate-950 text-slate-400 border-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                      <tr>
                        <th className="py-3 px-4">Periode</th>
                        <th className="py-3 px-4">Pengeluaran</th>
                        <th className="py-3 px-4">Pemasukan</th>
                        <th className="py-3 px-4 text-right">Selisih (Net)</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${isDarkMode ? 'divide-slate-800/60' : 'divide-slate-200'}`}>
                      {currentChartData.labels.map((lbl, idx) => {
                        const exp = currentChartData.expenses[idx] || 0;
                        const inc = currentChartData.income[idx] || 0;
                        const diff = inc - exp;
                        return (
                          <tr key={idx} className={`transition-colors ${isDarkMode ? 'hover:bg-slate-800/30' : 'hover:bg-slate-50'}`}>
                            <td className={`py-3 px-4 font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>{lbl}</td>
                            <td className="py-3 px-4 text-rose-500 font-semibold">{formatRupiah(exp)}</td>
                            <td className="py-3 px-4 text-emerald-500 font-semibold">{formatRupiah(inc)}</td>
                            <td className={`py-3 px-4 text-right font-bold ${diff >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                              {diff >= 0 ? '+' : ''}{formatRupiah(diff)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* 3. FOOTER (STATIC BOTTOM) */}
            <div className={`flex justify-end p-4 sm:p-5 border-t shrink-0 ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <button
                type="button"
                onClick={() => setIsDetailChartModalOpen(false)}
                className={`px-5 py-2.5 rounded-xl font-semibold text-xs transition-all active:scale-95 ${
                  isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 shadow-sm'
                }`}
              >
                Tutup Detail
              </button>
            </div>

          </div>
        </ModalPortal>
      )}

      {/* Modal Detail Semua Riwayat Transaksi */}
      {isDetailTxModalOpen && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setIsDetailTxModalOpen(false)}></div>
          <div className={`relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl overflow-hidden animate-modal-bounce`}>
            
            {/* 1. HEADER (STATIC TOP) */}
            <div className={`p-4 sm:p-5 border-b shrink-0 flex items-center justify-between ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <div>
                <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-400" /> Detail Semua Riwayat Transaksi
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Menampilkan <span className="font-bold text-indigo-400">{filteredTransactions.length}</span> transaksi terdaftar
                </p>
              </div>
              <button
                onClick={() => setIsDetailTxModalOpen(false)}
                className={`p-1.5 rounded-lg transition-colors ${isDarkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 2. BODY (INNER SCROLLABLE) */}
            <div className="p-4 sm:p-5 flex-1 overflow-y-auto space-y-4">
              {/* Filter Tabs inside Modal */}
              <div className={`flex items-center justify-center w-full max-w-sm mx-auto p-1 rounded-xl border text-xs ${
                isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}>
                <button
                  onClick={() => setFilterType('all')}
                  className={`flex-1 py-1.5 rounded-lg text-center font-medium transition-all ${
                    filterType === 'all'
                      ? 'bg-indigo-600 text-white font-semibold shadow-md'
                      : isDarkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Semua ({transactions.length})
                </button>
                <button
                  onClick={() => setFilterType('income')}
                  className={`flex-1 py-1.5 rounded-lg text-center font-medium transition-all ${
                    filterType === 'income'
                      ? 'bg-emerald-600 text-white font-semibold shadow-md'
                      : isDarkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Pemasukan ({transactions.filter(t => t.type === 'income').length})
                </button>
                <button
                  onClick={() => setFilterType('expense')}
                  className={`flex-1 py-1.5 rounded-lg text-center font-medium transition-all ${
                    filterType === 'expense'
                      ? 'bg-rose-600 text-white font-semibold shadow-md'
                      : isDarkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Pengeluaran ({transactions.filter(t => t.type === 'expense').length})
                </button>
              </div>

              {/* Full Transactions List */}
              <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
                {filteredTransactions.length === 0 ? (
                  <div className="text-center py-8 text-slate-500 text-sm">
                    Belum ada transaksi pada filter ini.
                  </div>
                ) : (
                  filteredTransactions.map((item) => (
                    <div
                      key={item.id}
                      className={`p-3.5 sm:p-4 rounded-2xl border ${
                        isDarkMode
                          ? 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-800/50'
                          : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'
                      } flex items-center justify-between gap-3 transition-all`}
                    >
                      {/* Left Icon */}
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-lg shrink-0 ${
                        isDarkMode ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-400' : 'bg-indigo-50 border border-indigo-100 text-indigo-600'
                      }`}>
                        {renderDynamicIcon(item.icon, "w-5 h-5")}
                      </div>

                      {/* Middle Details */}
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h4 className={`font-semibold text-xs sm:text-sm truncate ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                            {item.title}
                          </h4>
                          <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] font-semibold whitespace-nowrap shrink-0">
                            {item.category}
                          </span>
                        </div>

                        <div className="text-[11px] text-slate-400 flex items-center gap-1.5 truncate">
                          <span className="truncate">{item.wallet}</span>
                          <span>•</span>
                          <span className="shrink-0">{item.date}</span>
                        </div>
                      </div>

                      {/* Right Nominal & Trash */}
                      <div className="flex items-center gap-2 shrink-0 text-right">
                        <div className={`font-bold text-xs sm:text-sm whitespace-nowrap ${item.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                          {item.type === 'income' ? '+' : '-'} {formatRupiah(item.amount)}
                        </div>
                        <button
                          onClick={() => handleDeleteTransaction(item.id, item.title)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          title="Hapus transaksi ini"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* 3. FOOTER (STATIC BOTTOM) */}
            <div className={`p-4 sm:p-5 border-t shrink-0 flex justify-end ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <button
                type="button"
                onClick={() => setIsDetailTxModalOpen(false)}
                className={`px-5 py-2.5 rounded-xl font-semibold text-xs transition-all active:scale-95 ${
                  isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 shadow-sm'
                }`}
              >
                Tutup Detail
              </button>
            </div>

          </div>
        </ModalPortal>
      )}

      {/* Modal Detail Anggaran Bulanan */}
      {isDetailBudgetModalOpen && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setIsDetailBudgetModalOpen(false)}></div>
          <div className={`relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl overflow-hidden animate-modal-bounce`}>
            
            {/* 1. HEADER (STATIC TOP) */}
            <div className={`p-4 sm:p-5 border-b shrink-0 flex items-center justify-between ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <div>
                <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-amber-400" /> Detail & Riwayat Anggaran Bulanan
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Filter Periode: <span className="font-bold text-amber-400">{selectedBudgetFilterMonth} {selectedBudgetFilterYear}</span>
                </p>
              </div>
              <button
                onClick={() => setIsDetailBudgetModalOpen(false)}
                className={`p-1.5 rounded-lg transition-colors ${isDarkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 2. BODY (INNER SCROLLABLE) */}
            <div className="p-4 sm:p-5 flex-1 overflow-y-auto overscroll-contain space-y-4">
              {/* Filter Bulan & Tahun (2026 - 2033) */}
              <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-2xl border text-xs ${
                isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200 shadow-sm'
              }`}>
                <div>
                  <label className="block text-[11px] font-semibold text-amber-400 mb-1">Filter Bulan</label>
                  <CustomSelect
                    value={selectedBudgetFilterMonth}
                    onChange={(val) => setSelectedBudgetFilterMonth(val)}
                    isDarkMode={isDarkMode}
                    options={[
                      { value: 'Januari', label: 'Januari' },
                      { value: 'Februari', label: 'Februari' },
                      { value: 'Maret', label: 'Maret' },
                      { value: 'April', label: 'April' },
                      { value: 'Mei', label: 'Mei' },
                      { value: 'Juni', label: 'Juni' },
                      { value: 'Juli', label: 'Juli' },
                      { value: 'Agustus', label: 'Agustus' },
                      { value: 'September', label: 'September' },
                      { value: 'Oktober', label: 'Oktober' },
                      { value: 'November', label: 'November' },
                      { value: 'Desember', label: 'Desember' }
                    ]}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-amber-400 mb-1">Filter Tahun (2026 - 2033)</label>
                  <CustomSelect
                    value={selectedBudgetFilterYear}
                    onChange={(val) => setSelectedBudgetFilterYear(val)}
                    isDarkMode={isDarkMode}
                    options={[
                      { value: '2026', label: '2026' },
                      { value: '2027', label: '2027' },
                      { value: '2028', label: '2028' },
                      { value: '2029', label: '2029' },
                      { value: '2030', label: '2030' },
                      { value: '2031', label: '2031' },
                      { value: '2032', label: '2032' },
                      { value: '2033', label: '2033' }
                    ]}
                  />
                </div>
              </div>

              {/* List All Budgets */}
              <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-1">
                {currentBudgets.length === 0 ? (
                  <div className="text-center py-8 text-slate-500 text-xs sm:text-sm bg-slate-950/40 rounded-2xl border border-slate-800/60">
                    Tidak ada anggaran bulanan pada periode {selectedBudgetFilterMonth} {selectedBudgetFilterYear}.
                  </div>
                ) : (
                  currentBudgets.map((b, idx) => {
                    const percent = Math.min(Math.round((b.spent / b.limit) * 100), 100);
                    const remaining = b.limit - b.spent;
                    return (
                      <div key={idx} className={`p-4 rounded-2xl border space-y-2 ${
                        isDarkMode ? 'bg-slate-950/60 border-slate-800/80' : 'bg-slate-50 border-slate-200 shadow-sm'
                      }`}>
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className={`text-sm ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>{b.category}</span>
                          <span className={percent >= 100 ? 'text-rose-500 font-bold' : 'text-emerald-500 font-bold'}>
                            {percent}% terpakai
                          </span>
                        </div>

                        <div className={`h-2.5 rounded-full overflow-hidden ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${b.color}`}
                            style={{ width: `${percent}%` }}
                          ></div>
                        </div>

                        <div className="flex items-center justify-between text-xs text-slate-400 pt-0.5">
                          <span>Terpakai: <span className="font-semibold text-rose-500">{formatRupiah(b.spent)}</span></span>
                          <span>Batas: <span className="font-semibold text-slate-400">{formatRupiah(b.limit)}</span></span>
                          <span>Sisa: <span className={`font-semibold ${remaining >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>{formatRupiah(remaining)}</span></span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* 3. FOOTER (STATIC BOTTOM) */}
            <div className={`p-4 sm:p-5 border-t shrink-0 flex items-center justify-between ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <button
                type="button"
                onClick={() => {
                  setIsDetailBudgetModalOpen(false);
                  setIsAddBudgetModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-900/30 transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Buat Anggaran Baru
              </button>

              <button
                type="button"
                onClick={() => setIsDetailBudgetModalOpen(false)}
                className={`px-5 py-2.5 rounded-xl font-semibold text-xs transition-all active:scale-95 ${
                  isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 shadow-sm'
                }`}
              >
                Tutup
              </button>
            </div>

          </div>
        </ModalPortal>
      )}

      {/* Modal Buat Anggaran Bulanan Baru */}
      {isAddBudgetModalOpen && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setIsAddBudgetModalOpen(false)}></div>
          <div className={`relative z-10 w-full max-w-md max-h-[85vh] flex flex-col rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl overflow-hidden animate-modal-bounce`}>
            
            <div className="flex items-center justify-between border-b pb-3 border-slate-800 px-4 sm:px-5 pt-4 sm:pt-5 shrink-0">
              <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                <PieChart className="w-5 h-5 text-amber-400" /> Buat Anggaran Bulanan
              </h3>
              <button
                onClick={() => setIsAddBudgetModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddBudget} className="overflow-y-auto flex-1 p-4 sm:p-5 space-y-4">
              {/* Kategori Anggaran */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Kategori Pengeluaran</label>
                <CustomSelect
                  value={newBudgetCategory}
                  onChange={(val) => setNewBudgetCategory(val)}
                  isDarkMode={isDarkMode}
                  options={[
                    { value: 'Kuliner', label: '🍔 Kuliner & Makanan' },
                    { value: 'Transportasi', label: '🚗 Transportasi & Bensin' },
                    { value: 'Investasi (Bibit)', label: '🌱 Investasi / Reksadana' },
                    { value: 'Tagihan & UT', label: '🧾 Tagihan & Utilities' },
                    { value: 'Belanja Harian', label: '🛍️ Belanja Harian' },
                    { value: 'Hiburan', label: '🎬 Hiburan & Lifestyle' },
                    { value: 'Lainnya', label: '📦 Pengeluaran Lainnya' }
                  ]}
                />
              </div>

              {/* Batas Nominal Anggaran */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Batas Maksimal Anggaran / Limit (Rp)</label>
                <input
                  type="number"
                  placeholder="Contoh: 2500000"
                  value={newBudgetLimit}
                  onChange={(e) => setNewBudgetLimit(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-sm font-bold"
                  required
                  autoFocus
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-900/30 transition-all flex items-center justify-center gap-2"
              >
                <span>Simpan Anggaran Bulanan</span>
              </button>
            </form>
          </div>
        </ModalPortal>
      )}

      {/* Modal Tambah Target Tabungan & Investasi Baru */}
      {isAddGoalModalOpen && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setIsAddGoalModalOpen(false)}></div>
          <div className={`relative z-10 w-full max-w-md max-h-[85vh] flex flex-col rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl overflow-hidden animate-modal-bounce`}>
            
            <div className="flex items-center justify-between border-b pb-3 border-slate-800 px-4 sm:px-5 pt-4 sm:pt-5 shrink-0">
              <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                🎯 Buat Target Tabungan / Investasi
              </h3>
              <button
                onClick={() => setIsAddGoalModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddGoal} className="overflow-y-auto flex-1 p-4 sm:p-5 space-y-4">
              {/* Goal Title */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Nama / Judul Target</label>
                <input
                  type="text"
                  placeholder="Contoh: Beli iPhone 16, Dana Darurat Bibit, DP Rumah"
                  value={newGoalTitle}
                  onChange={(e) => setNewGoalTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-sm font-semibold"
                  autoFocus
                />
              </div>

              {/* Target Nominal */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Target Nominal (Rp)</label>
                <input
                  type="number"
                  placeholder="Contoh: 15000000"
                  value={newGoalTarget}
                  onChange={(e) => setNewGoalTarget(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-sm font-semibold"
                />
              </div>

              {/* Current Nominal */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Nominal Terkumpul Saat Ini (Rp)</label>
                <input
                  type="number"
                  placeholder="Contoh: 2500000 (Opsional, default 0)"
                  value={newGoalCurrent}
                  onChange={(e) => setNewGoalCurrent(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-sm"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Kategori Target</label>
                <CustomSelect
                  value={newGoalCategory}
                  onChange={(val) => setNewGoalCategory(val)}
                  isDarkMode={isDarkMode}
                  options={[
                    { value: 'Investasi', label: '🌱 Investasi / Tabungan (Bibit, Reksadana)' },
                    { value: 'Gadget', label: '💻 Gadget & Elektronik' },
                    { value: 'Kendaraan', label: '🚗 Kendaraan / Otomotif' },
                    { value: 'Rumah', label: '🏡 Properti / Rumah' },
                    { value: 'Liburan', label: '✈️ Liburan / Travelling' }
                  ]}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-900/30 transition-all"
              >
                Simpan Target Baru
              </button>
            </form>
          </div>
        </ModalPortal>
      )}

      {/* Modal Seluruh Dompet */}
      {isAllWalletsModalOpen && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setIsAllWalletsModalOpen(false)}></div>
          <div className={`relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl overflow-hidden animate-modal-bounce`}>
            
            {/* 1. HEADER (STATIC TOP) */}
            <div className={`p-4 sm:p-5 border-b shrink-0 flex items-center justify-between ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <div>
                <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-indigo-400" /> Seluruh Dompet & Tabungan Saya
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Total <span className="font-bold text-indigo-400">{wallets.length}</span> dompet/tabungan terdaftar
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* Tombol Intip Master (Semua Saldo Sekaligus) */}
                <button
                  type="button"
                  onClick={() => setShowAllWalletsDetailBalance(!showAllWalletsDetailBalance)}
                  className="px-3 py-1.5 rounded-xl bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-500/40 text-indigo-300 font-semibold text-xs transition-all active:scale-95 flex items-center gap-1.5 shadow-md"
                  title={showAllWalletsDetailBalance ? "Sembunyikan semua saldo dompet" : "Tampilkan semua saldo dompet"}
                >
                  {showAllWalletsDetailBalance ? <EyeOff className="w-4 h-4 text-indigo-400" /> : <Eye className="w-4 h-4 text-slate-400" />}
                  <span>{showAllWalletsDetailBalance ? "Sembunyikan Saldo" : "Intip Semua Saldo"}</span>
                </button>

                <button
                  onClick={() => setIsAllWalletsModalOpen(false)}
                  className={`p-1.5 rounded-lg transition-colors ${isDarkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* 2. BODY (INNER SCROLLABLE) */}
            <div className="p-4 sm:p-5 flex-1 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {wallets.map((wallet) => (
                  <div
                    key={wallet.id}
                    className={`p-5 rounded-2xl bg-gradient-to-br ${wallet.color} text-white shadow-xl relative overflow-hidden transition-all hover:-translate-y-1 group`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{wallet.icon}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs bg-white/20 px-2.5 py-1 rounded-full font-medium backdrop-blur-md">
                          {wallet.type}
                        </span>

                        {/* Tombol Intip Masing-masing Dompet */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleIndividualWalletBalance(wallet.id);
                          }}
                          className="p-1 rounded-full bg-black/20 hover:bg-black/40 text-white/80 hover:text-white transition-all backdrop-blur-md"
                          title="Intip saldo dompet ini"
                        >
                          {showAllWalletsDetailBalance || isWalletBalanceVisible(wallet.id) ? <EyeOff className="w-3.5 h-3.5 text-indigo-200" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>

                        {/* Tombol Hapus Dompet */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteWallet(wallet.id, wallet.name);
                          }}
                          className="p-1 rounded-full bg-black/20 hover:bg-rose-600 text-white/80 hover:text-white transition-all backdrop-blur-md"
                          title={`Hapus dompet ${wallet.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="text-xs text-white/80 font-medium">{wallet.name}</div>
                      <div className="text-xl font-bold mt-1">
                        {showAllWalletsDetailBalance || isWalletBalanceVisible(wallet.id) ? formatRupiah(wallet.balance) : '••••••••'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. FOOTER (STATIC BOTTOM) */}
            <div className={`p-4 sm:p-5 border-t shrink-0 flex items-center justify-between ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <button
                type="button"
                onClick={() => {
                  setIsAllWalletsModalOpen(false);
                  setIsWalletModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-900/30 transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Tambah Dompet Baru
              </button>

              <button
                type="button"
                onClick={() => setIsAllWalletsModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-all"
              >
                Tutup
              </button>
            </div>

          </div>
        </ModalPortal>
      )}

      {/* Modal Setor Tabungan / Update Progress Target */}
      {isDepositGoalModalOpen && selectedGoal && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setIsDepositGoalModalOpen(false)}></div>
          <div className={`relative z-10 w-full max-w-md max-h-[85vh] flex flex-col rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl overflow-hidden animate-modal-bounce`}>
            <div className="flex items-center justify-between border-b pb-3 border-slate-800 px-4 sm:px-5 pt-4 sm:pt-5 shrink-0">
              <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                <PiggyBank className="w-5 h-5 text-emerald-400" />
                <span>Setor Tabungan: {selectedGoal.title}</span>
              </h3>
              <button
                onClick={() => setIsDepositGoalModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleDepositGoalSubmit} className="overflow-y-auto flex-1 p-4 sm:p-5 space-y-4">
              {/* Info Target */}
              <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 text-xs space-y-1.5">
                <div className="flex justify-between text-slate-400">
                  <span>Terkumpul Saat Ini:</span>
                  <span className="font-bold text-emerald-400">{formatRupiah(selectedGoal.current)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Target Nominal:</span>
                  <span className="font-bold text-slate-200">{formatRupiah(selectedGoal.target)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Sisa Kekurangan:</span>
                  <span className="font-bold text-amber-400">{formatRupiah(Math.max(0, selectedGoal.target - selectedGoal.current))}</span>
                </div>
              </div>

              {/* Pilih Dompet Sumber */}
              <div>
                <label className="block text-xs font-semibold text-indigo-400 mb-1">Pilih Dompet Sumber Setoran</label>
                <CustomSelect
                  value={depositWallet}
                  onChange={(val) => setDepositWallet(val)}
                  isDarkMode={isDarkMode}
                  options={wallets.map(w => ({
                    value: w.name,
                    label: `${w.name} (${formatRupiah(w.balance)})`
                  }))}
                />
              </div>

              {/* Nominal Setoran */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Nominal Setoran (Rp)</label>
                <input
                  type="number"
                  placeholder="Contoh: 500000"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500 text-sm font-bold"
                  required
                  autoFocus
                />
              </div>

              <button
                type="submit"
                disabled={isSavingData}
                className="w-full py-3 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-900/30 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSavingData ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Memproses Setoran...</span>
                  </>
                ) : (
                  <span>Proses Setor Tabungan</span>
                )}
              </button>
            </form>
          </div>
        </ModalPortal>
      )}

      {/* Modal Riwayat Target Tabungan & Investasi (Aktif & Selesai) */}
      {isGoalHistoryModalOpen && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setIsGoalHistoryModalOpen(false)}></div>
          <div className={`relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl overflow-hidden animate-modal-bounce`}>
            
            {/* 1. HEADER (STATIC TOP) */}
            <div className={`p-4 sm:p-5 border-b shrink-0 flex items-center justify-between ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <div>
                <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                  <Target className="w-5 h-5 text-emerald-400" /> Riwayat Target Tabungan & Investasi
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Daftar seluruh target impian (aktif & yang sudah 100% tercapai)
                </p>
              </div>
              <button
                onClick={() => setIsGoalHistoryModalOpen(false)}
                className={`p-1.5 rounded-lg transition-colors ${isDarkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 2. BODY (INNER SCROLLABLE) */}
            <div className="p-4 sm:p-5 flex-1 overflow-y-auto overscroll-contain space-y-4">
              {/* Summary Stats */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 text-center">
                  <div className="text-[10px] text-indigo-400 font-medium">Total Target</div>
                  <div className="text-xs sm:text-sm font-bold text-indigo-300 mt-0.5">
                    {goals.length} Target
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center">
                  <div className="text-[10px] text-emerald-400 font-medium">100% Terkumpul</div>
                  <div className="text-xs sm:text-sm font-bold text-emerald-400 mt-0.5">
                    {goals.filter(g => g.current >= g.target).length} Selesai
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-purple-950/40 border border-purple-500/30 text-center">
                  <div className="text-[10px] text-purple-300 font-medium">Total Tabungan</div>
                  <div className="text-xs sm:text-sm font-bold text-purple-300 mt-0.5 truncate">
                    {formatRupiah(goals.reduce((acc, g) => acc + Number(g.current || 0), 0))}
                  </div>
                </div>
              </div>

              {/* Goal List */}
              <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
                {goals.length === 0 ? (
                  <div className="text-center py-8 text-slate-500 text-xs sm:text-sm bg-slate-950/40 rounded-2xl border border-slate-800/60">
                    Belum ada riwayat target tabungan & investasi.
                  </div>
                ) : (
                  goals.map((g) => {
                    const percent = Math.min(Math.round((g.current / g.target) * 100), 100);
                    const isFinished = g.current >= g.target;
                    return (
                      <div
                        key={g.id}
                        className={`p-4 rounded-2xl border ${
                          isFinished
                            ? 'bg-emerald-950/20 border-emerald-500/40 shadow-emerald-950/20'
                            : isDarkMode
                            ? 'bg-slate-950/60 border-slate-800/80'
                            : 'bg-white border-slate-200 shadow-sm'
                        } space-y-2.5 shadow-sm`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-sm font-bold text-white truncate">{g.title}</span>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shrink-0">
                              {g.category || 'Tabungan'}
                            </span>
                          </div>
                          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border shrink-0 ${
                            isFinished ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' : 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30'
                          }`}>
                            {isFinished ? '🏆 100% Selesai' : `${percent}%`}
                          </span>
                        </div>

                        <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${g.color || 'bg-emerald-500'}`}
                            style={{ width: `${percent}%` }}
                          ></div>
                        </div>

                        <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
                          <span>Terkumpul: <strong className="text-emerald-400">{formatRupiah(g.current)}</strong></span>
                          <span>Target Nominal: <strong className="text-slate-200">{formatRupiah(g.target)}</strong></span>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 mt-1">
                          {!isFinished ? (
                            <button
                              type="button"
                              onClick={() => {
                                setIsGoalHistoryModalOpen(false);
                                handleOpenDepositModal(g);
                              }}
                              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-950/40 transition-all active:scale-95"
                            >
                              <PiggyBank className="w-3.5 h-3.5" />
                              <span>Setor Tabungan</span>
                            </button>
                          ) : (
                            <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                              🏆 Target 100% Selesai
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteGoal(g.id, g.title);
                            }}
                            className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 active:scale-95 transition-all cursor-pointer"
                            title="Hapus target ini"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* 3. FOOTER (STATIC BOTTOM) */}
            <div className={`p-4 sm:p-5 border-t shrink-0 flex items-center justify-between ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <button
                type="button"
                onClick={() => {
                  setIsGoalHistoryModalOpen(false);
                  setIsAddGoalModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-900/30 transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Buat Target Baru
              </button>

              <button
                type="button"
                onClick={() => setIsGoalHistoryModalOpen(false)}
                className={`px-5 py-2 rounded-xl font-semibold text-xs transition-all active:scale-95 ${
                  isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 shadow-sm'
                }`}
              >
                Tutup
              </button>
            </div>

          </div>
        </ModalPortal>
      )}

      {/* Profile Modal Drawer */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        user={user}
        onLogout={handleLogout}
        userAvatar={userAvatar}
        onUpdateAvatar={handleUpdateAvatar}
      />

      {/* Modern Lucide Icon Picker Modal with Search Bar */}
      <IconPickerModal
        isOpen={isIconPickerOpen}
        onClose={() => setIsIconPickerOpen(false)}
        selectedIcon={newWalletIcon}
        onSelectIcon={(iconId) => setNewWalletIcon(iconId)}
      />

      {/* Action Processing Floating Pop-Up Overlay Presisi di Tengah Layar via ModalPortal */}
      {isSavingData && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/75 backdrop-blur-md animate-fade-in"></div>
          <div className="relative z-10 w-full max-w-xs sm:max-w-sm p-6 rounded-3xl bg-slate-900/95 border border-indigo-500/40 text-slate-100 shadow-2xl text-center space-y-3.5 animate-modal-bounce">
            <div className="w-14 h-14 rounded-3xl bg-indigo-600/30 border border-indigo-500/40 text-indigo-400 flex items-center justify-center mx-auto shadow-lg shadow-indigo-950/50">
              <Loader2 className="w-7 h-7 animate-spin stroke-[2.5]" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm sm:text-base font-extrabold text-white tracking-wide">
                {savingActionMessage || 'Memproses...'}
              </h4>
              <p className="text-xs text-indigo-300 font-medium leading-relaxed">
                Memproses database & menyinkronkan saldo...
              </p>
            </div>
          </div>
        </ModalPortal>
      )}

      {/* Modal Riwayat Per Hari (Tanpa Batas Tanggal) */}
      {isDailyHistoryModalOpen && (
        <ModalPortal>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setIsDailyHistoryModalOpen(false)}></div>
          <div className={`relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl overflow-hidden animate-modal-bounce`}>
            
            {/* 1. HEADER (STATIC TOP) */}
            <div className={`p-4 sm:p-5 border-b shrink-0 flex items-center justify-between ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <div>
                <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-400" /> Riwayat Transaksi Per Hari
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Pilih tanggal berapapun untuk melihat riwayat pengeluaran & pemasukan
                </p>
              </div>
              <button
                onClick={() => setIsDailyHistoryModalOpen(false)}
                className={`p-1.5 rounded-lg transition-colors ${isDarkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 2. BODY (INNER SCROLLABLE) */}
            <div className="p-4 sm:p-5 flex-1 overflow-y-auto overscroll-contain space-y-4">
              {/* Date Picker Input & Quick Shortcuts (Centered & Dark Color Scheme) */}
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3.5 flex flex-col items-center justify-center text-center">
                <div className="flex flex-col items-center justify-center gap-2 w-full">
                  <label className="text-xs font-semibold text-indigo-300 flex items-center justify-center gap-2">
                    <Calendar className="w-4 h-4 text-indigo-400" />
                    <span>Pilih Tanggal Harian:</span>
                  </label>
                  <input
                    type="date"
                    value={historySelectedDate}
                    onChange={(e) => setHistorySelectedDate(e.target.value)}
                    className="w-full sm:w-64 px-4 py-2.5 rounded-xl bg-slate-900 border border-indigo-500/50 text-white font-bold text-xs sm:text-sm focus:outline-none focus:border-indigo-400 shadow-inner cursor-pointer text-center [color-scheme:dark]"
                  />
                </div>

                {/* Quick Date Shortcuts */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-slate-900 w-full">
                  <span className="text-[11px] text-slate-500 font-medium">Pintas Tanggal:</span>
                  <button
                    type="button"
                    onClick={() => setHistorySelectedDate(new Date().toISOString().split('T')[0])}
                    className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                      historySelectedDate === new Date().toISOString().split('T')[0]
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    Hari Ini
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const d = new Date();
                      d.setDate(d.getDate() - 1);
                      setHistorySelectedDate(d.toISOString().split('T')[0]);
                    }}
                    className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                      historySelectedDate === new Date(Date.now() - 86400000).toISOString().split('T')[0]
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                    }`}
                  >
                    Kemarin
                  </button>
                </div>
              </div>

              {/* Summary Cards for Selected Date */}
              {(() => {
                const historyTxList = transactions.filter(t => isTargetDate(t.date || t.created_at, historySelectedDate));
                const historyInc = historyTxList.filter(t => t.type === 'income').reduce((acc, t) => acc + Number(t.amount || 0), 0);
                const historyExp = historyTxList.filter(t => t.type === 'expense').reduce((acc, t) => acc + Number(t.amount || 0), 0);
                const historyNet = historyInc - historyExp;

                return (
                  <>
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center">
                        <div className="text-[10px] text-emerald-400 font-medium">Pemasukan</div>
                        <div className="text-xs sm:text-sm font-bold text-emerald-400 mt-0.5 truncate">
                          {formatRupiah(historyInc)}
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-center">
                        <div className="text-[10px] text-rose-400 font-medium">Pengeluaran</div>
                        <div className="text-xs sm:text-sm font-bold text-rose-400 mt-0.5 truncate">
                          {formatRupiah(historyExp)}
                        </div>
                      </div>
                      <div className="p-3 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 text-center">
                        <div className="text-[10px] text-indigo-300 font-medium">Selisih Net</div>
                        <div className={`text-xs sm:text-sm font-bold mt-0.5 truncate ${historyNet >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {historyNet >= 0 ? '+' : ''}{formatRupiah(historyNet)}
                        </div>
                      </div>
                    </div>

                    {/* Transaction List for Selected Date */}
                    <div className="space-y-2.5 max-h-[45vh] overflow-y-auto pr-1">
                      <div className="text-xs font-semibold text-slate-400 flex items-center justify-between pt-1">
                        <span>Daftar Transaksi ({historyTxList.length})</span>
                        <span className="text-[11px] text-indigo-400">{historySelectedDate}</span>
                      </div>

                      {historyTxList.length === 0 ? (
                        <div className="text-center py-8 text-slate-500 text-xs sm:text-sm bg-slate-950/40 rounded-2xl border border-slate-800/60">
                          Tidak ada catatan transaksi pada tanggal {historySelectedDate}.
                        </div>
                      ) : (
                        historyTxList.map((item) => (
                          <div
                            key={item.id}
                            className={`p-3.5 rounded-2xl border ${
                              isDarkMode
                                ? 'bg-slate-950/60 border-slate-800/80'
                                : 'bg-white border-slate-200 shadow-sm'
                            } flex items-center justify-between gap-3`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center text-base shrink-0">
                                {renderDynamicIcon(item.icon, "w-4.5 h-4.5")}
                              </div>
                              <div className="min-w-0">
                                <h4 className="font-semibold text-xs sm:text-sm truncate">{item.title}</h4>
                                <div className="text-[11px] text-slate-400 truncate">
                                  {item.category} • {item.wallet}
                                </div>
                              </div>
                            </div>
                            <div className={`font-bold text-xs sm:text-sm shrink-0 ${item.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                              {item.type === 'income' ? '+' : '-'} {formatRupiah(item.amount)}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </>
                );
              })()}
            </div>

            {/* 3. FOOTER (STATIC BOTTOM) */}
            <div className={`p-4 sm:p-5 border-t shrink-0 flex justify-end ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <button
                type="button"
                onClick={() => setIsDailyHistoryModalOpen(false)}
                className={`px-5 py-2.5 rounded-xl font-semibold text-xs transition-all active:scale-95 ${
                  isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 shadow-sm'
                }`}
              >
                Tutup
              </button>
            </div>

          </div>
        </ModalPortal>
      )}

      {/* Center Pop-Up Notifikasi Sukses Presisi di Tengah Layar */}
      {toast && (
        <ModalPortal>
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in cursor-pointer"
            onClick={() => setToast(null)}
          ></div>
          <div className="relative z-10 w-full max-w-xs sm:max-w-sm p-6 rounded-3xl bg-slate-900/95 border border-emerald-500/40 text-slate-100 shadow-2xl space-y-3.5 text-center animate-modal-bounce">
            {/* Icon Sukses Glowing */}
            <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-lg shadow-emerald-950/50">
              <Check className="w-8 h-8 stroke-[2.5]" />
            </div>

            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-extrabold text-white">
                Berhasil Disimpan!
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-emerald-300 leading-relaxed">
                {toast.message || 'Data berhasil diperbarui.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setToast(null)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-950/40 transition-all active:scale-95 mt-1"
            >
              OK, Mengerti
            </button>
          </div>
        </ModalPortal>
      )}

    </div>
  );
}


