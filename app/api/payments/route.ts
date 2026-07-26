import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
import { prisma } from '../../../lib/prisma';
import { manualPaymentSchema } from '../../../lib/validations/pawn';
import { enforceAdminOnly } from '../../../lib/rbac';
import { calculateNewDueDate } from '../../../lib/calculator';
import { formatRupiah, generateReceiptHtml } from '../../../lib/pdf/receipt';

async function getAuthenticatedUser(req: NextRequest) {
  const userId = req.headers.get('x-user-id') || 'admin-kasir-id';
  const role = (req.headers.get('x-user-role') as any) || 'ADMIN';
  return { id: userId, role, name: 'Siti (Kasir Outlet)', email: 'kasir@pinjamjamin.com', kycStatus: 'VERIFIED' };
}

/**
 * POST /api/payments - Pencatatan Pembayaran Offline & Penerbitan Kwitansi (Admin/Kasir)
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getAuthenticatedUser(req);
    enforceAdminOnly(session); // RBAC: Pembayaran manual HANYA bisa diinput oleh Kasir/Admin

    const body = await req.json();
    const validatedData = manualPaymentSchema.parse(body);

    const loan = await prisma.loan.findUnique({
      where: { id: validatedData.loanId },
      include: { user: true, collateral: true, manualPayments: true },
    });

    if (!loan || (loan.status !== 'ACTIVE' && loan.status !== 'EXTENDED' && loan.status !== 'DEFAULTED')) {
      return NextResponse.json({
        success: false,
        error: 'Pinjaman tidak aktif atau sudah lunas.',
      }, { status: 400 });
    }

    const currentPrincipal = Number(loan.principalAmount);
    const newPrincipalPaidTotal = Number(validatedData.principalPaid || 0);
    const remainingPrincipal = Math.max(0, currentPrincipal - newPrincipalPaidTotal);

    // Hitung tanggal jatuh tempo baru jika ada perpanjangan
    let updatedDueDate = loan.dueDate;
    if (validatedData.paymentType === 'INTEREST_EXTENSION') {
      const extDays = validatedData.extensionDays || loan.tenureDays || 15;
      updatedDueDate = calculateNewDueDate(loan.dueDate || new Date(), extDays);
    }

    // Nomor kwitansi acak unik
    const paymentCount = await prisma.manualPayment.count();
    const receiptNumber = `RCP-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(paymentCount + 1).padStart(5, '0')}`;

    // Execute Database Transaction
    const result = await prisma.$transaction(async (tx) => {
      // 1. Catat manual payment
      const payment = await tx.manualPayment.create({
        data: {
          receiptNumber,
          loanId: loan.id,
          adminId: session.id,
          amountPaid: validatedData.amountPaid,
          principalPaid: validatedData.principalPaid,
          interestPaid: validatedData.interestPaid,
          penaltyPaid: validatedData.penaltyPaid || 0,
          paymentType: validatedData.paymentType,
          paymentMethod: validatedData.paymentMethod,
          referenceNumber: validatedData.referenceNumber,
          proofUrl: validatedData.proofUrl,
          notes: validatedData.notes,
          newDueDate: updatedDueDate,
        },
      });

      // 2. Update status Loan & Collateral jika lunas / perpanjang
      let nextLoanStatus: any = loan.status;
      let nextCollateralStatus: any = loan.collateral.status;

      if (validatedData.paymentType === 'FULL_PAYMENT' || remainingPrincipal <= 0) {
        nextLoanStatus = 'PAID';
        nextCollateralStatus = 'RELEASED'; // Barang siap dikembalikan ke nasabah
      } else if (validatedData.paymentType === 'INTEREST_EXTENSION') {
        nextLoanStatus = 'EXTENDED';
      }

      const updatedLoan = await tx.loan.update({
        where: { id: loan.id },
        data: {
          principalAmount: remainingPrincipal,
          dueDate: updatedDueDate,
          status: nextLoanStatus,
          closedAt: nextLoanStatus === 'PAID' ? new Date() : null,
        },
      });

      if (nextCollateralStatus !== loan.collateral.status) {
        await tx.collateral.update({
          where: { id: loan.collateralId },
          data: { status: nextCollateralStatus },
        });
      }

      // 3. Record Audit Log
      await tx.auditLog.create({
        data: {
          userId: session.id,
          action: `PAYMENT_RECORDED_${validatedData.paymentType}`,
          targetType: 'ManualPayment',
          targetId: payment.id,
          details: { amountPaid: validatedData.amountPaid, remainingPrincipal },
        },
      });

      return { payment, updatedLoan };
    });

    // Label deskripsi kwitansi
    const typeLabels: Record<string, string> = {
      INTEREST_EXTENSION: 'Perpanjang Tenor (Bayar Bunga)',
      FULL_PAYMENT: 'Pelunasan Total Pokok',
      PARTIAL_PAYMENT: 'Pembayaran Sebagian Pokok',
    };

    const detailsObj = loan.collateral.details as any;
    const collateralModel = `${detailsObj.brand || ''} ${detailsObj.model || ''}`;

    // Generate Kwitansi Digital HTML Output
    const receiptHtml = generateReceiptHtml({
      receiptNumber,
      transactionDate: new Date().toLocaleDateString('id-ID', { dateStyle: 'medium' }),
      customerName: loan.user.name,
      customerPhone: loan.user.phone,
      loanNumber: loan.loanNumber,
      collateralType: loan.collateral.type,
      collateralModel,
      paymentTypeLabel: typeLabels[validatedData.paymentType] || validatedData.paymentType,
      paymentMethodLabel: validatedData.paymentMethod === 'CASH' ? 'Tunai di Outlet' : 'Transfer Manual Outlet',
      amountPaid: validatedData.amountPaid,
      principalPaid: validatedData.principalPaid,
      interestPaid: validatedData.interestPaid,
      penaltyPaid: validatedData.penaltyPaid || 0,
      remainingPrincipal,
      newDueDate: updatedDueDate ? updatedDueDate.toLocaleDateString('id-ID', { dateStyle: 'medium' }) : undefined,
      adminName: session.name,
      notes: validatedData.notes,
    });

    return NextResponse.json({
      success: true,
      message: 'Transaksi pembayaran offline berhasil dicatat dan kwitansi digital telah diterbitkan.',
      data: {
        receiptNumber,
        payment: result.payment,
        loan: result.updatedLoan,
        receiptHtml,
      },
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message || 'Gagal mencatat transaksi pembayaran.',
    }, { status: 400 });
  }
}
