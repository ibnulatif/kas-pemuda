import { useState, useEffect, useRef } from "react";

// ============================================================
// DESIGN SYSTEM & THEME
// ============================================================
const theme = {
  colors: {
    primary: "#00D4AA",
    primaryDark: "#00A886",
    primaryLight: "#00FFCC",
    accent: "#FF6B35",
    accentSoft: "#FF8C5A",
    dark: "#0A0F1E",
    darkCard: "#111827",
    darkBorder: "#1E2D3D",
    darkMid: "#162032",
    text: "#E8EDF5",
    textMuted: "#7A8FA6",
    textDim: "#4A5F75",
    success: "#22C55E",
    warning: "#F59E0B",
    danger: "#EF4444",
    info: "#3B82F6",
  }
};

// ============================================================
// MOCK DATA
// ============================================================
const mockData = {
  stats: {
    saldo: 4750000,
    pemasukan: 8200000,
    pengeluaran: 3450000,
    tunggakan: 1800000,
    totalAnggota: 48,
    anggotaAktif: 42,
  },
  anggota: [
    { id: 1, nama: "Ahmad Fauzi", hp: "081234567890", alamat: "Jl. Merdeka No. 12", bergabung: "2022-01-15", status: "aktif", tunggakan: 0, foto: null },
    { id: 2, nama: "Budi Santoso", hp: "082345678901", alamat: "Jl. Pahlawan No. 5", bergabung: "2022-03-20", status: "aktif", tunggakan: 150000, foto: null },
    { id: 3, nama: "Citra Dewi", hp: "083456789012", alamat: "Jl. Sudirman No. 8", bergabung: "2022-02-10", status: "aktif", tunggakan: 0, foto: null },
    { id: 4, nama: "Dani Prasetyo", hp: "084567890123", alamat: "Jl. Diponegoro No. 3", bergabung: "2021-11-05", status: "aktif", tunggakan: 300000, foto: null },
    { id: 5, nama: "Eka Putri", hp: "085678901234", alamat: "Jl. Gatot Subroto No. 7", bergabung: "2023-01-20", status: "aktif", tunggakan: 0, foto: null },
    { id: 6, nama: "Fajar Nugroho", hp: "086789012345", alamat: "Jl. Ahmad Yani No. 15", bergabung: "2021-08-10", status: "tidak aktif", tunggakan: 450000, foto: null },
    { id: 7, nama: "Gina Rahayu", hp: "087890123456", alamat: "Jl. Pemuda No. 22", bergabung: "2022-06-05", status: "aktif", tunggakan: 150000, foto: null },
    { id: 8, nama: "Hendra Wijaya", hp: "088901234567", alamat: "Jl. Kebangkitan No. 9", bergabung: "2023-03-12", status: "aktif", tunggakan: 0, foto: null },
  ],
  transaksi: [
    { id: 1, jenis: "pemasukan", kategori: "Iuran Anggota", nominal: 150000, tanggal: "2025-06-01", keterangan: "Iuran Juni - Ahmad Fauzi", status: "lunas" },
    { id: 2, jenis: "pengeluaran", kategori: "Konsumsi", nominal: 250000, tanggal: "2025-06-02", keterangan: "Snack rapat bulanan", status: null },
    { id: 3, jenis: "pemasukan", kategori: "Donasi", nominal: 500000, tanggal: "2025-06-03", keterangan: "Donasi alumni", status: "lunas" },
    { id: 4, jenis: "pengeluaran", kategori: "Kegiatan", nominal: 800000, tanggal: "2025-06-04", keterangan: "Outbound pemuda", status: null },
    { id: 5, jenis: "pemasukan", kategori: "Iuran Anggota", nominal: 150000, tanggal: "2025-06-05", keterangan: "Iuran Juni - Citra Dewi", status: "lunas" },
    { id: 6, jenis: "pengeluaran", kategori: "Operasional", nominal: 120000, tanggal: "2025-06-05", keterangan: "Print dokumen", status: null },
  ],
  grafikBulanan: [
    { bulan: "Jan", pemasukan: 2100000, pengeluaran: 800000 },
    { bulan: "Feb", pemasukan: 1800000, pengeluaran: 950000 },
    { bulan: "Mar", pemasukan: 2400000, pengeluaran: 1200000 },
    { bulan: "Apr", pemasukan: 1950000, pengeluaran: 750000 },
    { bulan: "Mei", pemasukan: 2200000, pengeluaran: 1100000 },
    { bulan: "Jun", pemasukan: 1750000, pengeluaran: 650000 },
  ],
  qrList: [
    { id: 1, nama: "BCA - Kas Pemuda", tipe: "Bank Transfer", detail: "1234567890", penerima: "Pemuda Merdeka", aktif: true },
    { id: 2, nama: "Dana", tipe: "Dana", detail: "081234567890", penerima: "Ahmad Fauzi", aktif: true },
    { id: 3, nama: "QRIS Utama", tipe: "QRIS", detail: "00020101021226670016...", penerima: "Pemuda Merdeka", aktif: true },
  ],
  iuran: {
    nominal: 150000,
    periode: "Bulanan",
    tanggalTagih: 1,
  }
};

// ============================================================
// UTILITY FUNCTIONS
// ============================================================
const formatRupiah = (nominal) => {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(nominal);
};

const formatTanggal = (tgl) => {
  return new Date(tgl).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
};

// ============================================================
// GLOBAL STYLES
// ============================================================
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --primary: #00D4AA;
      --primary-dark: #00A886;
      --accent: #FF6B35;
      --dark: #0A0F1E;
      --dark-card: #111827;
      --dark-border: #1E2D3D;
      --dark-mid: #162032;
      --text: #E8EDF5;
      --text-muted: #7A8FA6;
      --success: #22C55E;
      --warning: #F59E0B;
      --danger: #EF4444;
      --info: #3B82F6;
    }

    body {
      font-family: 'Sora', sans-serif;
      background: var(--dark);
      color: var(--text);
      min-height: 100vh;
      overflow-x: hidden;
    }

    ::-webkit-scrollbar { width: 4px; height: 4px; }
    ::-webkit-scrollbar-track { background: var(--dark); }
    ::-webkit-scrollbar-thumb { background: var(--dark-border); border-radius: 2px; }

    .mono { font-family: 'JetBrains Mono', monospace; }

    /* Animations */
    @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes slideIn { from { opacity: 0; transform: translateX(-16px); } to { opacity: 1; transform: translateX(0); } }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
    @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
    @keyframes glow { 0%, 100% { box-shadow: 0 0 20px rgba(0,212,170,0.2); } 50% { box-shadow: 0 0 40px rgba(0,212,170,0.5); } }
    @keyframes countUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

    .fade-in { animation: fadeIn 0.4s ease forwards; }
    .slide-in { animation: slideIn 0.3s ease forwards; }

    /* Cards */
    .card {
      background: var(--dark-card);
      border: 1px solid var(--dark-border);
      border-radius: 16px;
      padding: 20px;
      transition: all 0.2s ease;
    }
    .card:hover { border-color: rgba(0,212,170,0.3); }

    /* Buttons */
    .btn-primary {
      background: linear-gradient(135deg, var(--primary), var(--primary-dark));
      color: #000;
      border: none;
      border-radius: 10px;
      padding: 10px 20px;
      font-family: 'Sora', sans-serif;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 25px rgba(0,212,170,0.35); }

    .btn-secondary {
      background: var(--dark-mid);
      color: var(--text);
      border: 1px solid var(--dark-border);
      border-radius: 10px;
      padding: 10px 20px;
      font-family: 'Sora', sans-serif;
      font-weight: 500;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .btn-secondary:hover { border-color: var(--primary); color: var(--primary); }

    .btn-danger {
      background: rgba(239,68,68,0.1);
      color: var(--danger);
      border: 1px solid rgba(239,68,68,0.3);
      border-radius: 10px;
      padding: 8px 16px;
      font-family: 'Sora', sans-serif;
      font-weight: 500;
      font-size: 13px;
      cursor: pointer;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .btn-danger:hover { background: rgba(239,68,68,0.2); }

    /* Inputs */
    .input-field {
      background: var(--dark-mid);
      border: 1px solid var(--dark-border);
      border-radius: 10px;
      padding: 10px 14px;
      color: var(--text);
      font-family: 'Sora', sans-serif;
      font-size: 14px;
      width: 100%;
      outline: none;
      transition: all 0.2s ease;
    }
    .input-field:focus { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(0,212,170,0.1); }
    .input-field::placeholder { color: var(--text-muted); }
    select.input-field option { background: var(--dark-card); }

    /* Badge */
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 10px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .badge-success { background: rgba(34,197,94,0.15); color: var(--success); }
    .badge-danger { background: rgba(239,68,68,0.15); color: var(--danger); }
    .badge-warning { background: rgba(245,158,11,0.15); color: var(--warning); }
    .badge-info { background: rgba(59,130,246,0.15); color: var(--info); }

    /* Table */
    .table-wrapper { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    th {
      text-align: left;
      padding: 10px 14px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--text-muted);
      border-bottom: 1px solid var(--dark-border);
      white-space: nowrap;
    }
    td {
      padding: 12px 14px;
      font-size: 13.5px;
      border-bottom: 1px solid rgba(30,45,61,0.5);
      color: var(--text);
    }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: rgba(0,212,170,0.03); }

    /* Modal */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.7);
      backdrop-filter: blur(6px);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      animation: fadeIn 0.2s ease;
    }
    .modal {
      background: var(--dark-card);
      border: 1px solid var(--dark-border);
      border-radius: 20px;
      padding: 28px;
      width: 100%;
      max-width: 520px;
      max-height: 90vh;
      overflow-y: auto;
      animation: fadeIn 0.3s ease;
    }

    /* Sidebar */
    .sidebar {
      width: 240px;
      min-height: 100vh;
      background: var(--dark-card);
      border-right: 1px solid var(--dark-border);
      display: flex;
      flex-direction: column;
      position: fixed;
      left: 0;
      top: 0;
      bottom: 0;
      z-index: 100;
      transition: transform 0.3s ease;
    }

    /* Main content */
    .main-content {
      margin-left: 240px;
      min-height: 100vh;
      padding: 24px;
      background: var(--dark);
    }

    @media (max-width: 768px) {
      .sidebar { transform: translateX(-100%); }
      .sidebar.open { transform: translateX(0); }
      .main-content { margin-left: 0; padding: 16px; }
    }

    /* Stat Card */
    .stat-card {
      background: var(--dark-card);
      border: 1px solid var(--dark-border);
      border-radius: 16px;
      padding: 20px;
      position: relative;
      overflow: hidden;
      transition: all 0.3s ease;
    }
    .stat-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, transparent 60%, rgba(0,212,170,0.04));
      pointer-events: none;
    }
    .stat-card:hover { transform: translateY(-2px); border-color: rgba(0,212,170,0.25); }

    /* Chart bars */
    .chart-bar {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      flex: 1;
    }
    .bar-container {
      width: 100%;
      display: flex;
      align-items: flex-end;
      gap: 3px;
      height: 120px;
    }
    .bar {
      flex: 1;
      border-radius: 4px 4px 0 0;
      transition: height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    /* Notification dot */
    .notif-dot {
      width: 8px;
      height: 8px;
      background: var(--danger);
      border-radius: 50%;
      display: inline-block;
      animation: pulse 2s infinite;
    }

    /* QR Code Mock */
    .qr-mock {
      width: 160px;
      height: 160px;
      background: white;
      border-radius: 12px;
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      grid-template-rows: repeat(7, 1fr);
      gap: 2px;
      padding: 12px;
    }
    .qr-cell {
      border-radius: 2px;
    }

    /* Progress bar */
    .progress-bar {
      height: 6px;
      background: var(--dark-mid);
      border-radius: 3px;
      overflow: hidden;
    }
    .progress-fill {
      height: 100%;
      border-radius: 3px;
      background: linear-gradient(90deg, var(--primary), var(--primary-dark));
      transition: width 0.8s ease;
    }

    /* Avatar */
    .avatar {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 13px;
      flex-shrink: 0;
    }

    /* Toggle Switch */
    .toggle {
      position: relative;
      width: 44px;
      height: 24px;
      cursor: pointer;
    }
    .toggle input { display: none; }
    .toggle-slider {
      position: absolute;
      inset: 0;
      background: var(--dark-border);
      border-radius: 12px;
      transition: 0.3s;
    }
    .toggle-slider::before {
      content: '';
      position: absolute;
      width: 18px;
      height: 18px;
      left: 3px;
      top: 3px;
      background: white;
      border-radius: 50%;
      transition: 0.3s;
    }
    .toggle input:checked + .toggle-slider { background: var(--primary); }
    .toggle input:checked + .toggle-slider::before { transform: translateX(20px); }

    /* Nav item */
    .nav-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 16px;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.2s ease;
      font-size: 13.5px;
      font-weight: 500;
      color: var(--text-muted);
      text-decoration: none;
      position: relative;
    }
    .nav-item:hover { background: var(--dark-mid); color: var(--text); }
    .nav-item.active {
      background: rgba(0,212,170,0.1);
      color: var(--primary);
      border-right: 2px solid var(--primary);
    }
    .nav-item.active::before {
      content: '';
      position: absolute;
      left: 0;
      top: 25%;
      bottom: 25%;
      width: 3px;
      background: var(--primary);
      border-radius: 0 3px 3px 0;
    }

    /* Gradient text */
    .gradient-text {
      background: linear-gradient(135deg, var(--primary), #00FFC6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* Glow effect */
    .glow-primary { box-shadow: 0 0 30px rgba(0,212,170,0.2); }

    /* Section header */
    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
      flex-wrap: wrap;
      gap: 12px;
    }

    /* Toast */
    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: var(--dark-card);
      border: 1px solid var(--primary);
      border-radius: 12px;
      padding: 14px 20px;
      display: flex;
      align-items: center;
      gap: 10px;
      z-index: 9999;
      animation: slideIn 0.3s ease;
      box-shadow: 0 8px 32px rgba(0,0,0,0.4);
      min-width: 280px;
    }

    /* Tab */
    .tab-bar {
      display: flex;
      gap: 4px;
      background: var(--dark-mid);
      border-radius: 12px;
      padding: 4px;
    }
    .tab {
      flex: 1;
      padding: 8px 14px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      border: none;
      transition: all 0.2s ease;
      font-family: 'Sora', sans-serif;
      color: var(--text-muted);
      background: transparent;
    }
    .tab.active {
      background: var(--dark-card);
      color: var(--primary);
    }

    /* Chip */
    .chip {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid transparent;
      transition: all 0.2s;
      background: var(--dark-mid);
      color: var(--text-muted);
    }
    .chip.active { background: rgba(0,212,170,0.1); color: var(--primary); border-color: rgba(0,212,170,0.3); }

    /* Search */
    .search-wrapper {
      position: relative;
    }
    .search-wrapper .search-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
    }
    .search-wrapper input {
      padding-left: 38px;
    }

    /* Responsive Grid */
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }

    @media (max-width: 1200px) { .grid-4 { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 900px) { .grid-3 { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 640px) {
      .grid-4, .grid-3, .grid-2 { grid-template-columns: 1fr; }
      .main-content { padding: 12px; }
    }
  `}</style>
);

// ============================================================
// ICONS (SVG inline)
// ============================================================
const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const icons = {
    dashboard: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
    users: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    dues: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
    income: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
    expense: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>,
    qr: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="3" width="6" height="6"/><rect x="15" y="3" width="6" height="6"/><rect x="3" y="15" width="6" height="6"/><path d="M15 15h3v3h3v-3m0-3h-6v3"/><rect x="4" y="4" width="4" height="4"/><rect x="16" y="4" width="4" height="4"/><rect x="4" y="16" width="4" height="4"/></svg>,
    scan: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></svg>,
    report: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
    settings: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    bell: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    edit: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    trash: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>,
    download: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
    upload: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
    x: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
    chevronRight: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>,
    wallet: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/></svg>,
    alert: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    print: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>,
    refresh: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>,
    sheets: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>,
    phone: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.49 2 2 0 0 1 3.6 1.28h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.08 6.08l1.97-1.97a2 2 0 0 1 2.11-.45c.908.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    lock: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
    eye: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    copy: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>,
    arrowUp: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>,
    arrowDown: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>,
    calendar: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    filter: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
  };
  return icons[name] || null;
};

// ============================================================
// COMPONENTS
// ============================================================

// Mini QR Mock
const QRMock = ({ size = 120, data = "KAS" }) => {
  const pattern = [
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0],
    [1,0,1,1,0,1,1,1,0,1,0,1,1,0,1,1,0],
    [0,0,0,0,0,0,0,0,1,0,0,1,0,1,0,0,1],
    [1,1,1,1,1,1,1,0,0,0,1,0,1,1,0,1,1],
    [1,0,0,0,0,0,1,0,1,0,0,1,0,0,0,0,0],
    [1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,1,0],
    [1,0,1,1,1,0,1,0,0,0,0,1,0,1,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,0,1],
    [1,0,0,0,0,0,1,0,0,1,0,0,0,1,0,0,0],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,0,1],
  ];
  const cellSize = size / 17;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ borderRadius: 8 }}>
      <rect width={size} height={size} fill="white"/>
      {pattern.map((row, r) => row.map((cell, c) => cell ? (
        <rect key={`${r}-${c}`} x={c * cellSize} y={r * cellSize} width={cellSize} height={cellSize} fill="#111"/>
      ) : null))}
    </svg>
  );
};

// Stat Card
const StatCard = ({ label, value, icon, color, sub, trend }) => (
  <div className="stat-card fade-in">
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
      <div style={{
        width: 44, height: 44, borderRadius: 12,
        background: `${color}1A`,
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <Icon name={icon} color={color} size={20}/>
      </div>
      {trend && (
        <span style={{
          fontSize: 11, fontWeight: 600, color: trend > 0 ? theme.colors.success : theme.colors.danger,
          background: trend > 0 ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)",
          padding: "3px 8px", borderRadius: 20, display: "flex", alignItems: "center", gap: 3
        }}>
          <Icon name={trend > 0 ? "arrowUp" : "arrowDown"} size={10} color={trend > 0 ? theme.colors.success : theme.colors.danger}/>
          {Math.abs(trend)}%
        </span>
      )}
    </div>
    <div style={{ fontSize: 22, fontWeight: 700, color: theme.colors.text, marginBottom: 4 }}>{value}</div>
    <div style={{ fontSize: 12, color: theme.colors.textMuted, fontWeight: 500 }}>{label}</div>
    {sub && <div style={{ fontSize: 11, color: color, marginTop: 6, fontWeight: 500 }}>{sub}</div>}
  </div>
);

// Bar Chart
const BarChart = ({ data }) => {
  const maxVal = Math.max(...data.map(d => Math.max(d.pemasukan, d.pengeluaran)));
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 130, marginTop: 16 }}>
      {data.map((d, i) => (
        <div key={i} className="chart-bar">
          <div className="bar-container">
            <div className="bar" style={{
              height: `${(d.pemasukan / maxVal) * 100}%`,
              background: "linear-gradient(to top, #00D4AA, #00FFC6)",
              opacity: 0.9
            }}/>
            <div className="bar" style={{
              height: `${(d.pengeluaran / maxVal) * 100}%`,
              background: "linear-gradient(to top, #FF6B35, #FF8C5A)",
              opacity: 0.8
            }}/>
          </div>
          <span style={{ fontSize: 10, color: theme.colors.textMuted, fontWeight: 500 }}>{d.bulan}</span>
        </div>
      ))}
    </div>
  );
};

// Toast Notification
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, []);
  const colors = { success: theme.colors.success, error: theme.colors.danger, info: theme.colors.primary };
  return (
    <div className="toast">
      <div style={{ color: colors[type] || theme.colors.primary }}>
        <Icon name={type === "success" ? "check" : type === "error" ? "x" : "bell"} size={18}/>
      </div>
      <span style={{ fontSize: 13, fontWeight: 500 }}>{message}</span>
      <button onClick={onClose} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: theme.colors.textMuted }}>
        <Icon name="x" size={14}/>
      </button>
    </div>
  );
};

// Modal
const Modal = ({ title, onClose, children, width = 520 }) => (
  <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
    <div className="modal" style={{ maxWidth: width }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h3 style={{ fontSize: 17, fontWeight: 700 }}>{title}</h3>
        <button onClick={onClose} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid var(--dark-border)", borderRadius: 8, width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: theme.colors.textMuted }}>
          <Icon name="x" size={16}/>
        </button>
      </div>
      {children}
    </div>
  </div>
);

// Form Group
const FormGroup = ({ label, children }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: theme.colors.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</label>
    {children}
  </div>
);

// Avatar Component
const AvatarIcon = ({ name, size = 36, color = "#00D4AA" }) => {
  const initials = name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
  const colors = ["#00D4AA", "#FF6B35", "#3B82F6", "#F59E0B", "#8B5CF6", "#EC4899"];
  const col = colors[name.charCodeAt(0) % colors.length];
  return (
    <div className="avatar" style={{ width: size, height: size, background: `${col}20`, color: col, fontSize: size * 0.36 }}>
      {initials}
    </div>
  );
};

// ============================================================
// PAGE: DASHBOARD
// ============================================================
const Dashboard = ({ showToast }) => {
  const { stats, grafikBulanan, transaksi, anggota } = mockData;
  const tunggakanAnggota = anggota.filter(a => a.tunggakan > 0);

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>
          Selamat datang, <span className="gradient-text">Bendahara</span> 👋
        </h1>
        <p style={{ color: theme.colors.textMuted, fontSize: 14 }}>
          Senin, 7 Juni 2025 — Ringkasan kas hari ini
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="Total Saldo Kas" value={formatRupiah(stats.saldo)} icon="wallet" color={theme.colors.primary} trend={12} sub="↑ Meningkat bulan ini"/>
        <StatCard label="Total Pemasukan" value={formatRupiah(stats.pemasukan)} icon="income" color={theme.colors.success} trend={8}/>
        <StatCard label="Total Pengeluaran" value={formatRupiah(stats.pengeluaran)} icon="expense" color={theme.colors.accent} trend={-3}/>
        <StatCard label="Total Tunggakan" value={formatRupiah(stats.tunggakan)} icon="alert" color={theme.colors.danger} sub={`${tunggakanAnggota.length} anggota menunggak`}/>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 16, marginBottom: 16 }}>
        {/* Chart */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>Grafik Kas Bulanan</h3>
              <p style={{ fontSize: 12, color: theme.colors.textMuted }}>Pemasukan vs Pengeluaran 2025</p>
            </div>
            <div style={{ display: "flex", gap: 16, fontSize: 11, color: theme.colors.textMuted }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: theme.colors.primary, display: "inline-block" }}/>
                Pemasukan
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: theme.colors.accent, display: "inline-block" }}/>
                Pengeluaran
              </span>
            </div>
          </div>
          <BarChart data={grafikBulanan}/>
        </div>

        {/* Quick Stats */}
        <div className="card">
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Ringkasan Anggota</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: theme.colors.textMuted }}>Anggota Aktif</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: theme.colors.success }}>{stats.anggotaAktif}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(stats.anggotaAktif / stats.totalAnggota) * 100}%` }}/>
              </div>
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: theme.colors.textMuted }}>Sudah Bayar Iuran</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: theme.colors.primary }}>36</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: "75%", background: "linear-gradient(90deg, #3B82F6, #60A5FA)" }}/>
              </div>
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: theme.colors.textMuted }}>Menunggak</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: theme.colors.danger }}>{tunggakanAnggota.length}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(tunggakanAnggota.length / stats.totalAnggota) * 100}%`, background: "linear-gradient(90deg, #EF4444, #F87171)" }}/>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid var(--dark-border)" }}>
            <div style={{ fontSize: 12, color: theme.colors.textMuted, fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.5px" }}>Iuran Aktif</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: theme.colors.primary }}>{formatRupiah(mockData.iuran.nominal)}</div>
            <div style={{ fontSize: 12, color: theme.colors.textMuted }}>per {mockData.iuran.periode}</div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Recent Transactions */}
        <div className="card">
          <div className="section-header">
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>Transaksi Terbaru</h3>
            <button className="btn-secondary" style={{ padding: "6px 12px", fontSize: 12 }}>Lihat Semua</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {transaksi.slice(0, 5).map(t => (
              <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid rgba(30,45,61,0.5)" }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                  background: t.jenis === "pemasukan" ? "rgba(34,197,94,0.1)" : "rgba(255,107,53,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  <Icon name={t.jenis === "pemasukan" ? "arrowDown" : "arrowUp"} size={16} color={t.jenis === "pemasukan" ? theme.colors.success : theme.colors.accent}/>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.keterangan}</div>
                  <div style={{ fontSize: 11, color: theme.colors.textMuted }}>{t.kategori} · {formatTanggal(t.tanggal)}</div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: t.jenis === "pemasukan" ? theme.colors.success : theme.colors.accent, flexShrink: 0 }}>
                  {t.jenis === "pemasukan" ? "+" : "-"}{formatRupiah(t.nominal)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tunggakan Anggota */}
        <div className="card">
          <div className="section-header">
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>Anggota Menunggak</h3>
            <span className="badge badge-danger">{tunggakanAnggota.length} anggota</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {tunggakanAnggota.map(a => (
              <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", background: "rgba(239,68,68,0.04)", borderRadius: 10, border: "1px solid rgba(239,68,68,0.1)" }}>
                <AvatarIcon name={a.nama} size={34}/>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{a.nama}</div>
                  <div style={{ fontSize: 11, color: theme.colors.textMuted }}>{a.hp}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: theme.colors.danger }}>{formatRupiah(a.tunggakan)}</div>
                  <div style={{ fontSize: 10, color: theme.colors.textMuted }}>tunggakan</div>
                </div>
                <button className="btn-primary" style={{ padding: "6px 12px", fontSize: 11 }} onClick={() => showToast("Reminder terkirim!", "success")}>
                  Ingatkan
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// PAGE: ANGGOTA
// ============================================================
const Anggota = ({ showToast }) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("semua");
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [anggota, setAnggota] = useState(mockData.anggota);
  const [form, setForm] = useState({ nama: "", hp: "", alamat: "", status: "aktif", bergabung: new Date().toISOString().split("T")[0], catatan: "" });

  const filtered = anggota.filter(a => {
    const matchSearch = a.nama.toLowerCase().includes(search.toLowerCase()) || a.hp.includes(search);
    const matchFilter = filter === "semua" || a.status === filter;
    return matchSearch && matchFilter;
  });

  const handleSave = () => {
    if (!form.nama) return showToast("Nama wajib diisi!", "error");
    if (editData) {
      setAnggota(prev => prev.map(a => a.id === editData.id ? { ...a, ...form } : a));
      showToast("Anggota berhasil diperbarui!", "success");
    } else {
      setAnggota(prev => [...prev, { ...form, id: Date.now(), tunggakan: 0, foto: null }]);
      showToast("Anggota berhasil ditambahkan!", "success");
    }
    setShowModal(false);
    setForm({ nama: "", hp: "", alamat: "", status: "aktif", bergabung: new Date().toISOString().split("T")[0], catatan: "" });
    setEditData(null);
  };

  const handleEdit = (a) => {
    setEditData(a);
    setForm({ nama: a.nama, hp: a.hp, alamat: a.alamat, status: a.status, bergabung: a.bergabung, catatan: a.catatan || "" });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    setAnggota(prev => prev.filter(a => a.id !== id));
    showToast("Anggota dihapus!", "success");
  };

  return (
    <div className="fade-in">
      <div className="section-header">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 2 }}>Data Anggota</h1>
          <p style={{ color: theme.colors.textMuted, fontSize: 13 }}>{anggota.length} anggota terdaftar</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-secondary"><Icon name="upload" size={15}/>Import Excel</button>
          <button className="btn-secondary"><Icon name="download" size={15}/>Export Excel</button>
          <button className="btn-primary" onClick={() => { setEditData(null); setShowModal(true); }}>
            <Icon name="plus" size={15}/>Tambah Anggota
          </button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <div className="search-wrapper" style={{ flex: 1, minWidth: 200 }}>
            <span className="search-icon"><Icon name="search" size={14}/></span>
            <input className="input-field" placeholder="Cari nama atau nomor HP..." value={search} onChange={e => setSearch(e.target.value)}/>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {["semua", "aktif", "tidak aktif"].map(f => (
              <button key={f} className={`chip ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Anggota</th>
                <th>Nomor HP</th>
                <th>Bergabung</th>
                <th>Status</th>
                <th>Tunggakan</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <AvatarIcon name={a.nama} size={34}/>
                      <div>
                        <div style={{ fontWeight: 600 }}>{a.nama}</div>
                        <div style={{ fontSize: 11, color: theme.colors.textMuted }}>{a.alamat}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="mono" style={{ fontSize: 13 }}>{a.hp}</span></td>
                  <td style={{ color: theme.colors.textMuted }}>{formatTanggal(a.bergabung)}</td>
                  <td>
                    <span className={`badge ${a.status === "aktif" ? "badge-success" : "badge-danger"}`}>
                      {a.status === "aktif" ? "● Aktif" : "○ Non-aktif"}
                    </span>
                  </td>
                  <td>
                    {a.tunggakan > 0
                      ? <span style={{ color: theme.colors.danger, fontWeight: 600 }}>{formatRupiah(a.tunggakan)}</span>
                      : <span style={{ color: theme.colors.success, fontWeight: 600 }}>Lunas ✓</span>
                    }
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="btn-secondary" style={{ padding: "5px 10px" }} onClick={() => handleEdit(a)}>
                        <Icon name="edit" size={13}/>
                      </button>
                      <button className="btn-danger" style={{ padding: "5px 10px" }} onClick={() => handleDelete(a.id)}>
                        <Icon name="trash" size={13}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: 40, color: theme.colors.textMuted }}>
              <Icon name="users" size={40} color={theme.colors.textDim}/>
              <p style={{ marginTop: 12 }}>Tidak ada anggota ditemukan</p>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <Modal title={editData ? "Edit Anggota" : "Tambah Anggota Baru"} onClose={() => { setShowModal(false); setEditData(null); }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ gridColumn: "1/-1" }}>
              <FormGroup label="Nama Lengkap">
                <input className="input-field" placeholder="Ahmad Fauzi" value={form.nama} onChange={e => setForm({...form, nama: e.target.value})}/>
              </FormGroup>
            </div>
            <FormGroup label="Nomor HP">
              <input className="input-field" placeholder="08xxxxxxxxxx" value={form.hp} onChange={e => setForm({...form, hp: e.target.value})}/>
            </FormGroup>
            <FormGroup label="Tanggal Bergabung">
              <input className="input-field" type="date" value={form.bergabung} onChange={e => setForm({...form, bergabung: e.target.value})}/>
            </FormGroup>
            <div style={{ gridColumn: "1/-1" }}>
              <FormGroup label="Alamat">
                <input className="input-field" placeholder="Jl. Merdeka No. 1" value={form.alamat} onChange={e => setForm({...form, alamat: e.target.value})}/>
              </FormGroup>
            </div>
            <FormGroup label="Status">
              <select className="input-field" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                <option value="aktif">Aktif</option>
                <option value="tidak aktif">Tidak Aktif</option>
              </select>
            </FormGroup>
            <FormGroup label="Catatan">
              <input className="input-field" placeholder="Opsional..." value={form.catatan} onChange={e => setForm({...form, catatan: e.target.value})}/>
            </FormGroup>
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
            <button className="btn-secondary" onClick={() => setShowModal(false)}>Batal</button>
            <button className="btn-primary" onClick={handleSave}>
              <Icon name="check" size={15}/>{editData ? "Simpan Perubahan" : "Tambah Anggota"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ============================================================
// PAGE: TRANSAKSI (Pemasukan & Pengeluaran)
// ============================================================
const Transaksi = ({ showToast }) => {
  const [activeTab, setActiveTab] = useState("pemasukan");
  const [showModal, setShowModal] = useState(false);
  const [transaksi, setTransaksi] = useState(mockData.transaksi);
  const [form, setForm] = useState({ tanggal: new Date().toISOString().split("T")[0], nominal: "", keterangan: "", kategori: "" });

  const kategoriPemasukan = ["Iuran Anggota", "Donasi", "Sponsorship", "Penjualan", "Lainnya"];
  const kategoriPengeluaran = ["Konsumsi", "Kegiatan", "Transportasi", "Perlengkapan", "Sosial", "Operasional", "Lainnya"];

  const filtered = transaksi.filter(t => t.jenis === activeTab);

  const handleSave = () => {
    if (!form.nominal || !form.kategori) return showToast("Lengkapi form terlebih dahulu!", "error");
    setTransaksi(prev => [...prev, { ...form, id: Date.now(), jenis: activeTab, nominal: parseInt(form.nominal) }]);
    showToast(`${activeTab === "pemasukan" ? "Pemasukan" : "Pengeluaran"} berhasil dicatat!`, "success");
    setShowModal(false);
    setForm({ tanggal: new Date().toISOString().split("T")[0], nominal: "", keterangan: "", kategori: "" });
  };

  const totalJenis = filtered.reduce((a, b) => a + b.nominal, 0);

  return (
    <div className="fade-in">
      <div className="section-header">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 2 }}>Transaksi Kas</h1>
          <p style={{ color: theme.colors.textMuted, fontSize: 13 }}>Kelola pemasukan dan pengeluaran</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Icon name="plus" size={15}/>Tambah Transaksi
        </button>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <div className="card" style={{ flex: 1, borderColor: activeTab === "pemasukan" ? "rgba(34,197,94,0.3)" : "transparent" }}>
          <div style={{ fontSize: 12, color: theme.colors.textMuted, marginBottom: 4 }}>Total Pemasukan</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.colors.success }}>
            {formatRupiah(transaksi.filter(t => t.jenis === "pemasukan").reduce((a, b) => a + b.nominal, 0))}
          </div>
        </div>
        <div className="card" style={{ flex: 1, borderColor: activeTab === "pengeluaran" ? "rgba(255,107,53,0.3)" : "transparent" }}>
          <div style={{ fontSize: 12, color: theme.colors.textMuted, marginBottom: 4 }}>Total Pengeluaran</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.colors.accent }}>
            {formatRupiah(transaksi.filter(t => t.jenis === "pengeluaran").reduce((a, b) => a + b.nominal, 0))}
          </div>
        </div>
        <div className="card" style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: theme.colors.textMuted, marginBottom: 4 }}>Saldo Bersih</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.colors.primary }}>
            {formatRupiah(transaksi.filter(t => t.jenis === "pemasukan").reduce((a, b) => a + b.nominal, 0) - transaksi.filter(t => t.jenis === "pengeluaran").reduce((a, b) => a + b.nominal, 0))}
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ marginBottom: 16 }}>
          <div className="tab-bar" style={{ width: "fit-content" }}>
            <button className={`tab ${activeTab === "pemasukan" ? "active" : ""}`} onClick={() => setActiveTab("pemasukan")}>
              ↓ Pemasukan
            </button>
            <button className={`tab ${activeTab === "pengeluaran" ? "active" : ""}`} onClick={() => setActiveTab("pengeluaran")}>
              ↑ Pengeluaran
            </button>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Kategori</th>
                <th>Keterangan</th>
                <th>Nominal</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id}>
                  <td style={{ color: theme.colors.textMuted }}>{formatTanggal(t.tanggal)}</td>
                  <td><span className="badge badge-info">{t.kategori}</span></td>
                  <td>{t.keterangan}</td>
                  <td style={{ fontWeight: 700, color: t.jenis === "pemasukan" ? theme.colors.success : theme.colors.accent }}>
                    {t.jenis === "pemasukan" ? "+" : "-"}{formatRupiah(t.nominal)}
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="btn-secondary" style={{ padding: "5px 10px" }}>
                        <Icon name="edit" size={13}/>
                      </button>
                      <button className="btn-danger" style={{ padding: "5px 10px" }} onClick={() => {
                        setTransaksi(prev => prev.filter(x => x.id !== t.id));
                        showToast("Transaksi dihapus!", "success");
                      }}>
                        <Icon name="trash" size={13}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal title={`Tambah ${activeTab === "pemasukan" ? "Pemasukan" : "Pengeluaran"}`} onClose={() => setShowModal(false)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <FormGroup label="Tanggal">
              <input className="input-field" type="date" value={form.tanggal} onChange={e => setForm({...form, tanggal: e.target.value})}/>
            </FormGroup>
            <FormGroup label="Nominal (Rp)">
              <input className="input-field" type="number" placeholder="0" value={form.nominal} onChange={e => setForm({...form, nominal: e.target.value})}/>
            </FormGroup>
            <div style={{ gridColumn: "1/-1" }}>
              <FormGroup label="Kategori">
                <select className="input-field" value={form.kategori} onChange={e => setForm({...form, kategori: e.target.value})}>
                  <option value="">-- Pilih Kategori --</option>
                  {(activeTab === "pemasukan" ? kategoriPemasukan : kategoriPengeluaran).map(k => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
              </FormGroup>
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <FormGroup label="Keterangan">
                <input className="input-field" placeholder="Deskripsi transaksi..." value={form.keterangan} onChange={e => setForm({...form, keterangan: e.target.value})}/>
              </FormGroup>
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <FormGroup label="Bukti Pembayaran">
                <div style={{ border: "2px dashed var(--dark-border)", borderRadius: 10, padding: "20px", textAlign: "center", cursor: "pointer", color: theme.colors.textMuted }}>
                  <Icon name="upload" size={24} color={theme.colors.textDim}/>
                  <p style={{ fontSize: 13, marginTop: 8 }}>Klik untuk upload atau drag & drop</p>
                  <p style={{ fontSize: 11, color: theme.colors.textDim }}>PNG, JPG, PDF (maks 5MB)</p>
                </div>
              </FormGroup>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
            <button className="btn-secondary" onClick={() => setShowModal(false)}>Batal</button>
            <button className="btn-primary" onClick={handleSave}>
              <Icon name="check" size={15}/>Simpan Transaksi
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ============================================================
// PAGE: QR CODE
// ============================================================
const QRCode = ({ showToast }) => {
  const [qrList, setQrList] = useState(mockData.qrList);
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ nama: "", tipe: "Bank Transfer", detail: "", penerima: "" });

  const tipeList = ["Bank Transfer", "Dana", "OVO", "GoPay", "ShopeePay", "QRIS"];
  const tipeColors = {
    "Bank Transfer": "#1E88E5", "Dana": "#118EEA", "OVO": "#4C3494",
    "GoPay": "#00AED6", "ShopeePay": "#F26522", "QRIS": "#EB5757"
  };

  const handleSave = () => {
    if (!form.nama || !form.detail) return showToast("Lengkapi form!", "error");
    setQrList(prev => [...prev, { ...form, id: Date.now(), aktif: true }]);
    showToast("QR Code berhasil dibuat!", "success");
    setShowModal(false);
    setForm({ nama: "", tipe: "Bank Transfer", detail: "", penerima: "" });
  };

  return (
    <div className="fade-in">
      <div className="section-header">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 2 }}>QR Code Pembayaran</h1>
          <p style={{ color: theme.colors.textMuted, fontSize: 13 }}>Buat dan kelola QR pembayaran untuk anggota</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Icon name="plus" size={15}/>Buat QR Baru
        </button>
      </div>

      <div className="grid-3" style={{ marginBottom: 16 }}>
        {qrList.map(qr => (
          <div key={qr.id} className="card" style={{ cursor: "pointer", border: selected?.id === qr.id ? "1px solid var(--primary)" : undefined }}
            onClick={() => setSelected(qr)}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div style={{
                padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 700,
                background: `${tipeColors[qr.tipe]}20`,
                color: tipeColors[qr.tipe]
              }}>{qr.tipe}</div>
              <span className={`badge ${qr.aktif ? "badge-success" : "badge-danger"}`}>
                {qr.aktif ? "Aktif" : "Nonaktif"}
              </span>
            </div>

            <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
              <div style={{ padding: 12, background: "white", borderRadius: 12, boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>
                <QRMock size={120} data={qr.detail}/>
              </div>
            </div>

            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{qr.nama}</div>
              <div style={{ fontSize: 12, color: theme.colors.textMuted }}>{qr.penerima}</div>
              <div className="mono" style={{ fontSize: 12, color: theme.colors.primary, marginTop: 4 }}>{qr.detail}</div>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn-secondary" style={{ flex: 1, justifyContent: "center" }} onClick={e => { e.stopPropagation(); showToast("QR diunduh sebagai PNG!", "success"); }}>
                <Icon name="download" size={13}/>PNG
              </button>
              <button className="btn-secondary" style={{ flex: 1, justifyContent: "center" }} onClick={e => { e.stopPropagation(); showToast("QR siap cetak!", "success"); }}>
                <Icon name="print" size={13}/>Cetak
              </button>
              <button className="btn-danger" style={{ padding: "8px 10px" }} onClick={e => { e.stopPropagation(); setQrList(prev => prev.filter(q => q.id !== qr.id)); showToast("QR dihapus!", "success"); }}>
                <Icon name="trash" size={13}/>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* QR Detail Preview */}
      {selected && (
        <div className="card" style={{ border: "1px solid rgba(0,212,170,0.3)" }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Preview & Instruksi Pembayaran</h3>
          <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 24, alignItems: "start" }}>
            <div style={{ padding: 16, background: "white", borderRadius: 16, boxShadow: "0 8px 32px rgba(0,0,0,0.3)", textAlign: "center" }}>
              <QRMock size={160}/>
              <div style={{ marginTop: 8, fontSize: 12, color: "#333", fontWeight: 600 }}>Scan untuk Bayar</div>
              <div style={{ fontSize: 10, color: "#666" }}>Pemuda Merdeka</div>
            </div>
            <div>
              <div style={{ display: "flex", flex: 1, flexDirection: "column", gap: 12 }}>
                <div style={{ padding: "12px 16px", background: "var(--dark-mid)", borderRadius: 10, border: "1px solid var(--dark-border)" }}>
                  <div style={{ fontSize: 11, color: theme.colors.textMuted, marginBottom: 4 }}>Metode Pembayaran</div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{selected.tipe}</div>
                </div>
                <div style={{ padding: "12px 16px", background: "var(--dark-mid)", borderRadius: 10, border: "1px solid var(--dark-border)" }}>
                  <div style={{ fontSize: 11, color: theme.colors.textMuted, marginBottom: 4 }}>Nama Penerima</div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{selected.penerima}</div>
                </div>
                <div style={{ padding: "12px 16px", background: "var(--dark-mid)", borderRadius: 10, border: "1px solid var(--dark-border)" }}>
                  <div style={{ fontSize: 11, color: theme.colors.textMuted, marginBottom: 4 }}>Nomor / Rekening</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="mono" style={{ fontSize: 16, fontWeight: 700, color: theme.colors.primary }}>{selected.detail}</span>
                    <button className="btn-secondary" style={{ padding: "5px 10px" }} onClick={() => showToast("Disalin!", "success")}>
                      <Icon name="copy" size={13}/>Salin
                    </button>
                  </div>
                </div>
                <div style={{ padding: "12px 16px", background: "rgba(0,212,170,0.05)", borderRadius: 10, border: "1px solid rgba(0,212,170,0.2)" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: theme.colors.primary, marginBottom: 8 }}>📋 Instruksi Pembayaran</div>
                  <ol style={{ paddingLeft: 16, fontSize: 13, color: theme.colors.textMuted, lineHeight: 1.8 }}>
                    <li>Buka aplikasi {selected.tipe}</li>
                    <li>Pilih menu Transfer / Bayar</li>
                    <li>Scan QR Code di atas atau masukkan nomor <span className="mono">{selected.detail}</span></li>
                    <li>Masukkan nominal iuran sesuai tagihan</li>
                    <li>Konfirmasi pembayaran</li>
                    <li>Screenshot bukti pembayaran dan kirim ke bendahara</li>
                  </ol>
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                <button className="btn-primary" onClick={() => showToast("PDF berhasil diunduh!", "success")}><Icon name="download" size={15}/>Download PDF</button>
                <button className="btn-secondary" onClick={() => showToast("QR siap dicetak!", "success")}><Icon name="print" size={15}/>Cetak</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <Modal title="Buat QR Code Baru" onClose={() => setShowModal(false)}>
          <FormGroup label="Nama QR">
            <input className="input-field" placeholder="Misal: BCA - Kas Pemuda" value={form.nama} onChange={e => setForm({...form, nama: e.target.value})}/>
          </FormGroup>
          <FormGroup label="Tipe Pembayaran">
            <select className="input-field" value={form.tipe} onChange={e => setForm({...form, tipe: e.target.value})}>
              {tipeList.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </FormGroup>
          <FormGroup label={form.tipe === "Bank Transfer" ? "Nomor Rekening" : form.tipe === "QRIS" ? "Data QRIS" : "Nomor HP"}>
            <input className="input-field" placeholder={form.tipe === "Bank Transfer" ? "1234567890" : form.tipe === "QRIS" ? "00020101..." : "08xxxxxxxxxx"} value={form.detail} onChange={e => setForm({...form, detail: e.target.value})}/>
          </FormGroup>
          <FormGroup label="Nama Penerima">
            <input className="input-field" placeholder="Nama pemilik rekening/akun" value={form.penerima} onChange={e => setForm({...form, penerima: e.target.value})}/>
          </FormGroup>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
            <button className="btn-secondary" onClick={() => setShowModal(false)}>Batal</button>
            <button className="btn-primary" onClick={handleSave}><Icon name="qr" size={15}/>Generate QR</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ============================================================
// PAGE: IURAN
// ============================================================
const Iuran = ({ showToast }) => {
  const [iuranConfig, setIuranConfig] = useState(mockData.iuran);
  const [showConfig, setShowConfig] = useState(false);
  const [tempConfig, setTempConfig] = useState(mockData.iuran);

  const anggotaWithStatus = mockData.anggota.map(a => ({
    ...a,
    status: a.tunggakan === 0 ? "lunas" : "menunggak",
    bulanBayar: a.tunggakan === 0 ? new Date().toLocaleDateString("id-ID", { month: "long", year: "numeric" }) : null,
  }));

  return (
    <div className="fade-in">
      <div className="section-header">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 2 }}>Iuran Kas</h1>
          <p style={{ color: theme.colors.textMuted, fontSize: 13 }}>Pantau status iuran seluruh anggota</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-secondary" onClick={() => { setTempConfig(iuranConfig); setShowConfig(true); }}>
            <Icon name="settings" size={15}/>Atur Iuran
          </button>
          <button className="btn-primary" onClick={() => showToast("Reminder dikirim ke semua anggota!", "success")}>
            <Icon name="bell" size={15}/>Kirim Reminder
          </button>
        </div>
      </div>

      {/* Config Banner */}
      <div className="card" style={{ marginBottom: 16, background: "linear-gradient(135deg, rgba(0,212,170,0.1), rgba(0,212,170,0.03))", border: "1px solid rgba(0,212,170,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 11, color: theme.colors.textMuted, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 4 }}>Nominal Iuran</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: theme.colors.primary }}>{formatRupiah(iuranConfig.nominal)}</div>
            </div>
            <div style={{ width: 1, height: 40, background: "var(--dark-border)" }}/>
            <div>
              <div style={{ fontSize: 11, color: theme.colors.textMuted, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 4 }}>Periode</div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>{iuranConfig.periode}</div>
            </div>
            <div style={{ width: 1, height: 40, background: "var(--dark-border)" }}/>
            <div>
              <div style={{ fontSize: 11, color: theme.colors.textMuted, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 4 }}>Tagih Tanggal</div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>{iuranConfig.tanggalTagih} setiap bulan</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, textAlign: "center" }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: theme.colors.success }}>{anggotaWithStatus.filter(a => a.status === "lunas").length}</div>
              <div style={{ fontSize: 11, color: theme.colors.textMuted }}>Lunas</div>
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: theme.colors.danger }}>{anggotaWithStatus.filter(a => a.status === "menunggak").length}</div>
              <div style={{ fontSize: 11, color: theme.colors.textMuted }}>Menunggak</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Anggota</th>
                <th>Status</th>
                <th>Tunggakan</th>
                <th>Terakhir Bayar</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {anggotaWithStatus.map(a => (
                <tr key={a.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <AvatarIcon name={a.nama} size={32}/>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{a.nama}</div>
                        <div style={{ fontSize: 11, color: theme.colors.textMuted }}>{a.hp}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${a.status === "lunas" ? "badge-success" : "badge-danger"}`}>
                      {a.status === "lunas" ? "✓ Lunas" : "⚠ Menunggak"}
                    </span>
                  </td>
                  <td>
                    {a.tunggakan > 0
                      ? <span style={{ color: theme.colors.danger, fontWeight: 700 }}>{formatRupiah(a.tunggakan)}</span>
                      : <span style={{ color: theme.colors.success }}>—</span>
                    }
                  </td>
                  <td style={{ color: theme.colors.textMuted, fontSize: 13 }}>
                    {a.bulanBayar || "Belum ada pembayaran"}
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="btn-primary" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => showToast(`Pembayaran ${a.nama} dicatat!`, "success")}>
                        Input Bayar
                      </button>
                      {a.tunggakan > 0 && (
                        <button className="btn-secondary" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => showToast(`Reminder dikirim ke ${a.nama}!`, "info")}>
                          <Icon name="bell" size={12}/>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showConfig && (
        <Modal title="Konfigurasi Iuran" onClose={() => setShowConfig(false)}>
          <FormGroup label="Nominal Iuran (Rp)">
            <input className="input-field" type="number" value={tempConfig.nominal} onChange={e => setTempConfig({...tempConfig, nominal: parseInt(e.target.value)})}/>
          </FormGroup>
          <FormGroup label="Periode Iuran">
            <select className="input-field" value={tempConfig.periode} onChange={e => setTempConfig({...tempConfig, periode: e.target.value})}>
              <option>Harian</option>
              <option>Mingguan</option>
              <option>Bulanan</option>
              <option>Tahunan</option>
            </select>
          </FormGroup>
          <FormGroup label="Tanggal Tagih">
            <input className="input-field" type="number" min="1" max="28" value={tempConfig.tanggalTagih} onChange={e => setTempConfig({...tempConfig, tanggalTagih: parseInt(e.target.value)})}/>
          </FormGroup>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
            <button className="btn-secondary" onClick={() => setShowConfig(false)}>Batal</button>
            <button className="btn-primary" onClick={() => { setIuranConfig(tempConfig); setShowConfig(false); showToast("Konfigurasi iuran disimpan!", "success"); }}>
              <Icon name="check" size={15}/>Simpan
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ============================================================
// PAGE: LAPORAN
// ============================================================
const Laporan = ({ showToast }) => {
  const [periode, setPeriode] = useState("bulanan");
  const [bulan, setBulan] = useState("06");
  const [tahun, setTahun] = useState("2025");

  const totalPemasukan = mockData.transaksi.filter(t => t.jenis === "pemasukan").reduce((a, b) => a + b.nominal, 0);
  const totalPengeluaran = mockData.transaksi.filter(t => t.jenis === "pengeluaran").reduce((a, b) => a + b.nominal, 0);
  const saldo = totalPemasukan - totalPengeluaran;

  return (
    <div className="fade-in">
      <div className="section-header">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 2 }}>Laporan Kas</h1>
          <p style={{ color: theme.colors.textMuted, fontSize: 13 }}>Generate dan export laporan keuangan</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-secondary" onClick={() => showToast("Laporan diexport ke Excel!", "success")}><Icon name="download" size={15}/>Excel</button>
          <button className="btn-secondary" onClick={() => showToast("Laporan diexport ke PDF!", "success")}><Icon name="download" size={15}/>PDF</button>
          <button className="btn-primary" onClick={() => showToast("Laporan siap dicetak!", "success")}><Icon name="print" size={15}/>Cetak</button>
        </div>
      </div>

      {/* Filter */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <div className="tab-bar">
            {["harian", "mingguan", "bulanan", "tahunan"].map(p => (
              <button key={p} className={`tab ${periode === p ? "active" : ""}`} onClick={() => setPeriode(p)}>
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
          {(periode === "bulanan" || periode === "harian" || periode === "mingguan") && (
            <select className="input-field" style={{ width: 120 }} value={bulan} onChange={e => setBulan(e.target.value)}>
              {["01","02","03","04","05","06","07","08","09","10","11","12"].map((m, i) => (
                <option key={m} value={m}>{new Date(2025, i, 1).toLocaleDateString("id-ID", { month: "long" })}</option>
              ))}
            </select>
          )}
          <select className="input-field" style={{ width: 90 }} value={tahun} onChange={e => setTahun(e.target.value)}>
            <option>2025</option><option>2024</option><option>2023</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid-4" style={{ marginBottom: 16 }}>
        <div className="card" style={{ border: "1px solid rgba(34,197,94,0.2)" }}>
          <div style={{ fontSize: 11, color: theme.colors.textMuted, marginBottom: 8, textTransform: "uppercase" }}>Total Pemasukan</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.colors.success }}>{formatRupiah(totalPemasukan)}</div>
        </div>
        <div className="card" style={{ border: "1px solid rgba(255,107,53,0.2)" }}>
          <div style={{ fontSize: 11, color: theme.colors.textMuted, marginBottom: 8, textTransform: "uppercase" }}>Total Pengeluaran</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.colors.accent }}>{formatRupiah(totalPengeluaran)}</div>
        </div>
        <div className="card" style={{ border: "1px solid rgba(0,212,170,0.2)" }}>
          <div style={{ fontSize: 11, color: theme.colors.textMuted, marginBottom: 8, textTransform: "uppercase" }}>Saldo Akhir</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.colors.primary }}>{formatRupiah(saldo)}</div>
        </div>
        <div className="card" style={{ border: "1px solid rgba(239,68,68,0.2)" }}>
          <div style={{ fontSize: 11, color: theme.colors.textMuted, marginBottom: 8, textTransform: "uppercase" }}>Total Tunggakan</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.colors.danger }}>{formatRupiah(mockData.stats.tunggakan)}</div>
        </div>
      </div>

      {/* Laporan Table */}
      <div className="card">
        <div style={{ padding: "16px 0 16px", borderBottom: "1px solid var(--dark-border)", marginBottom: 16 }}>
          <div style={{ fontSize: 16, fontWeight: 700 }}>Laporan Kas — {new Date(2025, parseInt(bulan)-1, 1).toLocaleDateString("id-ID", { month: "long", year: "numeric" })}</div>
          <div style={{ fontSize: 12, color: theme.colors.textMuted }}>Organisasi Pemuda Merdeka</div>
        </div>

        {/* Pemasukan Section */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: theme.colors.success, marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: theme.colors.success, display: "inline-block" }}/>
            PEMASUKAN
          </div>
          <table>
            <thead>
              <tr>
                <th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th style={{ textAlign: "right" }}>Nominal</th>
              </tr>
            </thead>
            <tbody>
              {mockData.transaksi.filter(t => t.jenis === "pemasukan").map(t => (
                <tr key={t.id}>
                  <td style={{ color: theme.colors.textMuted }}>{formatTanggal(t.tanggal)}</td>
                  <td>{t.keterangan}</td>
                  <td><span className="badge badge-success">{t.kategori}</span></td>
                  <td style={{ textAlign: "right", fontWeight: 600, color: theme.colors.success }}>{formatRupiah(t.nominal)}</td>
                </tr>
              ))}
              <tr>
                <td colSpan={3} style={{ fontWeight: 700, fontSize: 13 }}>Total Pemasukan</td>
                <td style={{ textAlign: "right", fontWeight: 800, color: theme.colors.success, fontSize: 15 }}>{formatRupiah(totalPemasukan)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Pengeluaran Section */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: theme.colors.accent, marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: theme.colors.accent, display: "inline-block" }}/>
            PENGELUARAN
          </div>
          <table>
            <thead>
              <tr>
                <th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th style={{ textAlign: "right" }}>Nominal</th>
              </tr>
            </thead>
            <tbody>
              {mockData.transaksi.filter(t => t.jenis === "pengeluaran").map(t => (
                <tr key={t.id}>
                  <td style={{ color: theme.colors.textMuted }}>{formatTanggal(t.tanggal)}</td>
                  <td>{t.keterangan}</td>
                  <td><span className="badge badge-warning">{t.kategori}</span></td>
                  <td style={{ textAlign: "right", fontWeight: 600, color: theme.colors.accent }}>{formatRupiah(t.nominal)}</td>
                </tr>
              ))}
              <tr>
                <td colSpan={3} style={{ fontWeight: 700, fontSize: 13 }}>Total Pengeluaran</td>
                <td style={{ textAlign: "right", fontWeight: 800, color: theme.colors.accent, fontSize: 15 }}>{formatRupiah(totalPengeluaran)}</td>
              </tr>
            </tbody>
          </table>

          <div style={{ marginTop: 20, padding: "16px 20px", background: "linear-gradient(135deg, rgba(0,212,170,0.1), rgba(0,212,170,0.03))", borderRadius: 12, border: "1px solid rgba(0,212,170,0.2)", display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 16, fontWeight: 700 }}>SALDO AKHIR PERIODE</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: theme.colors.primary }}>{formatRupiah(saldo)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// PAGE: GOOGLE SHEETS INTEGRATION
// ============================================================
const SheetsIntegration = ({ showToast }) => {
  const [connected, setConnected] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState(null);

  const handleConnect = () => {
    showToast("Menghubungkan ke Google Sheets...", "info");
    setTimeout(() => { setConnected(true); setLastSync(new Date()); showToast("Berhasil terhubung ke Google Sheets!", "success"); }, 2000);
  };

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => { setSyncing(false); setLastSync(new Date()); showToast("Sinkronisasi selesai!", "success"); }, 1500);
  };

  const sheets = ["Dashboard", "Anggota", "Iuran", "Pemasukan", "Pengeluaran", "QR Pembayaran", "Tunggakan"];

  return (
    <div className="fade-in">
      <div className="section-header">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 2 }}>Google Sheets</h1>
          <p style={{ color: theme.colors.textMuted, fontSize: 13 }}>Sinkronisasi real-time dengan Google Spreadsheet</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16, border: connected ? "1px solid rgba(34,197,94,0.3)" : "1px solid var(--dark-border)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: connected ? "rgba(34,197,94,0.1)" : "rgba(0,212,170,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="sheets" size={28} color={connected ? theme.colors.success : theme.colors.primary}/>
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>
                {connected ? "Terhubung ke Google Sheets" : "Belum Terhubung"}
              </div>
              {connected ? (
                <div style={{ fontSize: 12, color: theme.colors.textMuted }}>
                  Sinkronisasi otomatis aktif · Terakhir sync: {lastSync?.toLocaleTimeString("id-ID")}
                </div>
              ) : (
                <div style={{ fontSize: 12, color: theme.colors.textMuted }}>Hubungkan untuk sinkronisasi data real-time</div>
              )}
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {connected && (
              <button className="btn-secondary" onClick={handleSync} style={{ opacity: syncing ? 0.7 : 1 }}>
                <Icon name="refresh" size={15} color={syncing ? theme.colors.primary : undefined}/>
                {syncing ? "Syncing..." : "Sync Sekarang"}
              </button>
            )}
            {!connected ? (
              <button className="btn-primary" onClick={handleConnect}>
                <Icon name="sheets" size={15}/>Hubungkan Google Sheets
              </button>
            ) : (
              <button className="btn-danger" onClick={() => { setConnected(false); showToast("Koneksi diputus!", "info"); }}>
                Putus Koneksi
              </button>
            )}
          </div>
        </div>
      </div>

      {connected && (
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Sheet yang Tersinkronisasi</div>
          <div className="grid-3" style={{ marginBottom: 16 }}>
            {sheets.map(sheet => (
              <div key={sheet} className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(34,197,94,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name="sheets" size={15} color={theme.colors.success}/>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{sheet}</span>
                </div>
                <span className="badge badge-success">● Aktif</span>
              </div>
            ))}
          </div>

          <div className="card" style={{ background: "rgba(0,212,170,0.03)", border: "1px solid rgba(0,212,170,0.15)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, color: theme.colors.primary }}>📡 Konfigurasi API</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <FormGroup label="Spreadsheet ID">
                <div style={{ display: "flex", gap: 8 }}>
                  <input className="input-field" value="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms" readOnly style={{ fontFamily: "monospace", fontSize: 12 }}/>
                  <button className="btn-secondary" style={{ flexShrink: 0 }} onClick={() => showToast("ID disalin!", "success")}><Icon name="copy" size={14}/></button>
                </div>
              </FormGroup>
              <div style={{ padding: "12px 16px", background: "var(--dark-mid)", borderRadius: 10, fontSize: 12, color: theme.colors.textMuted, lineHeight: 1.8 }}>
                <strong style={{ color: theme.colors.text }}>Cara Setup:</strong><br/>
                1. Buka Google Cloud Console<br/>
                2. Aktifkan Google Sheets API<br/>
                3. Buat Service Account & download credentials.json<br/>
                4. Share spreadsheet ke email service account<br/>
                5. Paste Spreadsheet ID di kolom atas
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// PAGE: ARSITEKTUR & DOKUMENTASI
// ============================================================
const Dokumentasi = () => {
  const [activeDoc, setActiveDoc] = useState("arsitektur");

  const docs = {
    arsitektur: {
      title: "Arsitektur Sistem",
      content: `
## Stack Teknologi

**Frontend:** Next.js 14 + TypeScript + Tailwind CSS
**Backend:** Supabase (Auth + Database + Storage + Realtime)
**Database:** PostgreSQL (via Supabase)
**Spreadsheet:** Google Sheets API v4
**QR:** qrcode.js + html5-qrcode (scanner)
**Auth:** Supabase Auth (Google OAuth + Email)

## Struktur Folder

\`\`\`
kas-pemuda/
├── app/                    # Next.js App Router
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   ├── anggota/
│   │   ├── iuran/
│   │   ├── pemasukan/
│   │   ├── pengeluaran/
│   │   ├── qr-code/
│   │   ├── scan/
│   │   ├── laporan/
│   │   └── settings/
│   ├── api/
│   │   ├── sheets/
│   │   ├── qr/
│   │   └── export/
│   └── layout.tsx
├── components/
│   ├── ui/               # Reusable components
│   ├── dashboard/
│   ├── anggota/
│   └── laporan/
├── lib/
│   ├── supabase.ts
│   ├── sheets.ts
│   ├── qr.ts
│   └── utils.ts
├── hooks/
│   ├── useAnggota.ts
│   ├── useTransaksi.ts
│   └── useIuran.ts
└── types/
    └── index.ts
\`\`\`
      `
    },
    database: {
      title: "ERD & SQL Database",
      content: `
## Schema Database PostgreSQL

### Tabel Users (Supabase Auth)
\`\`\`sql
-- Supabase handles auth automatically
-- profiles table extends auth.users

CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  nama VARCHAR(100),
  role VARCHAR(20) DEFAULT 'anggota', -- admin/bendahara/anggota
  created_at TIMESTAMPTZ DEFAULT NOW()
);
\`\`\`

### Tabel Anggota
\`\`\`sql
CREATE TABLE anggota (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  nomor_hp VARCHAR(20),
  alamat TEXT,
  tanggal_bergabung DATE DEFAULT CURRENT_DATE,
  status VARCHAR(20) DEFAULT 'aktif',
  foto_url TEXT,
  catatan TEXT,
  user_id UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
\`\`\`

### Tabel Iuran Config
\`\`\`sql
CREATE TABLE iuran_config (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nominal BIGINT NOT NULL DEFAULT 50000,
  periode VARCHAR(20) DEFAULT 'bulanan',
  tanggal_tagih INTEGER DEFAULT 1,
  aktif BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
\`\`\`

### Tabel Pembayaran Iuran
\`\`\`sql
CREATE TABLE pembayaran_iuran (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  anggota_id UUID REFERENCES anggota(id),
  iuran_config_id UUID REFERENCES iuran_config(id),
  nominal BIGINT NOT NULL,
  periode_bulan INTEGER,
  periode_tahun INTEGER,
  tanggal_bayar DATE DEFAULT CURRENT_DATE,
  metode_bayar VARCHAR(50),
  bukti_url TEXT,
  status VARCHAR(20) DEFAULT 'lunas',
  catatan TEXT,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
\`\`\`

### Tabel Transaksi
\`\`\`sql
CREATE TABLE transaksi (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  jenis VARCHAR(20) NOT NULL, -- pemasukan/pengeluaran
  kategori VARCHAR(50) NOT NULL,
  nominal BIGINT NOT NULL,
  tanggal DATE DEFAULT CURRENT_DATE,
  keterangan TEXT,
  bukti_url TEXT,
  anggota_id UUID REFERENCES anggota(id),
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
\`\`\`

### Tabel QR Code
\`\`\`sql
CREATE TABLE qr_payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  tipe VARCHAR(50) NOT NULL,
  detail VARCHAR(200) NOT NULL,
  penerima VARCHAR(100),
  instruksi TEXT,
  aktif BOOLEAN DEFAULT TRUE,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
\`\`\`

### Tabel Notifikasi
\`\`\`sql
CREATE TABLE notifikasi (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  anggota_id UUID REFERENCES anggota(id),
  tipe VARCHAR(50),
  judul VARCHAR(200),
  pesan TEXT,
  dibaca BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
\`\`\`

### Row Level Security
\`\`\`sql
-- Enable RLS
ALTER TABLE anggota ENABLE ROW LEVEL SECURITY;
ALTER TABLE transaksi ENABLE ROW LEVEL SECURITY;
ALTER TABLE pembayaran_iuran ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Admin & bendahara can do anything" ON transaksi
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() 
      AND role IN ('admin', 'bendahara')
    )
  );

CREATE POLICY "Anggota can view own data" ON pembayaran_iuran
  FOR SELECT USING (
    anggota_id IN (
      SELECT id FROM anggota WHERE user_id = auth.uid()
    )
  );
\`\`\`
      `
    },
    api: {
      title: "API & Integrasi",
      content: `
## Supabase Client Setup

\`\`\`typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
\`\`\`

## Google Sheets Integration

\`\`\`typescript
// lib/sheets.ts
import { google } from 'googleapis'

export async function syncToSheets(data: any[], sheet: string) {
  const auth = new google.auth.GoogleAuth({
    credentials: JSON.parse(process.env.GOOGLE_CREDENTIALS!),
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  })

  const sheets = google.sheets({ version: 'v4', auth })
  
  await sheets.spreadsheets.values.update({
    spreadsheetId: process.env.SPREADSHEET_ID!,
    range: \`\${sheet}!A1\`,
    valueInputOption: 'RAW',
    requestBody: { values: data },
  })
}
\`\`\`

## QR Code Generator

\`\`\`typescript
// lib/qr.ts
import QRCode from 'qrcode'

export async function generateQR(data: string, options = {}) {
  return await QRCode.toDataURL(data, {
    width: 300,
    margin: 2,
    color: { dark: '#000000', light: '#FFFFFF' },
    ...options,
  })
}

export async function generateQRBuffer(data: string) {
  return await QRCode.toBuffer(data, { width: 400 })
}
\`\`\`

## QR Scanner (React Component)

\`\`\`tsx
// components/QRScanner.tsx
import { Html5QrcodeScanner } from 'html5-qrcode'
import { useEffect, useRef } from 'react'

export function QRScanner({ onScan }: { onScan: (data: string) => void }) {
  const ref = useRef<Html5QrcodeScanner>()
  
  useEffect(() => {
    ref.current = new Html5QrcodeScanner('qr-reader', {
      fps: 10, qrbox: { width: 250, height: 250 }
    }, false)
    ref.current.render(onScan, console.error)
    return () => ref.current?.clear()
  }, [])

  return <div id="qr-reader" />
}
\`\`\`

## API Routes (Next.js)

\`\`\`typescript
// app/api/laporan/export/route.ts
import { NextResponse } from 'next/server'
import ExcelJS from 'exceljs'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const format = searchParams.get('format') // excel/pdf/csv
  
  const workbook = new ExcelJS.Workbook()
  const ws = workbook.addWorksheet('Laporan Kas')
  
  ws.columns = [
    { header: 'Tanggal', key: 'tanggal', width: 15 },
    { header: 'Keterangan', key: 'keterangan', width: 30 },
    { header: 'Pemasukan', key: 'pemasukan', width: 15 },
    { header: 'Pengeluaran', key: 'pengeluaran', width: 15 },
  ]
  
  // Add data...
  
  const buffer = await workbook.xlsx.writeBuffer()
  return new NextResponse(buffer, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': 'attachment; filename=laporan-kas.xlsx'
    }
  })
}
\`\`\`

## Environment Variables

\`\`\`env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbG...
SUPABASE_SERVICE_KEY=eyJhbG...

GOOGLE_CREDENTIALS={"type":"service_account",...}
SPREADSHEET_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms

NEXTAUTH_SECRET=your-secret-here
NEXTAUTH_URL=https://yourapp.com
\`\`\`
      `
    },
    deployment: {
      title: "Deployment Guide",
      content: `
## Deployment ke Vercel

\`\`\`bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel --prod
\`\`\`

## Setup Supabase

\`\`\`bash
# 1. Buat project di supabase.com
# 2. Jalankan SQL migrations
# 3. Setup Auth providers di dashboard
# 4. Enable Google OAuth di Authentication > Providers

# Copy connection strings ke .env.local
\`\`\`

## Setup Google Sheets API

\`\`\`bash
# 1. Buka console.cloud.google.com
# 2. Buat project baru
# 3. Enable Google Sheets API
# 4. Create Service Account
# 5. Download JSON credentials
# 6. Share spreadsheet ke email service account
# 7. Paste JSON ke GOOGLE_CREDENTIALS env var
\`\`\`

## Install Dependencies

\`\`\`bash
npm install \\
  @supabase/supabase-js \\
  @supabase/auth-helpers-nextjs \\
  googleapis \\
  qrcode \\
  html5-qrcode \\
  exceljs \\
  jspdf \\
  recharts \\
  react-hook-form \\
  zod \\
  date-fns \\
  zustand

npm install -D \\
  @types/qrcode \\
  typescript \\
  tailwindcss \\
  @tailwindcss/forms
\`\`\`

## Security Checklist

- ✅ Row Level Security (RLS) enabled di semua tabel
- ✅ API keys disimpan di environment variables
- ✅ Input validation dengan Zod
- ✅ Rate limiting di API routes
- ✅ HTTPS only (via Vercel)
- ✅ JWT token validation
- ✅ File upload validation (type, size)
- ✅ SQL injection protection (parameterized queries)
- ✅ XSS protection (Next.js built-in)
- ✅ CORS configuration
      `
    }
  };

  const currentDoc = docs[activeDoc];

  return (
    <div className="fade-in">
      <div className="section-header">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 2 }}>Dokumentasi Teknis</h1>
          <p style={{ color: theme.colors.textMuted, fontSize: 13 }}>Arsitektur, ERD, API, dan Deployment Guide</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 16 }}>
        <div className="card" style={{ height: "fit-content" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: theme.colors.textMuted, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 12 }}>Navigasi</div>
          {Object.entries(docs).map(([key, doc]) => (
            <button key={key} className={`nav-item ${activeDoc === key ? "active" : ""}`} style={{ width: "100%", marginBottom: 2, textAlign: "left" }} onClick={() => setActiveDoc(key)}>
              {doc.title}
            </button>
          ))}
        </div>

        <div className="card">
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16, color: theme.colors.primary }}>{currentDoc.title}</h2>
          <div style={{
            fontFamily: "monospace", fontSize: 12.5, lineHeight: 1.8, color: theme.colors.text,
            whiteSpace: "pre-wrap", overflowX: "auto"
          }}>
            {currentDoc.content.split('\n').map((line, i) => {
              if (line.startsWith('## ')) return <h3 key={i} style={{ fontSize: 15, fontWeight: 700, color: theme.colors.primary, margin: "16px 0 8px", fontFamily: "Sora" }}>{line.replace('## ', '')}</h3>;
              if (line.startsWith('### ')) return <h4 key={i} style={{ fontSize: 13, fontWeight: 700, color: theme.colors.accent, margin: "12px 0 6px", fontFamily: "Sora" }}>{line.replace('### ', '')}</h4>;
              if (line.startsWith('- ✅')) return <div key={i} style={{ color: theme.colors.success, marginBottom: 4 }}>{line}</div>;
              if (line.startsWith('```')) return <div key={i} style={{ background: "rgba(0,0,0,0.3)", borderRadius: line === '```' ? "0 0 8px 8px" : "8px 8px 0 0", padding: "6px 12px", borderTop: line !== '```' ? "1px solid var(--dark-border)" : undefined, fontSize: 10.5, color: theme.colors.textMuted }}>{line !== '```' && line.replace('```', '💻 ')}</div>;
              return <div key={i} style={{ marginBottom: 2, fontFamily: line.startsWith('//') || line.startsWith('CREATE') || line.startsWith('SELECT') || line.includes('npm') ? "JetBrains Mono, monospace" : "Sora" }}>{line}</div>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// SIDEBAR COMPONENT
// ============================================================
const Sidebar = ({ active, setActive, sidebarOpen, setSidebarOpen }) => {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "dashboard" },
    { id: "anggota", label: "Data Anggota", icon: "users" },
    { id: "iuran", label: "Iuran Kas", icon: "dues" },
    { id: "transaksi", label: "Transaksi", icon: "wallet" },
    { id: "qr", label: "QR Pembayaran", icon: "qr" },
    { id: "laporan", label: "Laporan", icon: "report" },
    { id: "sheets", label: "Google Sheets", icon: "sheets" },
    { id: "docs", label: "Dokumentasi", icon: "lock" },
  ];

  return (
    <>
      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 99, display: "none" }} className="mobile-overlay"/>}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        {/* Logo */}
        <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid var(--dark-border)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #00D4AA, #00A886)", display: "flex", alignItems: "center", justifyContent: "center", animation: "glow 3s ease-in-out infinite" }}>
              <Icon name="wallet" size={18} color="#000"/>
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: "-0.3px" }}>KasPemuda</div>
              <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 500 }}>Sistem Kas Modern</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 12px", overflowY: "auto" }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px", padding: "0 8px", marginBottom: 8 }}>Menu Utama</div>
          {navItems.map(item => (
            <div key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`} onClick={() => { setActive(item.id); setSidebarOpen(false); }}>
              <Icon name={item.icon} size={16}/>
              {item.label}
              {item.id === "transaksi" && <span style={{ marginLeft: "auto", background: "rgba(239,68,68,0.15)", color: "var(--danger)", fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 10 }}>6</span>}
            </div>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: "12px 20px", borderTop: "1px solid var(--dark-border)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(0,212,170,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#00D4AA" }}>B</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Bendahara</div>
              <div style={{ fontSize: 10, color: "var(--text-muted)" }}>Admin</div>
            </div>
            <Icon name="settings" size={14} color="var(--text-muted)"/>
          </div>
        </div>
      </div>
    </>
  );
};

// ============================================================
// HEADER
// ============================================================
const Header = ({ active, setSidebarOpen, showToast }) => {
  const [showNotif, setShowNotif] = useState(false);

  const notifications = [
    { text: "Budi Santoso belum bayar iuran Juni", time: "2 jam lalu", type: "warning" },
    { text: "Fajar Nugroho menunggak Rp450.000", time: "5 jam lalu", type: "danger" },
    { text: "Pembayaran diterima dari Citra Dewi", time: "1 hari lalu", type: "success" },
  ];

  const pageNames = {
    dashboard: "Dashboard", anggota: "Data Anggota", iuran: "Iuran Kas",
    transaksi: "Transaksi Kas", qr: "QR Pembayaran", laporan: "Laporan",
    sheets: "Google Sheets", docs: "Dokumentasi"
  };

  return (
    <div style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(10,15,30,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--dark-border)", padding: "12px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button className="btn-secondary" style={{ padding: "6px 10px", display: "none" }} onClick={() => setSidebarOpen(prev => !prev)}>
          <Icon name="menu" size={16}/>
        </button>
        <div>
          <span style={{ fontSize: 16, fontWeight: 700 }}>{pageNames[active]}</span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {/* Sync indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(34,197,94,0.1)", padding: "5px 12px", borderRadius: 20, border: "1px solid rgba(34,197,94,0.2)" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: theme.colors.success, display: "inline-block", animation: "pulse 2s infinite" }}/>
          <span style={{ fontSize: 11, fontWeight: 600, color: theme.colors.success }}>Live</span>
        </div>

        {/* Notifications */}
        <div style={{ position: "relative" }}>
          <button className="btn-secondary" style={{ padding: "6px 10px", position: "relative" }} onClick={() => setShowNotif(!showNotif)}>
            <Icon name="bell" size={16}/>
            <span style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, borderRadius: "50%", background: theme.colors.danger, border: "2px solid var(--dark-card)" }}/>
          </button>
          {showNotif && (
            <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, width: 300, background: "var(--dark-card)", border: "1px solid var(--dark-border)", borderRadius: 14, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.4)", zIndex: 100 }}>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--dark-border)", display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13, fontWeight: 700 }}>Notifikasi</span>
                <span className="badge badge-danger">{notifications.length}</span>
              </div>
              {notifications.map((n, i) => (
                <div key={i} style={{ padding: "12px 16px", borderBottom: "1px solid rgba(30,45,61,0.4)", cursor: "pointer" }} onClick={() => setShowNotif(false)}>
                  <div style={{ fontSize: 12.5, marginBottom: 4 }}>{n.text}</div>
                  <div style={{ fontSize: 11, color: theme.colors.textMuted }}>{n.time}</div>
                </div>
              ))}
              <div style={{ padding: "10px 16px", textAlign: "center" }}>
                <button style={{ fontSize: 12, color: theme.colors.primary, background: "none", border: "none", cursor: "pointer", fontFamily: "Sora" }} onClick={() => { setShowNotif(false); showToast("Semua notifikasi ditandai dibaca", "info"); }}>Tandai semua dibaca</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// MAIN APP
// ============================================================
export default function KasPemudaApp() {
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const pages = {
    dashboard: <Dashboard showToast={showToast}/>,
    anggota: <Anggota showToast={showToast}/>,
    iuran: <Iuran showToast={showToast}/>,
    transaksi: <Transaksi showToast={showToast}/>,
    qr: <QRCode showToast={showToast}/>,
    laporan: <Laporan showToast={showToast}/>,
    sheets: <SheetsIntegration showToast={showToast}/>,
    docs: <Dokumentasi/>,
  };

  return (
    <>
      <GlobalStyles/>
      <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Sora, sans-serif" }}>
        <Sidebar active={active} setActive={setActive} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}/>

        <div className="main-content">
          <Header active={active} setSidebarOpen={setSidebarOpen} showToast={showToast}/>
          <div key={active} style={{ animation: "fadeIn 0.3s ease" }}>
            {pages[active]}
          </div>
        </div>

        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)}/>}
      </div>
    </>
  );
}
