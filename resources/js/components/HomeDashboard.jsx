import React, { useState, useEffect } from 'react';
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
  Minus
} from 'lucide-react';

import LoadingScreen from './LoadingScreen';
import AuthScreen from './AuthScreen';
import ProfileModal from './ProfileModal';

// Custom Select Component (Modern Glassmorphism Dropdown - Zero Mobile Overflow)
const CustomSelect = ({ value, onChange, options, isDarkMode, placeholder = 'Pilih' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = options.find(o => String(o.value) === String(value)) || options[0];

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 transition-all ${
          isDarkMode
            ? 'bg-slate-950 border-slate-800 text-slate-100 hover:border-indigo-500/50'
            : 'bg-white border-slate-200 text-slate-900 hover:border-indigo-500/50 shadow-sm'
        }`}
      >
        <span className="truncate text-left">{selectedOption?.label || placeholder}</span>
        <ChevronDown className={`w-4 h-4 text-indigo-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}></div>
          <div className={`absolute left-0 right-0 top-full mt-1.5 z-50 max-h-56 overflow-y-auto rounded-2xl border p-1.5 shadow-2xl space-y-0.5 animate-fade-in ${
            isDarkMode ? 'bg-slate-900/95 border-slate-800 backdrop-blur-xl text-slate-100' : 'bg-white/95 border-slate-200 backdrop-blur-xl text-slate-900'
          }`}>
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-left flex items-center justify-between gap-2 transition-colors ${
                  String(value) === String(opt.value)
                    ? 'bg-indigo-600 text-white font-semibold'
                    : isDarkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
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

  // 2. Hide / Show Balance state (Default tertutup/sembunyi)
  const [showBalance, setShowBalance] = useState(false);

  // Load User & Financial Data on App Start
  useEffect(() => {
    const timer = setTimeout(() => {
      checkAuthAndFetchData();
    }, 1200);

    return () => clearTimeout(timer);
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

  const handleAddGoal = async (e) => {
    e.preventDefault();
    if (!newGoalTitle.trim() || !newGoalTarget || Number(newGoalTarget) <= 0) {
      alert('Masukkan judul target dan nominal target yang valid!');
      return;
    }

    try {
      const res = await fetch('/api/goals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
        },
        body: JSON.stringify({
          title: newGoalTitle.trim(),
          target: Number(newGoalTarget),
          current: Number(newGoalCurrent) || 0,
          category: newGoalCategory
        })
      });
      const data = await res.json();
      if (data.success) {
        fetchFinancialData();
      }
    } catch (err) {
      console.error(err);
    }

    setNewGoalTitle('');
    setNewGoalTarget('');
    setNewGoalCurrent('');
    setIsAddGoalModalOpen(false);
  };

  // 12. Anggaran Bulanan History & Modal Detail State
  const [selectedBudgetMonth, setSelectedBudgetMonth] = useState('Agustus 2026');
  const [isDetailBudgetModalOpen, setIsDetailBudgetModalOpen] = useState(false);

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

    const colorOptions = ['bg-amber-500', 'bg-cyan-500', 'bg-emerald-500', 'bg-rose-500', 'bg-purple-500', 'bg-indigo-500'];
    const randomColor = colorOptions[budgets.length % colorOptions.length];

    const newB = {
      id: Date.now(),
      category: newBudgetCategory,
      limit: Number(newBudgetLimit),
      color: randomColor
    };

    setBudgets([...budgets, newB]);
    setNewBudgetLimit('');
    setIsAddBudgetModalOpen(false);
  };

  // Calculate dynamic spent amount for each budget category from transactions
  const currentBudgets = budgets.map(b => {
    const spent = transactions
      .filter(t => t.type === 'expense' && t.category === b.category)
      .reduce((acc, t) => acc + Number(t.amount), 0);

    return {
      ...b,
      spent
    };
  });

  // Calculate Total Balance, Total Income, Total Expense
  const totalBalance = wallets.reduce((acc, curr) => acc + curr.balance, 0);
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);

  // Toggle Dark/Light Mode
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Listen for PWA Install Prompt
  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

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

  // Add Transaction Handler (Database Sync)
  const handleAddTransaction = async (e) => {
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

    try {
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
          icon: txCategory.includes('Bibit') || txCategory.includes('Investasi') ? '🌱' : (txType === 'income' ? '💵' : '💸')
        })
      });
      const data = await res.json();
      if (data.success) {
        fetchFinancialData();
      } else {
        alert(data.message || 'Gagal menyimpan transaksi.');
      }
    } catch (err) {
      console.error(err);
    }

    // Reset Form & Close Modal
    setTxAmount('');
    setTxNotes('');
    setTxDate(getTodayDateString());
    setIsModalOpen(false);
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

  // Add Wallet Handler (Database Sync)
  const handleAddWallet = async (e) => {
    e.preventDefault();
    const isCustom = selectedSubProvider.includes('Lainnya');
    const finalWalletName = isCustom ? newWalletName.trim() : selectedSubProvider;

    if (!finalWalletName) {
      alert('Tuliskan nama dompet kustom Anda!');
      return;
    }

    const initBalance = Number(newWalletBalance) || 0;

    let colorGradient = 'from-blue-600 to-indigo-700';
    let iconPreset = newWalletIcon;

    if (newWalletType === 'Investasi') {
      colorGradient = 'from-emerald-600 to-teal-800';
      if (newWalletIcon === '🏦') iconPreset = '🌱';
    } else if (newWalletType === 'E-Wallet') {
      colorGradient = 'from-sky-500 to-blue-600';
      if (newWalletIcon === '🏦') iconPreset = '📱';
    } else if (newWalletType === 'Cash') {
      colorGradient = 'from-amber-600 to-orange-700';
      if (newWalletIcon === '🏦') iconPreset = '💵';
    } else if (newWalletType === 'Kripto/Saham') {
      colorGradient = 'from-purple-600 to-pink-700';
      if (newWalletIcon === '🏦') iconPreset = '📈';
    }

    try {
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
      if (data.success) {
        fetchFinancialData();
      }
    } catch (err) {
      console.error(err);
    }

    // Reset & Close
    setNewWalletName('');
    setNewWalletBalance('');
    setIsWalletModalOpen(false);
  };

  // Delete Wallet Handler (Database Sync)
  const handleDeleteWallet = (walletId, walletName) => {
    triggerConfirm({
      title: 'Hapus Dompet?',
      message: `Apakah Anda yakin ingin menghapus dompet "${walletName}"? Saldo dompet ini tidak akan dapat diakses lagi.`,
      type: 'danger',
      confirmText: 'Ya, Hapus Dompet',
      onConfirm: async () => {
        try {
          await fetch(`/api/wallets/${walletId}`, {
            method: 'DELETE',
            headers: {
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            }
          });
          fetchFinancialData();
        } catch (err) {
          console.error(err);
        }
      }
    });
  };

  // Delete Transaction Handler (Database Sync)
  const handleDeleteTransaction = (txId, txTitle) => {
    triggerConfirm({
      title: 'Hapus Transaksi?',
      message: `Apakah Anda yakin ingin menghapus transaksi "${txTitle}"?`,
      type: 'danger',
      confirmText: 'Ya, Hapus',
      onConfirm: async () => {
        try {
          await fetch(`/api/transactions/${txId}`, {
            method: 'DELETE',
            headers: {
              'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
            }
          });
          fetchFinancialData();
        } catch (err) {
          console.error(err);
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
    <div className="min-h-screen bg-slate-950 text-slate-100 transition-colors duration-300">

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
        <div className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 border ${isDarkMode ? 'border-slate-800' : 'border-indigo-200'} shadow-2xl`}>
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none"></div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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

            {/* Income & Expense Summary Pills (Hari Ini) */}
            <div className="flex items-center gap-3">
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

          {/* Quick Action Buttons - Tight & Compact under Pemasukan/Pengeluaran Hari Ini */}
          <div className="grid grid-cols-2 gap-3 mt-3.5 pt-3.5 border-t border-slate-800/80">
            <button
              onClick={() => { setTxType('income'); setIsModalOpen(true); }}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg shadow-emerald-900/30 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" /> Pemasukan
            </button>
            <button
              onClick={() => { setTxType('expense'); setIsModalOpen(true); }}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-rose-600/90 hover:bg-rose-500 text-white font-semibold text-sm shadow-lg shadow-rose-900/30 active:scale-95 transition-all"
            >
              <Minus className="w-4 h-4" /> Pengeluaran
            </button>
          </div>
        </div>

        {/* Section: Sistem Pendukung Keputusan (SPK Financial Assistant) */}
        {spkRecommendations.length > 0 && (
          <section className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-gradient-to-r from-indigo-950/70 via-slate-900 to-purple-950/70 border-indigo-500/30' : 'bg-gradient-to-r from-indigo-50 via-purple-50 to-blue-50 border-indigo-200'} shadow-xl space-y-3 animate-fade-in`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-sm shrink-0">
                  ⚡
                </div>
                <div>
                  <h3 className={`font-bold text-base sm:text-lg tracking-tight flex items-center gap-2 ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                    Sistem Pendukung Keputusan (SPK)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Otomasi pintar berdasarkan analisa transaksi rutin Anda
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 whitespace-nowrap shrink-0">
                <span>{spkRecommendations.length}</span>
                <span>Rekomendasi</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {spkRecommendations.map((spk) => (
                <div
                  key={spk.id}
                  className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-950/80 border-indigo-900/40' : 'bg-white border-indigo-100'} space-y-2.5 shadow-sm`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                      {spk.badge}
                    </span>
                    <span className="text-xs font-bold text-rose-400">
                      - {formatRupiah(spk.amount)}
                    </span>
                  </div>

                  <div>
                    <h4 className={`font-bold text-sm ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>{spk.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      {spk.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleAcceptSPK(spk)}
                      className="flex-1 py-1.5 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all shadow-md active:scale-95 flex items-center justify-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Catat Otomatis
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRejectSPK(spk.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        isDarkMode
                          ? 'bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 border border-slate-700'
                          : 'bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-600 border border-slate-200'
                      }`}
                    >
                      Tolak / Abai
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section: Multi-Dompet / Accounts (Dibatasi 3 Dompet di depan + Tombol Intip Semua & Intip Per Dompet) */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg sm:text-xl tracking-tight flex items-center gap-2">
                Dompet & Tabungan Saya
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

          {/* Grid Dompet (Dibatasi 3 Dompet Terbaru di depan) */}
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
        </section>

        {/* Section Grid: Budgeting & Saving Goals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Budgeting Progress */}
          <section className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'} shadow-lg space-y-4`}>
            <div className="flex items-center justify-between gap-2 border-b pb-3 border-slate-800/80">
              <div className="flex items-center gap-2 min-w-0">
                <PieChart className="w-5 h-5 text-amber-400 shrink-0" />
                <h3 className={`font-bold text-base sm:text-lg tracking-tight whitespace-nowrap ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                  Anggaran Bulanan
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

                {currentBudgets.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setIsDetailBudgetModalOpen(true)}
                    className="px-2.5 py-1.5 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/60 text-indigo-400 border border-indigo-800/40 text-xs font-semibold flex items-center gap-1 transition-all active:scale-95"
                  >
                    <span>Detail</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {currentBudgets.length === 0 ? (
                <div className="text-center py-6 px-4 rounded-2xl bg-slate-950/40 border border-slate-800/60 space-y-3">
                  <PieChart className="w-10 h-10 text-amber-400/40 mx-auto" />
                  <div>
                    <p className="text-xs text-slate-300 font-semibold">Belum Ada Anggaran Bulanan</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">Tentukan batas pengeluaran bulanan Anda agar keuangan lebih teratur.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsAddBudgetModalOpen(true)}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md inline-flex items-center gap-1.5 transition-all active:scale-95"
                  >
                    <Plus className="w-4 h-4" /> Buat Anggaran Sekarang
                  </button>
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
              <button
                type="button"
                onClick={() => setIsAddGoalModalOpen(true)}
                className="w-full sm:w-auto px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-900/30 transition-all flex items-center justify-center gap-1 shrink-0 active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" /> Buat Target
              </button>
            </div>

            <div className="space-y-4">
              {goals.map((g) => {
                const percent = Math.round((g.current / g.target) * 100);
                return (
                  <div key={g.id} className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{g.title}</span>
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-800/40">
                        {percent}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${g.color}`}
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>Terkumpul: {formatRupiah(g.current)}</span>
                      <span>Target: {formatRupiah(g.target)}</span>
                    </div>
                  </div>
                );
              })}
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

                // SVG dimensions & padding
                const width = 600;
                const height = 200;
                const padX = 35;
                const padY = 25;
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
                    {item.icon}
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className={`w-full max-w-md p-6 rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl space-y-4`}>
            
            <div className="flex items-center justify-between border-b pb-3 border-slate-800">
              <h3 className="font-bold text-lg flex items-center gap-2">
                {txType === 'income' ? '➕ Tambah Pemasukan' : '➖ Tambah Pengeluaran'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddTransaction} className="space-y-4">
              {/* Type Switcher */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-xl border border-slate-800 text-sm font-semibold">
                <button
                  type="button"
                  onClick={() => setTxType('income')}
                  className={`py-2 rounded-lg transition-all ${txType === 'income' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
                >
                  Pemasukan
                </button>
                <button
                  type="button"
                  onClick={() => setTxType('expense')}
                  className={`py-2 rounded-lg transition-all ${txType === 'expense' ? 'bg-rose-600 text-white' : 'text-slate-400'}`}
                >
                  Pengeluaran
                </button>
              </div>

              {/* Amount Input with Quick Shortcuts */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-400">Jumlah Transaksi (Rp)</label>
                  <span className="text-[11px] text-indigo-400 font-medium">Pilih shortcut nominal</span>
                </div>
                <input
                  type="number"
                  placeholder="Contoh: 50000"
                  value={txAmount}
                  onChange={(e) => setTxAmount(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-lg font-bold"
                  autoFocus
                />

                {/* Shortcut Pills Container */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                  {amountShortcuts.map((sc, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAddShortcutAmount(sc.value)}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white border border-slate-700/80 transition-all active:scale-95 shadow-sm"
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
                      className="px-2 py-1 rounded-lg text-xs font-semibold bg-indigo-950/60 text-indigo-400 border border-indigo-800/40 hover:bg-indigo-900/60 transition-all flex items-center gap-1"
                      title="Buat shortcut nominal baru"
                    >
                      <Plus className="w-3 h-3" /> Custom
                    </button>
                  ) : (
                    <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-indigo-500/50 animate-fade-in">
                      <input
                        type="number"
                        placeholder="Rp (misal: 250000)"
                        value={newShortcutVal}
                        onChange={(e) => setNewShortcutVal(e.target.value)}
                        className="w-32 px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={handleCreateCustomShortcut}
                        className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs transition-all"
                      >
                        Simpan
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsAddShortcutOpen(false)}
                        className="p-1 text-slate-400 hover:text-white"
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
                  <span className="text-[11px] text-emerald-400 font-medium">Hanya dompet aktif</span>
                </div>
                <CustomSelect
                  value={txWallet}
                  onChange={(val) => setTxWallet(val)}
                  isDarkMode={isDarkMode}
                  options={wallets.map(w => ({
                    value: w.name,
                    label: `${w.icon} ${w.name} (Saldo: ${formatRupiah(w.balance)})`
                  }))}
                />
              </div>

              {/* Tanggal Transaksi (Default Hari Ini, Dapat Diedit Bebas) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-400">Tanggal Transaksi</label>
                  <span className="text-[11px] text-indigo-400 font-medium">Bisa diubah jika transaksi lampau</span>
                </div>
                <input
                  type="date"
                  value={txDate}
                  onChange={(e) => setTxDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-xs sm:text-sm font-semibold cursor-pointer"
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
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-indigo-500 text-sm"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className={`w-full py-3 rounded-xl font-bold text-white shadow-lg transition-all ${
                  txType === 'income' ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-rose-600 hover:bg-rose-500'
                }`}
              >
                Simpan Transaksi
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal Tambah Dompet Baru */}
      {isWalletModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className={`w-full max-w-md p-6 rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl space-y-4`}>
            
            <div className="flex items-center justify-between border-b pb-3 border-slate-800">
              <h3 className="font-bold text-lg flex items-center gap-2">
                💼 Tambah Dompet / Tabungan Baru
              </h3>
              <button
                onClick={() => setIsWalletModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddWallet} className="space-y-4">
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
                    { value: 'Investasi', label: '🌱 Investasi / Tabungan' },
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

              {/* Icon Choice (Presisi Grid 8-Kolom) */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">Pilih Icon Emoji (Emas, Bank, E-Wallet, Dll)</label>
                <div className="grid grid-cols-6 sm:grid-cols-8 gap-2 pt-1">
                  {['🏦', '📱', '💵', '🌱', '📈', '🪙', '🥇', '💎', '💰', '💳', '🏆', '🏠', '🚗', '🐷', '💼', '🛒'].map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setNewWalletIcon(emoji)}
                      className={`w-10 h-10 text-lg rounded-xl flex items-center justify-center border transition-all ${
                        newWalletIcon === emoji
                          ? 'bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-900/40 scale-105'
                          : isDarkMode ? 'bg-slate-950 border-slate-800 hover:bg-slate-800 text-slate-200' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-800'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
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
        </div>
      )}

      {/* Custom Confirmation Popup Modal (Yakin / Tidak) */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-sm p-6 rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl space-y-4 text-center`}>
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
        </div>
      )}

      {/* Modal Detail Grafik & Analisis */}
      {isDetailChartModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl space-y-5`}>
            
            <div className={`flex items-center justify-between border-b pb-3 ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2">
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

            <div className="flex justify-end pt-2">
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
        </div>
      )}

      {/* Modal Detail Semua Riwayat Transaksi */}
      {isDetailTxModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl space-y-4`}>
            
            <div className="flex items-center justify-between border-b pb-3 border-slate-800">
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2">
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
                      {item.icon}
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

            <div className={`flex justify-end pt-3 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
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
        </div>
      )}

      {/* Modal Detail Anggaran Bulanan */}
      {isDetailBudgetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl space-y-4`}>
            
            <div className={`flex items-center justify-between border-b pb-3 ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-amber-400" /> Detail Semua Anggaran Bulanan
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Periode Aktif: <span className="font-bold text-amber-500">{selectedBudgetMonth}</span> ({currentBudgets.length} Kategori)
                </p>
              </div>
              <button
                onClick={() => setIsDetailBudgetModalOpen(false)}
                className={`p-1.5 rounded-lg transition-colors ${isDarkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Month Selector in Modal */}
            <div className={`flex items-center justify-between p-3 rounded-2xl border text-xs gap-3 ${
              isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200 shadow-sm'
            }`}>
              <span className="text-slate-400 font-medium whitespace-nowrap">Pilih Riwayat Bulan:</span>
              <div className="w-44 sm:w-48">
                <CustomSelect
                  value={selectedBudgetMonth}
                  onChange={(val) => setSelectedBudgetMonth(val)}
                  isDarkMode={isDarkMode}
                  options={Object.keys(budgetHistoryData).map(m => ({ value: m, label: m }))}
                />
              </div>
            </div>

            {/* List All Budgets */}
            <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
              {currentBudgets.map((b, idx) => {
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
              })}
            </div>

            <div className={`flex justify-end pt-3 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
              <button
                type="button"
                onClick={() => setIsDetailBudgetModalOpen(false)}
                className={`px-5 py-2.5 rounded-xl font-semibold text-xs transition-all active:scale-95 ${
                  isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 shadow-sm'
                }`}
              >
                Tutup Detail
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Modal Buat Anggaran Bulanan Baru */}
      {isAddBudgetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md p-6 rounded-3xl bg-slate-900 border border-slate-800 text-slate-100 shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between border-b pb-3 border-slate-800">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <PieChart className="w-5 h-5 text-amber-400" /> Buat Anggaran Bulanan
              </h3>
              <button
                onClick={() => setIsAddBudgetModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddBudget} className="space-y-4">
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
        </div>
      )}

      {/* Modal Tambah Target Tabungan & Investasi Baru */}
      {isAddGoalModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-md p-6 rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl space-y-4`}>
            
            <div className="flex items-center justify-between border-b pb-3 border-slate-800">
              <h3 className="font-bold text-lg flex items-center gap-2">
                🎯 Buat Target Tabungan / Investasi
              </h3>
              <button
                onClick={() => setIsAddGoalModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddGoal} className="space-y-4">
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
        </div>
      )}

      {/* Modal Seluruh Dompet */}
      {isAllWalletsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 rounded-3xl border ${isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'} shadow-2xl space-y-4`}>
            
            <div className="flex items-center justify-between border-b pb-3 border-slate-800">
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-indigo-400" /> Seluruh Dompet & Tabungan Saya
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Total <span className="font-bold text-indigo-400">{wallets.length}</span> dompet/tabungan terdaftar
                </p>
              </div>
              <button
                onClick={() => setIsAllWalletsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List All Wallets Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[55vh] overflow-y-auto pr-1">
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

            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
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
        </div>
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

    </div>
  );
}
