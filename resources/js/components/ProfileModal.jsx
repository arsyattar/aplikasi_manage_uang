import React, { useState, useRef } from 'react';
import ReactDOM from 'react-dom';
import { User, Mail, Key, ShieldCheck, LogOut, X, Sparkles, Camera, Image, Check } from 'lucide-react';

export default function ProfileModal({ isOpen, onClose, user, onLogout, userAvatar, onUpdateAvatar }) {
  if (!isOpen || !user) return null;

  const [showAvatarOptions, setShowAvatarOptions] = useState(false);
  const fileInputRef = useRef(null);

  const presetAvatars = ['🦊', '🦁', '🚀', '👑', '💎', '🦸‍♂️', '🐯', '🦉'];

  // Handle Preset Avatar Selection
  const handleSelectPreset = (avatar) => {
    onUpdateAvatar(avatar);
    setShowAvatarOptions(false);
  };

  // Handle File Upload from Gallery
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('Ukuran foto terlalu besar! Maksimal 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      onUpdateAvatar(event.target.result); // Base64 Data URL
      setShowAvatarOptions(false);
    };
    reader.readAsDataURL(file);
  };

  const isCustomImage = userAvatar && userAvatar.startsWith('data:image');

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
      {/* Backdrop overlay dengan click handler untuk menutup modal */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose}></div>
      
      {/* Box modal presisi dead-center */}
      <div className="relative z-10 w-full max-w-sm p-6 rounded-3xl bg-slate-900 border border-slate-800 text-slate-100 shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto overscroll-contain animate-modal-bounce">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-3 border-slate-800">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <User className="w-5 h-5 text-indigo-400" /> Profil Pengguna
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Card Info with Avatar & Edit Button */}
        <div className="text-center space-y-3">
          <div className="relative w-24 h-24 mx-auto group">
            <div className="w-full h-full rounded-3xl bg-gradient-to-tr from-indigo-600 to-purple-600 p-0.5 shadow-xl shadow-indigo-900/40 overflow-hidden">
              <div className="w-full h-full rounded-[22px] bg-slate-950 flex items-center justify-center overflow-hidden">
                {isCustomImage ? (
                  <img src={userAvatar} alt="Foto Profil" className="w-full h-full object-cover" />
                ) : userAvatar ? (
                  <span className="text-4xl">{userAvatar}</span>
                ) : (
                  <span className="text-3xl font-extrabold text-indigo-400">
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </span>
                )}
              </div>
            </div>

            {/* Change Avatar Overlay Button */}
            <button
              type="button"
              onClick={() => setShowAvatarOptions(!showAvatarOptions)}
              className="absolute -bottom-1 -right-1 p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg border border-slate-900 transition-all active:scale-95 flex items-center justify-center"
              title="Ganti Foto Profil"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          <div>
            <h4 className="font-bold text-lg text-slate-100">{user.name || user.username}</h4>
            <p className="text-xs text-slate-400">@{user.username || 'user'}</p>
          </div>

          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" /> Member Terverifikasi
          </span>
        </div>

        {/* Avatar Options Selector Drawer */}
        {showAvatarOptions && (
          <div className="p-4 rounded-2xl bg-slate-950 border border-indigo-500/30 space-y-3 animate-fade-in">
            <div className="flex items-center justify-between">
              <h5 className="text-xs font-bold text-indigo-400">Pilih Foto Profil Baru</h5>
              <button
                type="button"
                onClick={() => setShowAvatarOptions(false)}
                className="text-[11px] text-slate-400 hover:text-white"
              >
                Tutup
              </button>
            </div>

            {/* Custom Gallery Upload Button */}
            <div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2.5 px-3 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 font-semibold text-xs transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Image className="w-4 h-4 text-indigo-400" />
                <span>📁 Unggah Foto Dari Galeri HP / PC</span>
              </button>
            </div>

            {/* Preset Avatars List */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-2">Atau Pilih Avatar Bawaan APK:</label>
              <div className="grid grid-cols-4 gap-2">
                {presetAvatars.map((avatar) => (
                  <button
                    key={avatar}
                    type="button"
                    onClick={() => handleSelectPreset(avatar)}
                    className={`h-11 rounded-xl text-xl flex items-center justify-center border transition-all ${
                      userAvatar === avatar
                        ? 'bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-900/40 scale-105'
                        : 'bg-slate-900 border-slate-800 hover:bg-slate-800 text-slate-200'
                    }`}
                  >
                    {avatar}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Details List */}
        <div className="space-y-2.5 p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80 text-xs">
          <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
            <span className="text-slate-400 flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-indigo-400" /> Email</span>
            <span className="font-semibold text-slate-200 truncate max-w-[180px]">{user.email}</span>
          </div>
          <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
            <span className="text-slate-400 flex items-center gap-1.5"><Key className="w-3.5 h-3.5 text-purple-400" /> Kode Referral Anda</span>
            <span className="font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">{user.referral_code || 'REF-88992'}</span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-slate-400 flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-amber-400" /> Status Akun</span>
            <span className="font-bold text-emerald-400">Aktif & Cerdas</span>
          </div>
        </div>

        {/* Logout Button */}
        <button
          type="button"
          onClick={onLogout}
          className="w-full py-3 rounded-xl font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 transition-all flex items-center justify-center gap-2 active:scale-95"
        >
          <LogOut className="w-4 h-4" /> Keluar Dari Akun
        </button>

      </div>
    </div>,
    document.body
  );
}
