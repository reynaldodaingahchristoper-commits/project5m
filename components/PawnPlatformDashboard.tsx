'use client';

import React, { useState } from 'react';
import BRLogo from './BRLogo';
import {
  Smartphone,
  Bike,
  ShieldCheck,
  CreditCard,
  Printer,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Search,
  PlusCircle,
  FileText,
  DollarSign,
  UserCheck,
  Building2,
  Calendar,
  ChevronRight,
  Eye,
  Check,
  X,
  RefreshCw,
  Send,
  BarChart3,
  TrendingUp,
  Boxes,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  PackageCheck,
  Flame,
  RotateCcw,
  Inbox,
  Filter,
  Users,
  Paperclip,
  Upload,
  Trash2,
  FileCheck,
  ExternalLink,
  User,
  Camera,
} from 'lucide-react';

export interface UploadedDocument {
  id: string;
  name: string;
  type: string;
  url: string;
  size: string;
}

export interface SubmissionItem {
  id: string;
  loanNumber: string;
  borrowerName: string;
  nik?: string;
  phone: string;
  address?: string;
  occupation?: string;
  type: 'HP' | 'MOTOR';
  itemModel: string;
  specDetails: string;
  imeiOrPlate: string;
  conditionGrade: string;
  requestedAmount: number;
  tenureDays: number;
  status: 'PENDING' | 'APPROVED' | 'IN_STORE_INSPECTION' | 'REJECTED';
  marketValue?: number;
  ltvPercentage?: number;
  approvedPrincipal?: number;
  documents?: UploadedDocument[];
  createdAt: string;
}

export interface ActiveLoan {
  id: string;
  borrowerName: string;
  phone: string;
  type: 'HP' | 'MOTOR';
  itemModel: string;
  marketValue: number;
  principal: number;
  interestRate: number;
  interestAmount: number;
  storageFee: number;
  status: 'APPROVED_FOR_DISBURSEMENT' | 'ACTIVE' | 'EXTENDED' | 'PAID' | 'DEFAULTED';
  collateralStatus: 'PENDING_STORE' | 'IN_STORAGE' | 'RELEASED' | 'AUCTIONED';
  dueDate: string;
  daysLeft: number;
  disbursedAt?: string;
}

export default function PawnPlatformDashboard() {
  const [activeRole, setActiveRole] = useState<'CLIENT' | 'APPRAISER' | 'ADMIN' | 'ANALYTICS'>('CLIENT');

  // Shared Reactive State initialized to EMPTY [] by default
  const [submissions, setSubmissions] = useState<SubmissionItem[]>([]);
  const [activeLoans, setActiveLoans] = useState<ActiveLoan[]>([]);

  // Filter Tanggal State
  const todayDateStr = '2026-07-24';
  const [filterDate, setFilterDate] = useState<string>(''); // Single YYYY-MM-DD
  const [startDateFilter, setStartDateFilter] = useState<string>('');
  const [endDateFilter, setEndDateFilter] = useState<string>('');
  const [filterMode, setFilterMode] = useState<'SINGLE' | 'RANGE'>('SINGLE');
  const [presetFilter, setPresetFilter] = useState<'ALL' | 'TODAY' | 'LAST_7_DAYS' | 'THIS_MONTH'>('ALL');
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Function to reset all data to completely empty state
  const handleResetToEmpty = () => {
    setSubmissions([]);
    setActiveLoans([]);
    setUploadedDocs([]);
    setLastSubmittedId(null);
    alert('Data berhasil di-reset menjadi 0 (Kosong). Anda sekarang bisa memulai simulasi pengajuan dari Nasabah pertama!');
  };

  // Function to load sample data for demo purposes if desired
  const handleLoadSampleData = () => {
    setSubmissions([
      {
        id: 'COL-2026-991',
        loanNumber: 'LOAN-2026-004',
        borrowerName: 'Ahmad Subagja',
        phone: '081234567890',
        type: 'HP',
        itemModel: 'Samsung Galaxy S23 Ultra 5G',
        specDetails: 'RAM 12GB / Storage 512GB • Box & Charger Original',
        imeiOrPlate: '358910293847561',
        conditionGrade: 'Mulus / Mint (95%)',
        requestedAmount: 6000000,
        tenureDays: 15,
        status: 'PENDING',
        documents: [
          {
            id: 'DOC-SAMPLE-1',
            name: 'Nota_Pembelian_Resmi_Store.pdf',
            type: 'NOTA',
            url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=60',
            size: '1.2 MB',
          },
          {
            id: 'DOC-SAMPLE-2',
            name: 'Kartu_Garansi_Resmi_SEIN.jpg',
            type: 'GARANSI',
            url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60',
            size: '780 KB',
          },
        ],
        createdAt: 'Baru saja',
      },
    ]);

    setActiveLoans([
      {
        id: 'LOAN-2026-001',
        borrowerName: 'Siti Aminah',
        phone: '081298765432',
        type: 'HP',
        itemModel: 'iPhone 13 Pro 256GB - Sierra Blue',
        marketValue: 9500000,
        principal: 5000000,
        interestRate: 5.0,
        interestAmount: 250000,
        storageFee: 50000,
        status: 'ACTIVE',
        collateralStatus: 'IN_STORAGE',
        dueDate: '2026-08-08',
        daysLeft: 14,
        disbursedAt: '2026-07-24', // Hari ini
      },
      {
        id: 'LOAN-2026-002',
        borrowerName: 'Budi Santoso',
        phone: '085711223344',
        type: 'MOTOR',
        itemModel: 'Honda Vario 160 ABS (2023) - B 4567 TGR',
        marketValue: 22000000,
        principal: 12000000,
        interestRate: 7.0,
        interestAmount: 840000,
        storageFee: 120000,
        status: 'DEFAULTED',
        collateralStatus: 'IN_STORAGE',
        dueDate: '2026-07-20',
        daysLeft: -4,
        disbursedAt: '2026-07-05',
      },
      {
        id: 'LOAN-2026-003',
        borrowerName: 'Dewa Ratna',
        phone: '081388990011',
        type: 'HP',
        itemModel: 'Samsung Galaxy S24 Ultra 512GB',
        marketValue: 18000000,
        principal: 9000000,
        interestRate: 5.0,
        interestAmount: 450000,
        storageFee: 90000,
        status: 'ACTIVE',
        collateralStatus: 'IN_STORAGE',
        dueDate: '2026-08-08',
        daysLeft: 14,
        disbursedAt: '2026-07-24', // Hari ini juga
      },
    ]);
  };

  // Helper Preset Handlers
  const handleApplyPreset = (preset: 'ALL' | 'TODAY' | 'LAST_7_DAYS' | 'THIS_MONTH') => {
    setPresetFilter(preset);
    const today = new Date(todayDateStr);

    if (preset === 'ALL') {
      setFilterDate('');
      setStartDateFilter('');
      setEndDateFilter('');
      setFilterMode('SINGLE');
    } else if (preset === 'TODAY') {
      setFilterDate(todayDateStr);
      setFilterMode('SINGLE');
    } else if (preset === 'LAST_7_DAYS') {
      const sevenDaysAgo = new Date(today);
      sevenDaysAgo.setDate(today.getDate() - 7);
      setStartDateFilter(sevenDaysAgo.toISOString().split('T')[0]);
      setEndDateFilter(todayDateStr);
      setFilterMode('RANGE');
    } else if (preset === 'THIS_MONTH') {
      const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
      setStartDateFilter(firstDay.toISOString().split('T')[0]);
      setEndDateFilter(todayDateStr);
      setFilterMode('RANGE');
    }
  };

  const handleResetFilters = () => {
    setFilterDate('');
    setStartDateFilter('');
    setEndDateFilter('');
    setFilterMode('SINGLE');
    setPresetFilter('ALL');
    setSearchKeyword('');
    setStatusFilter('ALL');
  };

  // Filtered Active Loans Computations
  const filteredActiveLoans = activeLoans.filter((loan) => {
    const loanDate = loan.disbursedAt || todayDateStr;

    // Status Filter
    if (statusFilter !== 'ALL' && loan.status !== statusFilter) {
      return false;
    }

    // Search Keyword Filter
    if (searchKeyword.trim() !== '') {
      const kw = searchKeyword.toLowerCase();
      const matchKw =
        loan.borrowerName.toLowerCase().includes(kw) ||
        loan.id.toLowerCase().includes(kw) ||
        loan.phone.includes(kw) ||
        loan.itemModel.toLowerCase().includes(kw);
      if (!matchKw) return false;
    }

    // Date Filtering
    if (filterMode === 'SINGLE') {
      if (filterDate && loanDate !== filterDate) return false;
    } else if (filterMode === 'RANGE') {
      if (startDateFilter && loanDate < startDateFilter) return false;
      if (endDateFilter && loanDate > endDateFilter) return false;
    }

    return true;
  });

  // Client Form Inputs & Multi-Step Flow State
  const [clientStep, setClientStep] = useState<1 | 2>(1);
  const [borrowerNameInput, setBorrowerNameInput] = useState('Ahmad Subagja');
  const [borrowerNikInput, setBorrowerNikInput] = useState('3174092804900003');
  const [borrowerPhoneInput, setBorrowerPhoneInput] = useState('081234567890');
  const [borrowerAddressInput, setBorrowerAddressInput] = useState('Jl. Kebon Jeruk No. 45, Jakarta Barat');
  const [borrowerOccupationInput, setBorrowerOccupationInput] = useState('Wiraswasta');

  const [itemType, setItemType] = useState<'HP' | 'MOTOR'>('HP');
  const [itemBrandModel, setItemBrandModel] = useState('Samsung Galaxy S24 Ultra');
  const [specRamStorage, setSpecRamStorage] = useState('12GB / 512GB');
  const [conditionGrade, setConditionGrade] = useState('Sangat Mulus / Mint (95%-100%)');
  const [imeiOrPlateInput, setImeiOrPlateInput] = useState('359812049812734');
  const [requestedAmount, setRequestedAmount] = useState(7000000);
  const [tenureDays, setTenureDays] = useState(15);
  const [lastSubmittedId, setLastSubmittedId] = useState<string | null>(null);

  // Validate Step 1 before moving to Step 2
  const handleNextToItemStep = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!borrowerNameInput.trim()) {
      alert('Nama Lengkap Nasabah wajib diisi!');
      return;
    }
    if (borrowerNikInput.trim().length !== 16) {
      alert('Nomor NIK KTP harus persis 16 digit angka!');
      return;
    }
    if (!borrowerPhoneInput.trim()) {
      alert('Nomor WhatsApp / HP wajib diisi!');
      return;
    }
    if (!borrowerAddressInput.trim()) {
      alert('Alamat Lengkap KTP wajib diisi!');
      return;
    }
    setClientStep(2);
  };

  // Physical Item Photos 4-Angle Upload State
  interface PhysicalPhotos {
    depan: string | null;
    belakang: string | null;
    samping: string | null;
    kelengkapan: string | null;
  }

  const defaultHpPhotos: PhysicalPhotos = {
    depan: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&auto=format&fit=crop&q=60',
    belakang: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=60',
    samping: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&auto=format&fit=crop&q=60',
    kelengkapan: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&auto=format&fit=crop&q=60',
  };

  const defaultMotorPhotos: PhysicalPhotos = {
    depan: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=60',
    belakang: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop&q=60',
    samping: 'https://images.unsplash.com/photo-1547549662-7744883d619f?w=600&auto=format&fit=crop&q=60',
    kelengkapan: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&auto=format&fit=crop&q=60',
  };

  const [physicalPhotos, setPhysicalPhotos] = useState<PhysicalPhotos>(defaultHpPhotos);

  const handleAnglePhotoUpload = (key: keyof PhysicalPhotos, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const fileUrl = event.target?.result as string;
      setPhysicalPhotos((prev) => ({
        ...prev,
        [key]: fileUrl,
      }));
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemoveAnglePhoto = (key: keyof PhysicalPhotos) => {
    setPhysicalPhotos((prev) => ({
      ...prev,
      [key]: null,
    }));
  };

  // Optional Document Upload State
  const [uploadedDocs, setUploadedDocs] = useState<UploadedDocument[]>([]);
  const [selectedDocCategory, setSelectedDocCategory] = useState<string>('NOTA');
  const [activePreviewDoc, setActivePreviewDoc] = useState<UploadedDocument | null>(null);

  // File Upload Handler for Optional Documents
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const fileUrl = event.target?.result as string;
        const formattedSize =
          file.size > 1024 * 1024
            ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
            : `${Math.round(file.size / 1024)} KB`;

        const newDoc: UploadedDocument = {
          id: `DOC-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          name: file.name,
          type: selectedDocCategory,
          url: fileUrl,
          size: formattedSize,
        };

        setUploadedDocs((prev) => [...prev, newDoc]);
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  const handleRemoveDoc = (id: string) => {
    setUploadedDocs((prev) => prev.filter((d) => d.id !== id));
  };

  // Appraiser Valuation Form State
  const [marketValueInput, setMarketValueInput] = useState(11000000);
  const [ltvPercentageInput, setLtvPercentageInput] = useState(65);

  // Admin Kasir Payment Input State
  const [selectedLoanId, setSelectedLoanId] = useState<string>('LOAN-2026-001');
  const [paymentType, setPaymentType] = useState<'INTEREST_EXTENSION' | 'FULL_PAYMENT' | 'PARTIAL_PAYMENT'>('INTEREST_EXTENSION');
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'MANUAL_TRANSFER'>('CASH');
  const [amountPaidInput, setAmountPaidInput] = useState(250000);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [receiptData, setReceiptData] = useState<any>(null);

  // 1. Submit Form Nasabah (Client -> Penilai Queue)
  const handleSubmitPengajuan = (e: React.FormEvent) => {
    e.preventDefault();

    if (!borrowerNameInput.trim() || borrowerNikInput.trim().length !== 16) {
      alert('Mohon lengkapi Identitas & Data Diri Nasabah pada Langkah 1 terlebih dahulu.');
      setClientStep(1);
      return;
    }

    const newId = `COL-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newLoanNo = `LOAN-2026-${String(submissions.length + activeLoans.length + 1).padStart(3, '0')}`;

    const newSubmission: SubmissionItem = {
      id: newId,
      loanNumber: newLoanNo,
      borrowerName: borrowerNameInput.trim(),
      nik: borrowerNikInput.trim(),
      phone: borrowerPhoneInput.trim(),
      address: borrowerAddressInput.trim(),
      occupation: borrowerOccupationInput.trim(),
      type: itemType,
      itemModel: itemBrandModel,
      specDetails: `${specRamStorage} • Kondisi: ${conditionGrade}`,
      imeiOrPlate: imeiOrPlateInput,
      conditionGrade,
      requestedAmount,
      tenureDays,
      status: 'PENDING',
      documents: uploadedDocs.length > 0 ? [...uploadedDocs] : undefined,
      createdAt: 'Baru saja',
    };

    setSubmissions([newSubmission, ...submissions]);
    setUploadedDocs([]);
    setLastSubmittedId(newLoanNo);

    alert(`Pengajuan berhasil dikirim! Kode Tiket: ${newLoanNo}.\n\nPengajuan atas nama ${borrowerNameInput} SEKARANG MUNCUL di tab '2. Penilai (Appraiser)' untuk ditaksir!`);
  };

  // 2. Submit Appraisal Penilai (Appraiser -> Admin Active Loans)
  const handleApproveAppraisal = (sub: SubmissionItem) => {
    const marketVal = marketValueInput;
    const ltvVal = ltvPercentageInput;
    const maxPlafon = Math.floor(marketVal * (ltvVal / 100));
    const approvedAmount = Math.min(sub.requestedAmount, maxPlafon);

    const interestRate = sub.tenureDays <= 15 ? 3.5 : 7.0;
    const interestAmount = Math.round(approvedAmount * (interestRate / 100));
    const storageFee = Math.round(approvedAmount * 0.01);

    setSubmissions(
      submissions.map((item) =>
        item.id === sub.id
          ? {
            ...item,
            status: 'APPROVED',
            marketValue: marketVal,
            ltvPercentage: ltvVal,
            approvedPrincipal: approvedAmount,
          }
          : item
      )
    );

    const newLoan: ActiveLoan = {
      id: sub.loanNumber,
      borrowerName: sub.borrowerName,
      phone: sub.phone,
      type: sub.type,
      itemModel: sub.itemModel,
      marketValue: marketVal,
      principal: approvedAmount,
      interestRate,
      interestAmount,
      storageFee,
      status: 'APPROVED_FOR_DISBURSEMENT',
      collateralStatus: 'PENDING_STORE',
      dueDate: 'Menunggu Pencairan',
      daysLeft: sub.tenureDays,
      disbursedAt: todayDateStr,
    };

    setActiveLoans([newLoan, ...activeLoans]);

    alert(
      `Hasil Penaksiran Disetujui!\n• Plafon LTV Max (${ltvVal}%): Rp ${maxPlafon.toLocaleString('id-ID')}\n• Pokok Disetujui: Rp ${approvedAmount.toLocaleString('id-ID')}\n\nData SEKARANG MUNCUL di tab '3. Admin / Kasir' untuk Pencairan Dana & Kwitansi!`
    );
  };

  // 3. Admin Disbursement (Cash Disbursement at Outlet)
  const handleDisburseLoan = (loanId: string) => {
    const today = new Date();
    const dueDate = new Date();
    dueDate.setDate(today.getDate() + 15);
    const dateStr = today.toISOString().split('T')[0];

    setActiveLoans(
      activeLoans.map((loan) =>
        loan.id === loanId
          ? {
            ...loan,
            status: 'ACTIVE',
            collateralStatus: 'IN_STORAGE',
            dueDate: dueDate.toISOString().split('T')[0],
            daysLeft: 15,
            disbursedAt: dateStr,
          }
          : loan
      )
    );

    alert(`Pencairan dana tunai untuk ${loanId} BERHASIL DICATAT oleh Kasir. Status Jaminan: TERSIMPAN DI GUDANG OUTLET.`);
  };

  // 4. Admin Manual Payment & Digital Receipt Generator
  const handleProcessPayment = () => {
    const loan = activeLoans.find((l) => l.id === selectedLoanId);
    if (!loan) return;

    const receiptNo = `RCP-20260724-${Math.floor(1000 + Math.random() * 9000)}`;

    const rData = {
      receiptNumber: receiptNo,
      date: new Date().toLocaleDateString('id-ID', { dateStyle: 'medium' }),
      borrowerName: loan.borrowerName,
      loanNumber: loan.id,
      itemModel: loan.itemModel,
      paymentTypeLabel:
        paymentType === 'INTEREST_EXTENSION'
          ? 'Perpanjang Tenor (Bayar Bunga)'
          : paymentType === 'FULL_PAYMENT'
            ? 'Pelunasan Total Pokok'
            : 'Pembayaran Sebagian Pokok',
      paymentMethodLabel: paymentMethod === 'CASH' ? 'Tunai di Outlet (Cash)' : 'Transfer Manual Outlet (BCA/Mandiri)',
      amountPaid: amountPaidInput,
      remainingPrincipal:
        paymentType === 'FULL_PAYMENT'
          ? 0
          : paymentType === 'PARTIAL_PAYMENT'
            ? Math.max(0, loan.principal - amountPaidInput)
            : loan.principal,
      cashierName: 'Siti (Kasir Outlet)',
    };

    setReceiptData(rData);
    setShowReceiptModal(true);

    if (paymentType === 'FULL_PAYMENT') {
      setActiveLoans(
        activeLoans.map((l) =>
          l.id === selectedLoanId
            ? { ...l, status: 'PAID', collateralStatus: 'RELEASED', principal: 0 }
            : l
        )
      );
    } else if (paymentType === 'INTEREST_EXTENSION') {
      const currentDue = new Date(loan.dueDate === 'Menunggu Pencairan' ? new Date() : loan.dueDate);
      currentDue.setDate(currentDue.getDate() + 15);
      setActiveLoans(
        activeLoans.map((l) =>
          l.id === selectedLoanId
            ? { ...l, status: 'EXTENDED', dueDate: currentDue.toISOString().split('T')[0], daysLeft: 15 }
            : l
        )
      );
    }
  };

  // Metric Computations (Disesuaikan secara dinamis dengan Tanggal / Filter Terpilih)
  const totalOutstanding = filteredActiveLoans.reduce((acc, curr) => acc + curr.principal, 0);
  const totalInterestExpected = filteredActiveLoans.reduce((acc, curr) => acc + curr.interestAmount, 0);
  const itemsInStorage = filteredActiveLoans.filter((l) => l.collateralStatus === 'IN_STORAGE').length;
  const defaultedCount = filteredActiveLoans.filter((l) => l.status === 'DEFAULTED').length;

  // Render Filter Tanggal Component
  const renderDateFilterBar = () => {
    const isFilterActive =
      filterDate !== '' ||
      startDateFilter !== '' ||
      endDateFilter !== '' ||
      searchKeyword !== '' ||
      statusFilter !== 'ALL' ||
      presetFilter !== 'ALL';

    return (
      <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-4 shadow-inner">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-900 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-xl">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                Filter Tanggal Pinjam & Cek Nasabah
                <span className="px-2.5 py-0.5 bg-blue-500/20 text-blue-300 text-[10px] font-extrabold rounded-full border border-blue-500/30">
                  {filteredActiveLoans.length} Nasabah Meminjam
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Cek siapa saja yang meminjam pada tanggal spesifik atau rentang tanggal tertentu.
              </p>
            </div>
          </div>

          {/* Quick Date Presets */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => handleApplyPreset('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${presetFilter === 'ALL'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
            >
              Semua Tanggal
            </button>
            <button
              onClick={() => handleApplyPreset('TODAY')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${presetFilter === 'TODAY'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
            >
              <Clock className="w-3.5 h-3.5" /> Hari Ini (24 Jul)
            </button>
            <button
              onClick={() => handleApplyPreset('LAST_7_DAYS')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${presetFilter === 'LAST_7_DAYS'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
            >
              7 Hari Terakhir
            </button>
            <button
              onClick={() => handleApplyPreset('THIS_MONTH')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${presetFilter === 'THIS_MONTH'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
            >
              Bulan Ini
            </button>
          </div>
        </div>

        {/* Form Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {/* Mode Selector */}
          <div>
            <label className="block text-slate-400 mb-1 font-medium">Mode Filter Tanggal</label>
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setFilterMode('SINGLE');
                  setStartDateFilter('');
                  setEndDateFilter('');
                }}
                className={`py-1.5 rounded-lg text-[11px] font-bold transition ${filterMode === 'SINGLE' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
              >
                Tanggal Spesifik
              </button>
              <button
                type="button"
                onClick={() => {
                  setFilterMode('RANGE');
                  setFilterDate('');
                }}
                className={`py-1.5 rounded-lg text-[11px] font-bold transition ${filterMode === 'RANGE' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
              >
                Rentang Tanggal
              </button>
            </div>
          </div>

          {/* Date Input */}
          {filterMode === 'SINGLE' ? (
            <div>
              <label className="block text-slate-400 mb-1 font-medium">Pilih Tanggal Pinjam</label>
              <input
                type="date"
                value={filterDate}
                onChange={(e) => {
                  setFilterDate(e.target.value);
                  setPresetFilter('ALL');
                }}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-100 font-semibold focus:outline-none focus:border-blue-500"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-slate-400 mb-1 font-medium">Dari Tanggal</label>
                <input
                  type="date"
                  value={startDateFilter}
                  onChange={(e) => {
                    setStartDateFilter(e.target.value);
                    setPresetFilter('ALL');
                  }}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-2 py-2 text-slate-100 font-semibold focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-medium">Sampai</label>
                <input
                  type="date"
                  value={endDateFilter}
                  onChange={(e) => {
                    setEndDateFilter(e.target.value);
                    setPresetFilter('ALL');
                  }}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-2 py-2 text-slate-100 font-semibold focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          )}

          {/* Search Keyword */}
          <div>
            <label className="block text-slate-400 mb-1 font-medium">Cari Nasabah / ID / No. HP</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Nama / No HP / Kode Pinjaman..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-2 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-blue-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
            </div>
          </div>

          {/* Status Dropdown & Reset */}
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <label className="block text-slate-400 mb-1 font-medium">Status Pinjaman</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500 font-medium"
              >
                <option value="ALL">Semua Status</option>
                <option value="ACTIVE">Aktif (Gudang)</option>
                <option value="APPROVED_FOR_DISBURSEMENT">Siap Dicairkan</option>
                <option value="PAID">Lunas (Released)</option>
                <option value="DEFAULTED">Defaulted (Menunggak)</option>
              </select>
            </div>

            {isFilterActive && (
              <button
                onClick={handleResetFilters}
                title="Reset Filter"
                className="p-2 bg-rose-950/60 hover:bg-rose-900 border border-rose-500/40 text-rose-300 rounded-xl transition flex items-center gap-1 font-bold text-xs"
              >
                <X className="w-4 h-4" /> Reset
              </button>
            )}
          </div>
        </div>

        {/* Filter Summary Info Banner */}
        {isFilterActive && (
          <div className="p-3 bg-blue-950/40 border border-blue-500/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-blue-300">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <span>
                <strong>Filter Aktif:</strong>{' '}
                {filterMode === 'SINGLE' && filterDate ? (
                  <span>Tanggal {filterDate}</span>
                ) : filterMode === 'RANGE' && startDateFilter && endDateFilter ? (
                  <span>Rentang {startDateFilter} s/d {endDateFilter}</span>
                ) : (
                  <span>Preset: {presetFilter}</span>
                )}
                {searchKeyword && <span> • Keyword: "{searchKeyword}"</span>}
                {statusFilter !== 'ALL' && <span> • Status: {statusFilter}</span>}
              </span>
            </div>
            <div className="font-bold text-slate-100">
              Total Pinjaman Terfilter:{' '}
              <span className="text-emerald-400">
                Rp {filteredActiveLoans.reduce((acc, curr) => acc + curr.principal, 0).toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 md:p-8">
      {/* Header & Interactive Role Switcher */}
      <header className="max-w-7xl mx-auto mb-8 bg-slate-900/80 backdrop-blur-md border border-slate-800 p-4 md:p-6 rounded-2xl shadow-xl flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-2 bg-slate-950/80 border border-blue-500/40 rounded-2xl shadow-lg shadow-blue-500/10 flex items-center justify-center">
              <BRLogo size={42} />
            </div>
            <div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent tracking-tight">
                B&R Loan
              </h1>
              <p className="text-xs text-slate-400 font-medium">
                Sistem Gadai HP & Sepeda Motor Offline Outlet (Multi-Role Flow)
              </p>
            </div>
          </div>

        {/* Dynamic Role Switcher Tabs + Reset Data Action */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="bg-slate-950/90 p-1.5 rounded-xl border border-slate-800 flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => setActiveRole('CLIENT')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${activeRole === 'CLIENT'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
            >
              <Smartphone className="w-4 h-4" /> 1. Nasabah (Client)
            </button>

            <button
              onClick={() => setActiveRole('APPRAISER')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all relative ${activeRole === 'APPRAISER'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
            >
              <ShieldCheck className="w-4 h-4" /> 2. Penilai (Appraiser)
              {submissions.filter((s) => s.status === 'PENDING').length > 0 && (
                <span className="px-1.5 py-0.5 bg-rose-500 text-white text-[10px] font-black rounded-full animate-pulse">
                  {submissions.filter((s) => s.status === 'PENDING').length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveRole('ADMIN')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all relative ${activeRole === 'ADMIN'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
            >
              <CreditCard className="w-4 h-4" /> 3. Admin / Kasir
              {activeLoans.length > 0 && (
                <span className="px-1.5 py-0.5 bg-emerald-500 text-slate-950 text-[10px] font-black rounded-full">
                  {activeLoans.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveRole('ANALYTICS')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${activeRole === 'ANALYTICS'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
            >
              <BarChart3 className="w-4 h-4" /> Analytics
            </button>
          </div>

          {/* Reset / Load Sample Controls */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleResetToEmpty}
              title="Reset data menjadi 0 (Kosong)"
              className="p-2 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/40 text-rose-300 rounded-xl text-xs font-bold transition flex items-center gap-1"
            >
              <RotateCcw className="w-4 h-4" /> Reset (0 Client)
            </button>
            <button
              onClick={handleLoadSampleData}
              title="Muat contoh data simulasi"
              className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 rounded-xl text-xs transition flex items-center gap-1"
            >
              <Inbox className="w-4 h-4" /> Load Sample
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto space-y-8">
        {/* ========================================================================= */}
        {/* ROLE 1: NASABAH (CLIENT) DASHBOARD (DEFAULT VIEW) */}
        {/* ========================================================================= */}
        {activeRole === 'CLIENT' && (
          <div className="space-y-6">
            {/* e-KYC Card */}
            <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30 p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-500/20 rounded-full text-emerald-400">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-100">Status Verifikasi e-KYC Nasabah</h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      TERVERIFIKASI
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {borrowerNameInput || 'Nasabah'} • NIK: {borrowerNikInput || '3174092804900003'} • Foto KTP & Selfie Terverifikasi 100%
                  </p>
                </div>
              </div>
              <span className="text-xs text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                Status Akun: Aktif & Layak Gadai
              </span>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Form Multi-Step Pengajuan Gadai Online */}
              <form onSubmit={handleSubmitPengajuan} className="md:col-span-2 bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-6 shadow-xl">
                
                {/* Step Navigation Progress Tabs */}
                <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setClientStep(1)}
                    className={`py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 transition ${
                      clientStep === 1
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <User className="w-4 h-4" />
                    <span>1. Identitas & Data Diri</span>
                    {borrowerNameInput && borrowerNikInput.length === 16 && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 ml-0.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!borrowerNameInput.trim() || borrowerNikInput.trim().length !== 16) {
                        alert('Harap lengkapi Identitas & Data Diri Nasabah (Langkah 1) terlebih dahulu.');
                        return;
                      }
                      setClientStep(2);
                    }}
                    className={`py-2.5 px-3 rounded-lg flex items-center justify-center gap-2 transition ${
                      clientStep === 2
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>2. Data Barang Jaminan</span>
                  </button>
                </div>

                {/* ========================================================================= */}
                {/* STEP 1: IDENTITAS & DATA DIRI NASABAH */}
                {/* ========================================================================= */}
                {clientStep === 1 && (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div>
                        <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                          <UserCheck className="w-5 h-5 text-blue-400" />
                          Langkah 1 dari 2: Identitas & Data Diri Nasabah
                        </h2>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Isikan data identitas resmi Anda sesuai KTP sebelum menginputkan barang yang akan digadaikan.
                        </p>
                      </div>
                      <span className="px-2.5 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-lg text-[10px] font-extrabold">
                        LANGKAH 1
                      </span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="block text-slate-300 mb-1 font-semibold">Nama Lengkap Sesuai KTP *</label>
                        <input
                          type="text"
                          placeholder="Contoh: Ahmad Subagja"
                          value={borrowerNameInput}
                          onChange={(e) => setBorrowerNameInput(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-semibold focus:outline-none focus:border-blue-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-slate-300 mb-1 font-semibold">Nomor NIK KTP (16 Digit) *</label>
                        <input
                          type="text"
                          maxLength={16}
                          placeholder="Contoh: 3174092804900003"
                          value={borrowerNikInput}
                          onChange={(e) => setBorrowerNikInput(e.target.value.replace(/\D/g, ''))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-mono font-bold focus:outline-none focus:border-blue-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-slate-300 mb-1 font-semibold">Nomor WhatsApp / HP Aktif *</label>
                        <input
                          type="text"
                          placeholder="Contoh: 081234567890"
                          value={borrowerPhoneInput}
                          onChange={(e) => setBorrowerPhoneInput(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-semibold focus:outline-none focus:border-blue-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-slate-300 mb-1 font-semibold">Pekerjaan / Mata Pencaharian *</label>
                        <input
                          type="text"
                          placeholder="Contoh: Wiraswasta / Karyawan Swasta"
                          value={borrowerOccupationInput}
                          onChange={(e) => setBorrowerOccupationInput(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-semibold focus:outline-none focus:border-blue-500"
                          required
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-slate-300 mb-1 font-semibold">Alamat Lengkap Sesuai KTP / Domisili *</label>
                        <textarea
                          rows={2}
                          placeholder="Contoh: Jl. Kebon Jeruk No. 45, RT 02 / RW 05, Kel. Palmerah, Jakarta Barat"
                          value={borrowerAddressInput}
                          onChange={(e) => setBorrowerAddressInput(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 font-medium focus:outline-none focus:border-blue-500"
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleNextToItemStep}
                      className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/30 transition flex items-center justify-center gap-2 text-sm mt-4"
                    >
                      <span>Lanjut ke Data Barang Jaminan</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* ========================================================================= */}
                {/* STEP 2: DETAIL BARANG JAMINAN & PINJAMAN */}
                {/* ========================================================================= */}
                {clientStep === 2 && (
                  <div className="space-y-6">
                    {/* Ringkasan Data Diri yang Terisi */}
                    <div className="p-3.5 bg-slate-950 border border-blue-500/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2.5">
                        <UserCheck className="w-4 h-4 text-blue-400 flex-shrink-0" />
                        <div>
                          <span className="text-slate-400 font-medium">Data Nasabah: </span>
                          <strong className="text-slate-100">{borrowerNameInput}</strong>
                          <span className="text-slate-400 mx-1 font-normal">• NIK: </span>
                          <span className="font-mono text-slate-200">{borrowerNikInput}</span>
                          <span className="text-slate-400 mx-1 font-normal">• HP: </span>
                          <span className="text-slate-200">{borrowerPhoneInput}</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setClientStep(1)}
                        className="text-xs text-blue-400 hover:text-blue-300 font-bold underline transition flex-shrink-0"
                      >
                        Ubah Data Diri
                      </button>
                    </div>

                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div>
                        <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                          <PlusCircle className="w-5 h-5 text-blue-400" />
                          Langkah 2 dari 2: Data Barang Jaminan & Pinjaman
                        </h2>
                        <p className="text-xs text-slate-400 mt-0.5">Input data spesifikasi barang yang akan digadaikan & nominal kebutuhan pinjaman.</p>
                      </div>
                      <span className="px-2.5 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-lg text-[10px] font-extrabold">
                        LANGKAH 2
                      </span>
                    </div>

                    {/* Select HP vs Motor */}
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          setItemType('HP');
                          setItemBrandModel('Samsung Galaxy S24 Ultra');
                          setSpecRamStorage('12GB / 512GB');
                          setImeiOrPlateInput('359812049812734');
                          setPhysicalPhotos(defaultHpPhotos);
                        }}
                        className={`p-4 rounded-xl border flex items-center justify-center gap-3 font-semibold text-xs transition ${itemType === 'HP'
                          ? 'bg-blue-600/20 border-blue-500 text-blue-300 shadow-md'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                          }`}
                      >
                        <Smartphone className="w-5 h-5" /> Gadai HP (Smartphone)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setItemType('MOTOR');
                          setItemBrandModel('Yamaha NMAX 155 ABS');
                          setSpecRamStorage('Tahun 2023 • Pajak Hidup');
                          setImeiOrPlateInput('B 1234 SKI');
                          setPhysicalPhotos(defaultMotorPhotos);
                        }}
                        className={`p-4 rounded-xl border flex items-center justify-center gap-3 font-semibold text-xs transition ${itemType === 'MOTOR'
                          ? 'bg-purple-600/20 border-purple-500 text-purple-300 shadow-md'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                          }`}
                      >
                        <Bike className="w-5 h-5" /> Gadai Sepeda Motor
                      </button>
                    </div>

                    {/* Form Fields */}
                    <div className="grid md:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="block text-slate-400 mb-1 font-medium">Merk & Tipe/Model Barang</label>
                        <input
                          type="text"
                          value={itemBrandModel}
                          onChange={(e) => setItemBrandModel(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 font-semibold focus:outline-none focus:border-blue-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 mb-1 font-medium">Spesifikasi / Status Pajak</label>
                        <input
                          type="text"
                          value={specRamStorage}
                          onChange={(e) => setSpecRamStorage(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 font-semibold focus:outline-none focus:border-blue-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 mb-1 font-medium">Kondisi Fisik</label>
                        <select
                          value={conditionGrade}
                          onChange={(e) => setConditionGrade(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-200 focus:outline-none focus:border-blue-500"
                        >
                          <option value="Sangat Mulus / Mint (95%-100%)">Sangat Mulus / Mint (95%-100%)</option>
                          <option value="Bagus / Normal (85%-94%)">Bagus / Normal (85%-94%)</option>
                          <option value="Ada Lejet Pemakaian (70%-84%)">Ada Lecet Pemakaian (70%-84%)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-slate-400 mb-1 font-medium">
                          {itemType === 'HP' ? 'IMEI HP Utama' : 'Nomor Plat / Rangka Motor'}
                        </label>
                        <input
                          type="text"
                          value={imeiOrPlateInput}
                          onChange={(e) => setImeiOrPlateInput(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 font-semibold focus:outline-none focus:border-blue-500"
                          required
                        />
                      </div>
                    </div>

                    {/* Upload Foto 4 Sudut Interaktif */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs text-slate-200 font-bold flex items-center gap-2">
                          <Camera className="w-4 h-4 text-emerald-400" />
                          Foto Fisik Barang (4 Sudut Wajib)
                        </label>
                        <span className="text-[11px] text-slate-400">
                          Klik tiap kotak untuk mengunggah / mengganti foto
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                          { key: 'depan' as const, label: 'Tampak Depan' },
                          { key: 'belakang' as const, label: 'Tampak Belakang' },
                          { key: 'samping' as const, label: 'Samping / Layar' },
                          { key: 'kelengkapan' as const, label: 'Kelengkapan / STNK' },
                        ].map((angle) => {
                          const photoUrl = physicalPhotos[angle.key];

                          return (
                            <div
                              key={angle.key}
                              className="relative bg-slate-950 border border-slate-800 hover:border-emerald-500/50 rounded-xl overflow-hidden p-2 flex flex-col items-center justify-center text-center transition min-h-[110px]"
                            >
                              {photoUrl ? (
                                <div className="w-full h-full relative group">
                                  <img
                                    src={photoUrl}
                                    alt={angle.label}
                                    className="w-full h-24 object-cover rounded-lg border border-slate-800"
                                  />
                                  <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-emerald-500 text-slate-950 text-[9px] font-black rounded shadow">
                                    Uploaded ✓
                                  </span>

                                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition rounded-lg flex items-center justify-center gap-1.5 backdrop-blur-[2px]">
                                    <label
                                      htmlFor={`upload-${angle.key}`}
                                      className="p-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg cursor-pointer transition"
                                      title="Ganti Foto"
                                    >
                                      <Upload className="w-3.5 h-3.5" />
                                    </label>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setActivePreviewDoc({
                                          id: `ANGLE-${angle.key}`,
                                          name: `Foto ${angle.label}`,
                                          type: 'FOTO_FISIK',
                                          url: photoUrl,
                                          size: 'Format Gambar',
                                        })
                                      }
                                      className="p-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition"
                                      title="Perbesar Pratinjau"
                                    >
                                      <Eye className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleRemoveAnglePhoto(angle.key)}
                                      className="p-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-lg transition"
                                      title="Hapus Foto"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>

                                  <input
                                    id={`upload-${angle.key}`}
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleAnglePhotoUpload(angle.key, e)}
                                    className="hidden"
                                  />
                                </div>
                              ) : (
                                <label
                                  htmlFor={`upload-${angle.key}`}
                                  className="w-full h-24 flex flex-col items-center justify-center p-2 border-2 border-dashed border-slate-800 hover:border-emerald-500/60 rounded-lg cursor-pointer transition text-slate-400 hover:text-emerald-400 bg-slate-900/50"
                                >
                                  <Camera className="w-6 h-6 mb-1 text-slate-500 group-hover:text-emerald-400" />
                                  <span className="text-[10px] font-bold text-slate-300">{angle.label}</span>
                                  <span className="text-[9px] text-emerald-400 font-semibold mt-0.5">+ Upload Foto</span>
                                  <input
                                    id={`upload-${angle.key}`}
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleAnglePhotoUpload(angle.key, e)}
                                    className="hidden"
                                  />
                                </label>
                              )}

                              <span className="text-[10px] font-semibold text-slate-300 mt-1.5">{angle.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Upload Dokumen Pendukung (STNK/BPKB/Nota/Garansi) - OPSIONAL */}
                    <div className="space-y-3 pt-3 border-t border-slate-800">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <label className="text-xs text-slate-200 font-bold flex items-center gap-2">
                          <Paperclip className="w-4 h-4 text-blue-400" />
                          Upload Dokumen Pendukung
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                            OPSIONAL / TIDAK WAJIB
                          </span>
                        </label>
                        <span className="text-[11px] text-slate-400">
                          STNK, BPKB, Nota/Kwitansi, Garansi, dll. (Boleh dilewati)
                        </span>
                      </div>

                      {/* Kategori Dokumen Dropdown & Dropzone */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-1">
                          <label className="block text-[11px] text-slate-400 mb-1 font-medium">Kategori Dokumen</label>
                          <select
                            value={selectedDocCategory}
                            onChange={(e) => setSelectedDocCategory(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500 font-medium"
                          >
                            {itemType === 'HP' ? (
                              <>
                                <option value="NOTA">Nota / Kwitansi Pembelian</option>
                                <option value="GARANSI">Kartu Garansi Resmi</option>
                                <option value="FOTO_TAMBAHAN">Foto Dus & Kelengkapan</option>
                                <option value="DOKUMEN_PENDUKUNG">Dokumen Pendukung Lainnya</option>
                              </>
                            ) : (
                              <>
                                <option value="STNK">STNK (Foto / Scan)</option>
                                <option value="BPKB">BPKB (Foto / Scan)</option>
                                <option value="FAKTUR">Faktur Pembelian Motor</option>
                                <option value="DOKUMEN_PENDUKUNG">Dokumen Pendukung Lainnya</option>
                              </>
                            )}
                          </select>
                        </div>

                        <div className="sm:col-span-2 flex items-end">
                          <label
                            htmlFor="optional-doc-upload"
                            className="w-full bg-slate-950 hover:bg-slate-900 border border-dashed border-blue-500/40 hover:border-blue-400 text-blue-300 rounded-xl px-4 py-2 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition shadow-inner"
                          >
                            <Upload className="w-4 h-4 text-blue-400" />
                            <span>Pilih / Unggah Berkas Dokumen (Opsional)</span>
                            <input
                              id="optional-doc-upload"
                              type="file"
                              multiple
                              accept="image/*,.pdf"
                              onChange={handleFileUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>

                      {/* List File Dokumen Ter-upload */}
                      {uploadedDocs.length > 0 && (
                        <div className="space-y-2 pt-2">
                          <div className="text-[11px] font-bold text-slate-300 flex items-center justify-between">
                            <span>Dokumen Opsional Terlampir ({uploadedDocs.length} file):</span>
                            <span className="text-[10px] text-blue-400 font-normal">Akan diteruskan ke Penilai</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {uploadedDocs.map((doc) => (
                              <div
                                key={doc.id}
                                className="bg-slate-950 border border-slate-800 hover:border-slate-700 p-2.5 rounded-xl flex items-center justify-between gap-3 text-xs"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  {doc.url.startsWith('data:image') || doc.url.startsWith('http') ? (
                                    <img
                                      src={doc.url}
                                      alt={doc.name}
                                      className="w-9 h-9 object-cover rounded-lg border border-slate-800 flex-shrink-0"
                                    />
                                  ) : (
                                    <div className="w-9 h-9 bg-blue-600/20 text-blue-400 rounded-lg flex items-center justify-center flex-shrink-0 border border-blue-500/30">
                                      <FileText className="w-4 h-4" />
                                    </div>
                                  )}
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5">
                                      <span className="px-1.5 py-0.2 bg-purple-500/20 text-purple-300 text-[9px] font-bold rounded">
                                        {doc.type}
                                      </span>
                                      <span className="text-[10px] text-slate-500">{doc.size}</span>
                                    </div>
                                    <div className="text-slate-200 font-semibold truncate text-[11px]">{doc.name}</div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1 flex-shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => setActivePreviewDoc(doc)}
                                    className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg transition"
                                    title="Lihat Dokumen"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveDoc(doc.id)}
                                    className="p-1.5 bg-rose-950/50 hover:bg-rose-900 text-rose-300 rounded-lg transition"
                                    title="Hapus Dokumen"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Nominal & Tenor Input */}
                    <div className="grid md:grid-cols-2 gap-4 text-xs pt-3 border-t border-slate-800">
                      <div>
                        <label className="block text-slate-400 mb-1 font-medium">Nominal Pinjaman Yang Dibutuhkan (Rp)</label>
                        <input
                          type="number"
                          step={500000}
                          value={requestedAmount}
                          onChange={(e) => setRequestedAmount(Number(e.target.value))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-blue-400 font-bold focus:outline-none focus:border-blue-500 text-base"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 mb-1 font-medium">Pilihan Tenor Gadai</label>
                        <select
                          value={tenureDays}
                          onChange={(e) => setTenureDays(Number(e.target.value))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-200 focus:outline-none focus:border-blue-500 text-sm font-semibold"
                        >
                          <option value={15}>15 Hari (Estimasi Bunga 3.5%)</option>
                          <option value={30}>30 Hari (Estimasi Bunga 7.0%)</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setClientStep(1)}
                        className="py-3 px-4 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 font-bold rounded-xl transition text-xs flex items-center gap-1.5"
                      >
                        <ChevronRight className="w-4 h-4 rotate-180" /> Kembali ke Data Diri
                      </button>

                      <button
                        type="submit"
                        className="flex-1 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/30 transition flex items-center justify-center gap-2 text-sm"
                      >
                        <Send className="w-4 h-4" /> Kirim Pengajuan Ke Penilai Jaminan (Appraiser)
                      </button>
                    </div>
                  </div>
                )}

                {lastSubmittedId && (
                  <div className="p-4 bg-emerald-950/50 border border-emerald-500/50 rounded-xl flex items-center gap-3 text-xs text-emerald-300">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <div>
                      <strong>Pengajuan Berhasil Terkirim!</strong> Tiket Pinjaman: <strong>{lastSubmittedId}</strong>.
                      <p className="text-[11px] text-slate-300 mt-0.5">
                        Silakan klik tombol <strong>'2. Penilai (Appraiser)'</strong> di menu atas untuk melihat antrean penaksiran jaminan ini.
                      </p>
                    </div>
                  </div>
                )}
              </form>

              {/* Sidebar Active & Submitted Loans */}
              <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-4 shadow-xl">
                <h3 className="font-bold text-slate-200 text-sm border-b border-slate-800 pb-3 flex items-center justify-between">
                  <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-blue-400" /> Riwayat Pengajuan Anda</span>
                  <span className="text-[10px] text-slate-400">{submissions.length} Item</span>
                </h3>

                {submissions.length === 0 ? (
                  <div className="p-8 text-center bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                    <Inbox className="w-8 h-8 text-slate-600 mx-auto" />
                    <div className="text-xs font-semibold text-slate-400">Belum Ada Pengajuan</div>
                    <p className="text-[10px] text-slate-500">Isi form di sebelah kiri untuk mengirim pengajuan pertama Anda.</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                    {submissions.map((sub) => (
                      <div key={sub.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
                        <div className="flex justify-between items-start">
                          <span className="font-mono font-bold text-blue-400">{sub.loanNumber}</span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${sub.status === 'PENDING'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : sub.status === 'APPROVED'
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                              }`}
                          >
                            {sub.status === 'PENDING' ? 'MENUNGGU PENILAI' : sub.status === 'APPROVED' ? 'DISETUJUI (SIAP OUTLET)' : 'DITOLAK'}
                          </span>
                        </div>

                        <div className="font-bold text-slate-100">{sub.itemModel}</div>
                        <div className="text-slate-400 text-[11px]">{sub.specDetails}</div>
                        <div className="text-slate-400">
                          Pengajuan: <span className="text-blue-400 font-bold">Rp {sub.requestedAmount.toLocaleString('id-ID')}</span>
                        </div>

                        {sub.approvedPrincipal && (
                          <div className="text-emerald-400 font-bold text-[11px] pt-1 border-t border-slate-900">
                            Plafon Disetujui Penilai: Rp {sub.approvedPrincipal.toLocaleString('id-ID')}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* ROLE 2: PENILAI (APPRAISER) DASHBOARD */}
        {/* ========================================================================= */}
        {activeRole === 'APPRAISER' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-6 shadow-xl">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-purple-400" /> Antrean Verifikasi & Penaksiran Jaminan
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Review pengajuan dari nasabah, masukkan Taksiran Harga Pasar (Market Value) & LTV % untuk menyetujui plafon.
                  </p>
                </div>

                <span className="px-3 py-1.5 bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-bold rounded-xl flex items-center gap-2">
                  <Clock className="w-4 h-4" /> {submissions.filter((s) => s.status === 'PENDING').length} Menunggu Review Penilai
                </span>
              </div>

              {/* Grid Submission Items */}
              {submissions.filter((s) => s.status === 'PENDING').length === 0 ? (
                <div className="p-12 text-center bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h3 className="font-bold text-slate-200 text-base">Tidak Ada Antrean Penaksiran (Kosong)</h3>
                  <p className="text-xs text-slate-400">
                    Beralih ke tab <strong>'1. Nasabah (Client)'</strong> untuk membuat pengajuan baru pertama Anda.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {submissions
                    .filter((s) => s.status === 'PENDING')
                    .map((sub) => (
                      <div key={sub.id} className="bg-slate-950 border border-purple-500/30 p-5 rounded-2xl grid md:grid-cols-3 gap-6 shadow-lg">
                        <div className="md:col-span-2 space-y-4">
                          <div className="flex justify-between items-start border-b border-slate-900 pb-3">
                            <div>
                              <span className="text-xs text-purple-400 font-mono font-bold">{sub.loanNumber} • NAMA: {sub.borrowerName}</span>
                              <h3 className="text-lg font-bold text-slate-100 mt-0.5">{sub.itemModel}</h3>
                            </div>
                            <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-bold">
                              MENUNGGU APPRAISAL
                            </span>
                          </div>

                          {/* Info Data Diri Nasabah dari Langkah 1 */}
                          <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5 text-xs">
                            <div className="flex items-center justify-between text-[11px] border-b border-slate-800/80 pb-1.5">
                              <span className="font-bold text-slate-200 flex items-center gap-1.5">
                                <UserCheck className="w-3.5 h-3.5 text-purple-400" />
                                Profil Identitas Nasabah (KTP Verified):
                              </span>
                              <span className="text-slate-400 font-mono text-[10px]">NIK: {sub.nik || '3174092804900003'}</span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                              <div>
                                <span className="text-slate-500">Nama: </span>
                                <strong className="text-slate-200">{sub.borrowerName}</strong>
                              </div>
                              <div>
                                <span className="text-slate-500">No HP: </span>
                                <strong className="text-slate-200">{sub.phone}</strong>
                              </div>
                              <div>
                                <span className="text-slate-500">Pekerjaan: </span>
                                <strong className="text-slate-200">{sub.occupation || 'Wiraswasta'}</strong>
                              </div>
                              <div className="sm:col-span-3">
                                <span className="text-slate-500">Alamat: </span>
                                <span className="text-slate-300 font-medium">{sub.address || 'Jl. Kebon Jeruk No. 45, Jakarta Barat'}</span>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3 text-xs">
                            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                              <span className="text-slate-400 block mb-0.5">Spesifikasi Detail:</span>
                              <strong className="text-slate-200">{sub.specDetails}</strong>
                            </div>
                            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                              <span className="text-slate-400 block mb-0.5">No. IMEI / Plat Motor:</span>
                              <strong className="text-slate-200">{sub.imeiOrPlate}</strong>
                            </div>
                            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                              <span className="text-slate-400 block mb-0.5">Kondisi Fisik:</span>
                              <strong className="text-slate-200">{sub.conditionGrade}</strong>
                            </div>
                            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                              <span className="text-slate-400 block mb-0.5">Permohonan Pinjaman:</span>
                              <strong className="text-blue-400 font-bold text-sm">Rp {sub.requestedAmount.toLocaleString('id-ID')} ({sub.tenureDays} Hari)</strong>
                            </div>
                          </div>

                          {/* Review 4 Foto Fisik Barang Real-Time */}
                          <div className="pt-2 border-t border-slate-900 space-y-2">
                            <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
                              <Camera className="w-3.5 h-3.5 text-purple-400" />
                              Foto Fisik Barang Jaminan (4 Sudut):
                            </span>
                            <div className="grid grid-cols-4 gap-2">
                              {[
                                { key: 'depan', label: 'Depan', url: physicalPhotos.depan },
                                { key: 'belakang', label: 'Belakang', url: physicalPhotos.belakang },
                                { key: 'samping', label: 'Samping', url: physicalPhotos.samping },
                                { key: 'kelengkapan', label: 'Kelengkapan', url: physicalPhotos.kelengkapan },
                              ].map((item, idx) => (
                                <div
                                  key={idx}
                                  onClick={() =>
                                    item.url &&
                                    setActivePreviewDoc({
                                      id: `APP-ANGLE-${idx}`,
                                      name: `Foto ${item.label} (${sub.itemModel})`,
                                      type: 'FOTO_FISIK',
                                      url: item.url,
                                      size: 'High Resolution',
                                    })
                                  }
                                  className="group aspect-video bg-slate-900 border border-slate-800 hover:border-purple-500/60 rounded-xl overflow-hidden relative cursor-pointer flex flex-col items-center justify-center p-1 text-center transition"
                                >
                                  {item.url ? (
                                    <>
                                      <img
                                        src={item.url}
                                        alt={item.label}
                                        className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition duration-300"
                                      />
                                      <span className="absolute bottom-1 left-1 right-1 bg-black/70 backdrop-blur-xs text-[9px] font-bold text-slate-200 py-0.5 rounded text-center truncate">
                                        {item.label}
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      <Camera className="w-4 h-4 text-purple-400 mb-1" />
                                      <span className="text-[10px] text-slate-300 font-medium">{item.label}</span>
                                    </>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Dokumen Pendukung Opsional */}
                          <div className="pt-2 border-t border-slate-900 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
                                <Paperclip className="w-3.5 h-3.5 text-purple-400" />
                                Dokumen Pendukung Opsional Dari Nasabah:
                              </span>
                              {sub.documents && sub.documents.length > 0 ? (
                                <span className="text-[10px] px-2 py-0.5 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full font-bold">
                                  {sub.documents.length} Dokumen Terlampir
                                </span>
                              ) : (
                                <span className="text-[10px] text-slate-500 italic">
                                  Tidak ada dokumen opsional (Tetap Layak Gadai)
                                </span>
                              )}
                            </div>

                            {sub.documents && sub.documents.length > 0 && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {sub.documents.map((doc) => (
                                  <div
                                    key={doc.id}
                                    onClick={() => setActivePreviewDoc(doc)}
                                    className="bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-purple-500/50 p-2.5 rounded-xl flex items-center justify-between gap-2 cursor-pointer transition text-xs group"
                                  >
                                    <div className="flex items-center gap-2 min-w-0">
                                      <div className="w-7 h-7 bg-purple-600/20 text-purple-400 rounded-lg flex items-center justify-center flex-shrink-0 border border-purple-500/30">
                                        <FileText className="w-3.5 h-3.5" />
                                      </div>
                                      <div className="min-w-0">
                                        <div className="flex items-center gap-1">
                                          <span className="px-1.5 py-0.2 bg-purple-500/20 text-purple-300 text-[9px] font-bold rounded">
                                            {doc.type}
                                          </span>
                                          <span className="text-[9px] text-slate-500">{doc.size}</span>
                                        </div>
                                        <div className="text-[11px] font-semibold text-slate-200 truncate group-hover:text-purple-300 transition">
                                          {doc.name}
                                        </div>
                                      </div>
                                    </div>
                                    <Eye className="w-3.5 h-3.5 text-slate-500 group-hover:text-purple-400 flex-shrink-0 transition" />
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Input Penilai Box */}
                        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4 text-xs">
                          <h4 className="font-bold text-slate-100 text-sm border-b border-slate-800 pb-2">
                            Form Input Taksiran Penilai
                          </h4>

                          <div>
                            <label className="block text-slate-400 mb-1 font-medium">Taksiran Harga Pasar (Market Price)</label>
                            <input
                              type="number"
                              step={500000}
                              value={marketValueInput}
                              onChange={(e) => setMarketValueInput(Number(e.target.value))}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 font-bold focus:outline-none focus:border-purple-500 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-slate-400 mb-1 font-medium">Loan to Value (LTV % Max)</label>
                            <input
                              type="number"
                              value={ltvPercentageInput}
                              onChange={(e) => setLtvPercentageInput(Number(e.target.value))}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-purple-300 font-bold focus:outline-none focus:border-purple-500 text-sm"
                            />
                            <span className="text-[11px] text-slate-400 mt-1 block">
                              Maksimal Plafon LTV: <strong className="text-emerald-400">Rp {Math.floor(marketValueInput * (ltvPercentageInput / 100)).toLocaleString('id-ID')}</strong>
                            </span>
                          </div>

                          <button
                            onClick={() => handleApproveAppraisal(sub)}
                            className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl shadow-lg shadow-purple-600/30 transition flex items-center justify-center gap-2 text-xs"
                          >
                            <Check className="w-4 h-4" /> Setujui & Teruskan Ke Kasir Outlet
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* ROLE 3: ADMIN / KASIR (MANUAL BILLING & DISBURSEMENT) */}
        {/* ========================================================================= */}
        {activeRole === 'ADMIN' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-6 shadow-xl">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-emerald-400" /> Pencatatan Kasir & Manual Billing Outlet
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Proses pencairan dana tunai (Disbursement) & input pembayaran offline (Bunga/Pelunasan) + Cetak Kwitansi Digital PDF.
                  </p>
                </div>
              </div>

              {/* Component Filter Tanggal Interaktif */}
              {renderDateFilterBar()}

              {/* Table Data Pinjaman Terfilter */}
              {activeLoans.length === 0 ? (
                <div className="p-12 text-center bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
                  <Inbox className="w-10 h-10 text-slate-600 mx-auto" />
                  <h3 className="font-bold text-slate-200 text-base">Belum Ada Data Pinjaman di Kasir</h3>
                  <p className="text-xs text-slate-400">
                    Proses pengajuan baru dari tab <strong>'1. Nasabah'</strong> ➔ ditaksir oleh <strong>'2. Penilai'</strong> untuk memunculkan pinjaman di sini.
                  </p>
                </div>
              ) : filteredActiveLoans.length === 0 ? (
                <div className="p-12 text-center bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
                  <Calendar className="w-10 h-10 text-blue-400/60 mx-auto" />
                  <h3 className="font-bold text-slate-200 text-base">Tidak Ada Nasabah Yang Meminjam Pada Tanggal Ini</h3>
                  <p className="text-xs text-slate-400">
                    Tidak ditemukan transaksi pencairan/peminjaman pada tanggal atau kriteria filter yang Anda pilih.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition"
                  >
                    Reset Filter Tanggal
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Kartu Rincian Nasabah Yang Meminjam Pada Tanggal Terfilter */}
                  {(filterDate !== '' || startDateFilter !== '' || presetFilter !== 'ALL') && (
                    <div className="p-4 bg-slate-950 border border-blue-500/30 rounded-xl space-y-3">
                      <div className="flex items-center justify-between text-xs border-b border-slate-900 pb-2">
                        <span className="font-bold text-blue-400 flex items-center gap-1.5">
                          <Users className="w-4 h-4" /> Daftar Nasabah Meminjam ({filteredActiveLoans.length} Orang)
                        </span>
                        <span className="text-slate-400 text-[11px]">
                          Total Pinjaman: <strong className="text-emerald-400">Rp {filteredActiveLoans.reduce((s, l) => s + l.principal, 0).toLocaleString('id-ID')}</strong>
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {filteredActiveLoans.map((loan) => (
                          <div key={loan.id} className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl space-y-2 text-xs">
                            <div className="flex justify-between items-start">
                              <span className="font-mono font-bold text-blue-400 text-[11px]">{loan.id}</span>
                              <span className="text-[10px] text-slate-400 font-medium">Tgl: {loan.disbursedAt || todayDateStr}</span>
                            </div>
                            <div>
                              <div className="font-bold text-slate-100">{loan.borrowerName}</div>
                              <div className="text-[11px] text-slate-400">HP: {loan.phone}</div>
                            </div>
                            <div className="pt-2 border-t border-slate-800/80 flex justify-between items-center text-[11px]">
                              <span className="text-slate-300 truncate max-w-[140px]">{loan.itemModel}</span>
                              <span className="font-bold text-emerald-400">Rp {loan.principal.toLocaleString('id-ID')}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tabel Utama Kasir */}
                  <div className="overflow-x-auto border border-slate-800 rounded-xl">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-950 text-slate-400 uppercase font-semibold border-b border-slate-800">
                        <tr>
                          <th className="p-3">No. Pinjaman</th>
                          <th className="p-3">Nasabah</th>
                          <th className="p-3">Tgl Pinjam</th>
                          <th className="p-3">Barang Jaminan</th>
                          <th className="p-3">Pokok (Rp)</th>
                          <th className="p-3">Bunga (Rp)</th>
                          <th className="p-3">Jatuh Tempo</th>
                          <th className="p-3">Status</th>
                          <th className="p-3 text-right">Aksi Kasir</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60">
                        {filteredActiveLoans.map((loan) => (
                          <tr key={loan.id} className="hover:bg-slate-800/40 transition">
                            <td className="p-3 font-mono font-bold text-blue-400">{loan.id}</td>
                            <td className="p-3 font-semibold text-slate-200">
                              <div>{loan.borrowerName}</div>
                              <div className="text-[10px] text-slate-400">{loan.phone}</div>
                            </td>
                            <td className="p-3 font-mono text-slate-300">{loan.disbursedAt || todayDateStr}</td>
                            <td className="p-3 text-slate-300">{loan.itemModel}</td>
                            <td className="p-3 font-bold text-slate-100">Rp {loan.principal.toLocaleString('id-ID')}</td>
                            <td className="p-3 text-amber-400 font-semibold">Rp {loan.interestAmount.toLocaleString('id-ID')}</td>
                            <td className="p-3">
                              <span className={loan.daysLeft < 0 ? 'text-rose-400 font-bold' : 'text-slate-300'}>
                                {loan.dueDate}
                              </span>
                            </td>
                            <td className="p-3">
                              <span
                                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${loan.status === 'APPROVED_FOR_DISBURSEMENT'
                                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                  : loan.status === 'ACTIVE'
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                    : loan.status === 'PAID'
                                      ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                                  }`}
                              >
                                {loan.status === 'APPROVED_FOR_DISBURSEMENT'
                                  ? 'DISERAHKAN DI OUTLET'
                                  : loan.status === 'ACTIVE'
                                    ? 'AKTIF (GUDANG)'
                                    : loan.status === 'PAID'
                                      ? 'LUNAS (RELEASED)'
                                      : 'DEFAULTED (JATUH TEMPO)'}
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              {loan.status === 'APPROVED_FOR_DISBURSEMENT' ? (
                                <button
                                  onClick={() => handleDisburseLoan(loan.id)}
                                  className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg transition"
                                >
                                  Pencairan Dana Outlet
                                </button>
                              ) : (
                                <button
                                  onClick={() => {
                                    setSelectedLoanId(loan.id);
                                    setAmountPaidInput(loan.interestAmount);
                                  }}
                                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition"
                                >
                                  Pilih Input Bayar
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Form Input Pembayaran Manual Kasir */}
              {activeLoans.length > 0 && (
                <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-4">
                  <h3 className="font-bold text-sm text-slate-200 border-b border-slate-800 pb-2 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-emerald-400" /> Form Input Kasir untuk Pinjaman Terpilih ({selectedLoanId})
                    </span>
                  </h3>

                  <div className="grid md:grid-cols-3 gap-4 text-xs">
                    <div>
                      <label className="block text-slate-400 mb-1 font-medium">Tipe Transaksi Pembayaran</label>
                      <select
                        value={paymentType}
                        onChange={(e) => setPaymentType(e.target.value as any)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-200 focus:outline-none focus:border-emerald-500 font-medium"
                      >
                        <option value="INTEREST_EXTENSION">Bayar Bunga / Perpanjang Tenor (15 Hari)</option>
                        <option value="FULL_PAYMENT">Pelunasan Total Pokok + Bunga (Rilis Jaminan)</option>
                        <option value="PARTIAL_PAYMENT">Bayar Sebagian Pokok</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-1 font-medium">Metode Penerimaan Uang Kasir</label>
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value as any)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-200 focus:outline-none focus:border-emerald-500 font-medium"
                      >
                        <option value="CASH">Tunai di Outlet (Cash)</option>
                        <option value="MANUAL_TRANSFER">Transfer Manual Outlet (BCA / Mandiri)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-1 font-medium">Nominal Uang Diterima Kasir (Rp)</label>
                      <input
                        type="number"
                        value={amountPaidInput}
                        onChange={(e) => setAmountPaidInput(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-emerald-400 font-bold focus:outline-none focus:border-emerald-500 text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      onClick={handleProcessPayment}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/30 transition flex items-center gap-2 text-xs"
                    >
                      <Printer className="w-4 h-4" /> Simpan Transaksi & Cetak Kwitansi PDF
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* OVERVIEW ANALYTICS DASHBOARD TAB */}
        {/* ========================================================================= */}
        {activeRole === 'ANALYTICS' && (
          <div className="space-y-6">
            {/* Component Filter Tanggal Interaktif (Mempengaruhi Kartu Metrik Dashboard & Tabel) */}
            {renderDateFilterBar()}

            {/* KPI Metric Cards Grid (Otomatis Menyesuaikan dengan Tanggal Terfilter) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-xl flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Outstanding</span>
                    {(filterDate !== '' || startDateFilter !== '' || presetFilter !== 'ALL') && (
                      <span className="px-1.5 py-0.5 bg-blue-500/20 text-blue-300 text-[9px] font-bold rounded">Terfilter</span>
                    )}
                  </div>
                  <div className="text-xl font-extrabold text-blue-400">
                    Rp {totalOutstanding.toLocaleString('id-ID')}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                    <TrendingUp className="w-3.5 h-3.5" /> {filteredActiveLoans.length} Pinjaman Terfilter
                  </div>
                </div>
                <div className="p-3 bg-blue-600/20 border border-blue-500/30 rounded-2xl text-blue-400">
                  <Wallet className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-xl flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Estimasi Bunga</span>
                    {(filterDate !== '' || startDateFilter !== '' || presetFilter !== 'ALL') && (
                      <span className="px-1.5 py-0.5 bg-amber-500/20 text-amber-300 text-[9px] font-bold rounded">Terfilter</span>
                    )}
                  </div>
                  <div className="text-xl font-extrabold text-amber-400">
                    Rp {totalInterestExpected.toLocaleString('id-ID')}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-amber-400 font-medium">
                    <DollarSign className="w-3.5 h-3.5" /> Bunga & Biaya Titip
                  </div>
                </div>
                <div className="p-3 bg-amber-600/20 border border-amber-500/30 rounded-2xl text-amber-400">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-xl flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Jaminan Gudang</span>
                    {(filterDate !== '' || startDateFilter !== '' || presetFilter !== 'ALL') && (
                      <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-300 text-[9px] font-bold rounded">Terfilter</span>
                    )}
                  </div>
                  <div className="text-xl font-extrabold text-emerald-400">
                    {itemsInStorage} Unit
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400">
                    HP & Motor Tersimpan
                  </div>
                </div>
                <div className="p-3 bg-emerald-600/20 border border-emerald-500/30 rounded-2xl text-emerald-400">
                  <PackageCheck className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-xl flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Menunggak / Lelang</span>
                    {(filterDate !== '' || startDateFilter !== '' || presetFilter !== 'ALL') && (
                      <span className="px-1.5 py-0.5 bg-rose-500/20 text-rose-300 text-[9px] font-bold rounded">Terfilter</span>
                    )}
                  </div>
                  <div className="text-xl font-extrabold text-rose-400">
                    {defaultedCount} Unit
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-rose-400 font-medium">
                    <Flame className="w-3.5 h-3.5" /> Eksekusi Jaminan
                  </div>
                </div>
                <div className="p-3 bg-rose-600/20 border border-rose-500/30 rounded-2xl text-rose-400">
                  <AlertTriangle className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Live Activity Table */}
            <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-4 shadow-xl">
              <h3 className="font-bold text-slate-100 text-base border-b border-slate-800 pb-3 flex items-center justify-between">
                <span>Live Transaction Ledger</span>
                <span className="text-xs font-normal text-slate-400">{filteredActiveLoans.length} dari {activeLoans.length} Transaksi Terdaftar</span>
              </h3>

              {activeLoans.length === 0 ? (
                <div className="p-8 text-center bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <Inbox className="w-8 h-8 text-slate-600 mx-auto" />
                  <div className="text-xs font-semibold text-slate-400">Belum Ada Transaksi (0 Client)</div>
                  <p className="text-[10px] text-slate-500">Mulai dari tab '1. Nasabah (Client)' untuk melakukan pengajuan pertama.</p>
                </div>
              ) : filteredActiveLoans.length === 0 ? (
                <div className="p-8 text-center bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <Calendar className="w-8 h-8 text-blue-400/60 mx-auto" />
                  <div className="text-xs font-semibold text-slate-400">Tidak ada transaksi pada tanggal terpilih</div>
                  <button
                    onClick={handleResetFilters}
                    className="mt-1 px-3 py-1 bg-blue-600 text-white text-[11px] font-bold rounded-lg"
                  >
                    Reset Filter
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-950 text-slate-400 uppercase font-semibold border-b border-slate-800">
                      <tr>
                        <th className="p-3">ID Transaksi</th>
                        <th className="p-3">Nasabah</th>
                        <th className="p-3">Barang Jaminan</th>
                        <th className="p-3">Pokok Pinjaman</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Tanggal Pinjam</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {filteredActiveLoans.map((loan) => (
                        <tr key={loan.id} className="hover:bg-slate-800/40 transition">
                          <td className="p-3 font-mono font-bold text-blue-400">{loan.id}</td>
                          <td className="p-3 font-semibold text-slate-200">{loan.borrowerName}</td>
                          <td className="p-3 text-slate-300">{loan.itemModel}</td>
                          <td className="p-3 font-bold text-slate-100">Rp {loan.principal.toLocaleString('id-ID')}</td>
                          <td className="p-3">
                            <span
                              className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${loan.status === 'ACTIVE'
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : loan.status === 'DEFAULTED'
                                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                                  : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                }`}
                            >
                              {loan.status}
                            </span>
                          </td>
                          <td className="p-3 text-right text-slate-300 font-mono">{loan.disbursedAt || todayDateStr}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Kwitansi Digital Preview Modal */}
      {showReceiptModal && receiptData && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 max-w-xl w-full rounded-2xl p-6 space-y-6 text-slate-100 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <div>
                <h3 className="font-bold text-lg text-emerald-400">Kwitansi Digital Pembayaran</h3>
                <p className="text-xs text-slate-400">Bukti sah transaksi pembayaran offline outlet PinjamJamin</p>
              </div>
              <button
                onClick={() => setShowReceiptModal(false)}
                className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Printable Receipt Box */}
            <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4 text-xs">
              <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <BRLogo size={32} />
                  <div>
                    <h4 className="font-bold text-sm text-slate-100">B&R LOAN OUTLET</h4>
                    <span className="text-[10px] text-slate-400">Struk Resmi Kasir Outlet</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400">No. Kwitansi:</span>
                  <div className="font-mono font-bold text-emerald-400 text-xs">{receiptData.receiptNumber}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-slate-500">Nama Nasabah:</span>
                  <div className="font-semibold text-slate-200">{receiptData.borrowerName}</div>
                </div>
                <div>
                  <span className="text-slate-500">No. Pinjaman:</span>
                  <div className="font-semibold text-slate-200">{receiptData.loanNumber}</div>
                </div>
                <div>
                  <span className="text-slate-500">Barang Jaminan:</span>
                  <div className="font-semibold text-slate-200">{receiptData.itemModel}</div>
                </div>
                <div>
                  <span className="text-slate-500">Tipe Transaksi:</span>
                  <div className="font-semibold text-emerald-400">{receiptData.paymentTypeLabel}</div>
                </div>
              </div>

              <div className="border-t border-slate-800 pt-3 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-400">Metode Bayar:</span>
                  <span className="font-semibold text-slate-200">{receiptData.paymentMethodLabel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Sisa Pokok Pinjaman:</span>
                  <span className="font-semibold text-slate-200">Rp {receiptData.remainingPrincipal.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-emerald-400 pt-2 border-t border-slate-900">
                  <span>TOTAL DITERIMA KASIR:</span>
                  <span>Rp {receiptData.amountPaid.toLocaleString('id-ID')}</span>
                </div>
              </div>

              <div className="text-[10px] text-slate-500 pt-2 border-t border-slate-900">
                * Diterbitkan oleh Kasir: <strong>{receiptData.cashierName}</strong> pada {receiptData.date}.
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs transition flex items-center gap-2"
              >
                <Printer className="w-4 h-4" /> Cetak / Save PDF
              </button>
              <button
                onClick={() => setShowReceiptModal(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-xl text-xs transition"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Document Preview Lightbox Modal */}
      {activePreviewDoc && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 max-w-2xl w-full rounded-2xl p-6 space-y-4 text-slate-100 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Paperclip className="w-5 h-5 text-blue-400" />
                <div>
                  <h3 className="font-bold text-sm text-slate-100">{activePreviewDoc.name}</h3>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <span className="px-1.5 py-0.2 bg-blue-500/20 text-blue-300 rounded font-bold">{activePreviewDoc.type}</span>
                    <span>Ukuran: {activePreviewDoc.size}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setActivePreviewDoc(null)}
                className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-center justify-center max-h-[60vh] overflow-auto">
              {activePreviewDoc.url.startsWith('data:image') || activePreviewDoc.url.startsWith('http') ? (
                <img
                  src={activePreviewDoc.url}
                  alt={activePreviewDoc.name}
                  className="max-h-[50vh] object-contain rounded-lg shadow-md"
                />
              ) : (
                <div className="p-8 text-center space-y-2">
                  <FileText className="w-12 h-12 text-blue-400 mx-auto" />
                  <p className="text-xs text-slate-300 font-semibold">{activePreviewDoc.name}</p>
                  <p className="text-[10px] text-slate-500">Pratinjau berkas dokumen (PDF / File)</p>
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setActivePreviewDoc(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-xs transition"
              >
                Tutup Pratinjau
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
