/**
 * Financial Engine & Loan Calculation Utility for PinjamJamin
 */

export interface LoanCalculationParams {
  marketValue: number;
  ltvPercentage: number; // e.g. 60 for 60%
  requestedAmount: number;
  tenureDays: number; // e.g. 15 or 30 days
  customInterestRate?: number; // e.g. 3.5 for 3.5%
}

export interface LoanCalculationResult {
  maxLoanAmount: number;
  approvedPrincipal: number;
  interestRate: number; // %
  interestAmount: number;
  storageFee: number;
  totalRepayment: number;
}

/**
 * Menghitung batas pinjaman maksimal (LTV) dan estimasi bunga/biaya titip.
 */
export function calculateLoanTerms(params: LoanCalculationParams): LoanCalculationResult {
  const maxLoanAmount = Math.floor(params.marketValue * (params.ltvPercentage / 100));
  
  // Plafon final yang disetujui tidak boleh melebihi plafon LTV
  const approvedPrincipal = Math.min(params.requestedAmount, maxLoanAmount);

  // Default rate suku bunga berdasarkan tenor (dapat disesuaikan)
  // Misal: 15 Hari = 3.5%, 30 Hari = 7.0%
  const interestRate = params.customInterestRate ?? (params.tenureDays <= 15 ? 3.5 : 7.0);

  const interestAmount = Math.round(approvedPrincipal * (interestRate / 100));
  
  // Biaya Titip / Pemeliharaan Gudang (misal 1% flat dari nilai pokok)
  const storageFee = Math.round(approvedPrincipal * 0.01);

  const totalRepayment = approvedPrincipal + interestAmount + storageFee;

  return {
    maxLoanAmount,
    approvedPrincipal,
    interestRate,
    interestAmount,
    storageFee,
    totalRepayment,
  };
}

/**
 * Menghitung denda keterlambatan jika pembayaran lewat jatuh tempo.
 */
export function calculateOverduePenalty(dueDate: Date, principal: number): { daysOverdue: number; penaltyAmount: number } {
  const now = new Date();
  const diffTime = Math.max(0, now.getTime() - dueDate.getTime());
  const daysOverdue = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (daysOverdue <= 0) {
    return { daysOverdue: 0, penaltyAmount: 0 };
  }

  // Denda keterlambatan: 0.5% per hari dari pokok
  const dailyPenaltyRate = 0.005;
  const penaltyAmount = Math.round(principal * dailyPenaltyRate * daysOverdue);

  return {
    daysOverdue,
    penaltyAmount,
  };
}

/**
 * Menghitung tanggal jatuh tempo baru setelah perpanjangan (bayar bunga/sebagian).
 */
export function calculateNewDueDate(currentDueDate: Date, extensionDays: number): Date {
  const newDate = new Date(currentDueDate);
  newDate.setDate(newDate.getDate() + extensionDays);
  return newDate;
}
