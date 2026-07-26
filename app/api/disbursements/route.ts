import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
import { prisma } from '../../../lib/prisma';
import { disbursementSchema } from '../../../lib/validations/pawn';
import { enforceAdminOnly } from '../../../lib/rbac';

async function getAuthenticatedUser(req: NextRequest) {
  const userId = req.headers.get('x-user-id') || 'admin-kasir-id';
  const role = (req.headers.get('x-user-role') as any) || 'ADMIN';
  return { id: userId, role, name: 'Siti (Kasir Outlet)', email: 'kasir@pinjamjamin.com', kycStatus: 'VERIFIED' };
}

/**
 * POST /api/disbursements - Pencatatan Pencairan Dana Tunai/Transfer di Outlet (Kasir / Admin)
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getAuthenticatedUser(req);
    enforceAdminOnly(session);

    const body = await req.json();
    const validatedData = disbursementSchema.parse(body);

    const loan = await prisma.loan.findUnique({
      where: { id: validatedData.loanId },
      include: { collateral: true },
    });

    if (!loan || loan.status !== 'APPROVED') {
      return NextResponse.json({
        success: false,
        error: 'Pinjaman tidak ditemukan atau belum disetujui untuk pencairan.',
      }, { status: 400 });
    }

    const startDate = new Date();
    const dueDate = new Date();
    dueDate.setDate(startDate.getDate() + loan.tenureDays);

    const result = await prisma.$transaction(async (tx) => {
      // 1. Update Loan to ACTIVE
      const updatedLoan = await tx.loan.update({
        where: { id: loan.id },
        data: {
          status: 'ACTIVE',
          startDate,
          dueDate,
          disbursedByAdminId: session.id,
          disbursementProofUrl: validatedData.disbursementProofUrl,
          disbursementNotes: validatedData.disbursementNotes,
        },
      });

      // 2. Update Collateral status to IN_STORAGE (Barang resmi disimpan di brankas/gudang outlet)
      await tx.collateral.update({
        where: { id: loan.collateralId },
        data: { status: 'IN_STORAGE' },
      });

      // 3. Log Audit Trail
      await tx.auditLog.create({
        data: {
          userId: session.id,
          action: 'DISBURSEMENT_RECORDED',
          targetType: 'Loan',
          targetId: loan.id,
          details: {
            principal: Number(loan.principalAmount),
            method: validatedData.disbursementMethod,
            startDate,
            dueDate,
          },
        },
      });

      return updatedLoan;
    });

    return NextResponse.json({
      success: true,
      message: 'Pencairan dana pinjaman berhasil dicatat. Barang jaminan resmi tersimpan di gudang.',
      data: result,
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message || 'Gagal mencatat pencairan dana.',
    }, { status: 400 });
  }
}
