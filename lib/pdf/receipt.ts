/**
 * Generator Kwitansi Digital (Receipt Template Generator)
 */

export interface ReceiptData {
  receiptNumber: string;
  transactionDate: string;
  customerName: string;
  customerPhone: string;
  loanNumber: string;
  collateralType: string;
  collateralModel: string;
  paymentTypeLabel: string;
  paymentMethodLabel: string;
  amountPaid: number;
  principalPaid: number;
  interestPaid: number;
  penaltyPaid: number;
  remainingPrincipal: number;
  newDueDate?: string;
  adminName: string;
  notes?: string;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Menghasilkan HTML printable kwitansi pembayaran resmi outlet yang siap di-print atau di-export ke PDF.
 */
export function generateReceiptHtml(data: ReceiptData): string {
  return `
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Kwitansi Pembayaran - ${data.receiptNumber}</title>
  <style>
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #1e293b; margin: 0; padding: 24px; font-size: 14px; background: #fff; }
    .container { max-width: 650px; margin: 0 auto; border: 2px solid #e2e8f0; padding: 24px; border-radius: 8px; }
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 16px; margin-bottom: 20px; }
    .company-title { font-size: 22px; font-weight: bold; color: #0f172a; letter-spacing: 0.5px; }
    .company-subtitle { font-size: 12px; color: #64748b; margin-top: 4px; }
    .receipt-title { font-size: 18px; font-weight: bold; text-transform: uppercase; color: #2563eb; text-align: right; }
    .receipt-no { font-size: 13px; color: #475569; margin-top: 4px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }
    .section-box { background: #f8fafc; padding: 12px 16px; border-radius: 6px; border: 1px solid #f1f5f9; }
    .section-title { font-weight: bold; font-size: 12px; text-transform: uppercase; color: #64748b; margin-bottom: 6px; }
    .info-row { display: flex; justify-content: space-between; margin-bottom: 4px; }
    .info-label { color: #64748b; }
    .info-value { font-weight: 600; color: #0f172a; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
    th { background: #f1f5f9; text-align: left; padding: 10px; font-size: 12px; text-transform: uppercase; color: #475569; border-bottom: 2px solid #cbd5e1; }
    td { padding: 10px; border-bottom: 1px solid #e2e8f0; }
    .total-row td { font-weight: bold; font-size: 16px; background: #eff6ff; color: #1e40af; border-top: 2px solid #bfdbfe; }
    .footer-signatures { display: flex; justify-content: space-between; margin-top: 40px; text-align: center; }
    .sig-box { width: 45%; }
    .sig-line { margin-top: 60px; border-bottom: 1px solid #94a3b8; font-weight: bold; }
    .terms { font-size: 10px; color: #94a3b8; margin-top: 24px; border-top: 1px dashed #cbd5e1; padding-top: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div>
        <div class="company-title">PINJAMJAMIN OUTLET</div>
        <div class="company-subtitle">Layanan Gadai HP & Sepeda Motor Terpercaya</div>
      </div>
      <div>
        <div class="receipt-title">KWITANSI RESMI</div>
        <div class="receipt-no">No: <strong>${data.receiptNumber}</strong></div>
      </div>
    </div>

    <div class="grid">
      <div class="section-box">
        <div class="section-title">Data Nasabah</div>
        <div class="info-row"><span class="info-label">Nama:</span> <span class="info-value">${data.customerName}</span></div>
        <div class="info-row"><span class="info-label">No. HP:</span> <span class="info-value">${data.customerPhone}</span></div>
        <div class="info-row"><span class="info-label">No. Pinjaman:</span> <span class="info-value">${data.loanNumber}</span></div>
      </div>

      <div class="section-box">
        <div class="section-title">Detail Jaminan & Transaksi</div>
        <div class="info-row"><span class="info-label">Barang:</span> <span class="info-value">${data.collateralType} - ${data.collateralModel}</span></div>
        <div class="info-row"><span class="info-label">Tgl Pembayaran:</span> <span class="info-value">${data.transactionDate}</span></div>
        <div class="info-row"><span class="info-label">Metode:</span> <span class="info-value">${data.paymentMethodLabel}</span></div>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>Deskripsi Item Pembayaran</th>
          <th>Tipe Transaksi</th>
          <th style="text-align: right;">Jumlah (Rp)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Pembayaran Pokok Pinjaman</td>
          <td>${data.paymentTypeLabel}</td>
          <td style="text-align: right;">${formatRupiah(data.principalPaid)}</td>
        </tr>
        <tr>
          <td>Bunga & Biaya Titip / Pemeliharaan</td>
          <td>${data.paymentTypeLabel}</td>
          <td style="text-align: right;">${formatRupiah(data.interestPaid)}</td>
        </tr>
        ${
          data.penaltyPaid > 0
            ? `<tr>
                <td>Denda Keterlambatan Jatuh Tempo</td>
                <td>Pinalti</td>
                <td style="text-align: right; color: #dc2626;">${formatRupiah(data.penaltyPaid)}</td>
               </tr>`
            : ''
        }
        <tr class="total-row">
          <td colspan="2">TOTAL DIBAYARKAN (NET)</td>
          <td style="text-align: right;">${formatRupiah(data.amountPaid)}</td>
        </tr>
      </tbody>
    </table>

    <div class="section-box" style="margin-bottom: 20px;">
      <div class="info-row"><span class="info-label">Sisa Pokok Pinjaman:</span> <span class="info-value">${formatRupiah(data.remainingPrincipal)}</span></div>
      ${
        data.newDueDate
          ? `<div class="info-row"><span class="info-label">Tanggal Jatuh Tempo Baru:</span> <span class="info-value" style="color: #2563eb;">${data.newDueDate}</span></div>`
          : ''
      }
      ${data.notes ? `<div class="info-row"><span class="info-label">Catatan Kasir:</span> <span class="info-value">${data.notes}</span></div>` : ''}
    </div>

    <div class="footer-signatures">
      <div class="sig-box">
        <div>Nasabah (Pembayar)</div>
        <div class="sig-line">${data.customerName}</div>
      </div>
      <div class="sig-box">
        <div>Kasir / Admin Keuangan</div>
        <div class="sig-line">${data.adminName}</div>
      </div>
    </div>

    <div class="terms">
      * Kwitansi ini adalah bukti pembayaran yang sah yang dikeluarkan secara resmi oleh outlet PinjamJamin.<br/>
      * Harap simpan kwitansi ini sebagai syarat pengambilan jaminan atau pembayaran perpanjangan berikutnya.
    </div>
  </div>
</body>
</html>
  `;
}
