import { z } from 'zod';

// Validasi e-KYC Nasabah
export const kycVerificationSchema = z.object({
  nik: z.string().length(16, { message: 'NIK harus persis 16 digit angka' }).regex(/^\d+$/, { message: 'NIK hanya boleh berisi angka' }),
  address: z.string().min(10, { message: 'Alamat lengkap minimal 10 karakter' }),
  ktpUrl: z.string().url({ message: 'URL foto KTP tidak valid' }),
  selfieUrl: z.string().url({ message: 'URL foto selfie tidak valid' }),
});

// Validasi Pengajuan HP
export const hpCollateralSchema = z.object({
  brand: z.string().min(2, { message: 'Merk HP harus diisi' }),
  model: z.string().min(2, { message: 'Tipe/Model HP harus diisi' }),
  ramStorage: z.string().min(2, { message: 'Kapasitas RAM & Internal Storage harus diisi' }),
  conditionGrade: z.enum(['MINT', 'GOOD', 'FAIR', 'DEFECTIVE']),
  boxEquipments: z.array(z.string()).min(1, { message: 'Pilih minimal 1 kelengkapan' }),
  imei: z.string().min(15, { message: 'IMEI minimal 15 karakter' }),
  physicalNotes: z.string().optional(),
});

// Validasi Pengajuan Motor
export const motorCollateralSchema = z.object({
  brand: z.string().min(2, { message: 'Merk motor harus diisi' }),
  model: z.string().min(2, { message: 'Tipe motor harus diisi' }),
  year: z.number().int().min(2005).max(new Date().getFullYear()),
  licensePlate: z.string().min(3, { message: 'Plat nomor tidak valid' }),
  taxStatus: z.enum(['ACTIVE', 'EXPIRED']),
  bpkbStatus: z.enum(['MATCHED', 'PLEDGED_OTHER']),
  stnkStatus: z.enum(['AVAILABLE', 'LOST']),
  engineNumber: z.string().min(5, { message: 'No. Mesin wajib diisi' }),
  frameNumber: z.string().min(5, { message: 'No. Rangka wajib diisi' }),
  mileageKm: z.number().optional(),
  notes: z.string().optional(),
});

// Validasi Form Pengajuan Gadai
export const createCollateralSchema = z.object({
  borrowerProfile: z.object({
    name: z.string().min(3, { message: 'Nama lengkap minimal 3 karakter' }),
    nik: z.string().length(16, { message: 'NIK KTP harus persis 16 digit' }),
    phone: z.string().min(10, { message: 'Nomor telepon/WA minimal 10 digit' }),
    address: z.string().min(5, { message: 'Alamat lengkap minimal 5 karakter' }),
    occupation: z.string().optional(),
  }).optional(),
  type: z.enum(['HP', 'MOTOR']),
  photoUrls: z.array(z.string().url()).min(4, { message: 'Minimal unggah 4 foto fisik barang dari berbagai sudut' }),
  requestedAmount: z.number().positive({ message: 'Nominal pinjaman harus lebih dari 0' }),
  tenureDays: z.number().int().positive({ message: 'Tenor hari harus positif (misal 15 atau 30 hari)' }),
  hpDetails: hpCollateralSchema.optional(),
  motorDetails: motorCollateralSchema.optional(),
  documents: z.array(z.object({
    id: z.string(),
    name: z.string(),
    type: z.string(),
    url: z.string(),
    size: z.string().optional(),
  })).optional(),
}).refine((data) => {
  if (data.type === 'HP') return !!data.hpDetails;
  if (data.type === 'MOTOR') return !!data.motorDetails;
  return false;
}, {
  message: 'Detail barang tidak sesuai dengan jenis jaminan yang dipilih',
});

// Validasi Penaksiran oleh Appraiser
export const appraisalSchema = z.object({
  collateralId: z.string().uuid({ message: 'ID Jaminan tidak valid' }),
  marketValue: z.number().positive({ message: 'Taksiran harga pasar harus > 0' }),
  ltvPercentage: z.number().min(10).max(85, { message: 'LTV harus berada di antara 10% hingga 85%' }),
  decision: z.enum(['APPROVED', 'IN_STORE_INSPECTION', 'REJECTED']),
  appraisalNotes: z.string().optional(),
});

// Validasi Pencairan Dana oleh Kasir/Admin
export const disbursementSchema = z.object({
  loanId: z.string().uuid({ message: 'ID Pinjaman tidak valid' }),
  disbursementMethod: z.enum(['CASH', 'MANUAL_TRANSFER']),
  disbursementProofUrl: z.string().url().optional(),
  disbursementNotes: z.string().optional(),
});

// Validasi Pencatatan Pembayaran Manual Offline (Kasir)
export const manualPaymentSchema = z.object({
  loanId: z.string().uuid({ message: 'ID Pinjaman tidak valid' }),
  amountPaid: z.number().positive({ message: 'Total pembayaran harus > 0' }),
  principalPaid: z.number().min(0, { message: 'Pokok dibayar tidak boleh negatif' }),
  interestPaid: z.number().min(0, { message: 'Bunga dibayar tidak boleh negatif' }),
  penaltyPaid: z.number().min(0).default(0),
  paymentType: z.enum(['INTEREST_EXTENSION', 'FULL_PAYMENT', 'PARTIAL_PAYMENT']),
  paymentMethod: z.enum(['CASH', 'MANUAL_TRANSFER']),
  referenceNumber: z.string().optional(),
  proofUrl: z.string().url().optional(),
  notes: z.string().optional(),
  extensionDays: z.number().int().optional(),
});
