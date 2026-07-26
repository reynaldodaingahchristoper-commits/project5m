import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
import { prisma } from '../../../lib/prisma';
import { appraisalSchema } from '../../../lib/validations/pawn';
import { enforceAppraiserOrAdmin } from '../../../lib/rbac';
import { calculateLoanTerms } from '../../../lib/calculator';

async function getAuthenticatedUser(req: NextRequest) {
  const userId = req.headers.get('x-user-id') || 'appraiser-id';
  const role = (req.headers.get('x-user-role') as any) || 'APPRAISER';
  return { id: userId, role, name: 'Budi (Penilai)', email: 'penilai@pinjamjamin.com', kycStatus: 'VERIFIED' };
}

/**
 * POST /api/appraisals - Review & Penaksiran Nilai Jaminan (Penilai / Appraiser)
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getAuthenticatedUser(req);
    enforceAppraiserOrAdmin(session);

    const body = await req.json();
    const validatedData = appraisalSchema.parse(body);

    const collateral = await prisma.collateral.findUnique({
      where: { id: validatedData.collateralId },
      include: { loans: true },
    });

    if (!collateral) {
      return NextResponse.json({ success: false, error: 'Data jaminan tidak ditemukan' }, { status: 404 });
    }

    const loan = collateral.loans[0];
    if (!loan) {
      return NextResponse.json({ success: false, error: 'Data pinjaman tidak ditemukan' }, { status: 404 });
    }

    // Calculate max loan terms
    const calc = calculateLoanTerms({
      marketValue: validatedData.marketValue,
      ltvPercentage: validatedData.ltvPercentage,
      requestedAmount: Number(loan.requestedAmount),
      tenureDays: loan.tenureDays,
    });

    // Transaction to update Collateral & Loan status
    const result = await prisma.$transaction(async (tx) => {
      let collateralStatus: any = 'APPROVED';
      let loanStatus: any = 'APPROVED';

      if (validatedData.decision === 'IN_STORE_INSPECTION') {
        collateralStatus = 'IN_STORE_INSPECTION';
        loanStatus = 'PENDING';
      } else if (validatedData.decision === 'REJECTED') {
        collateralStatus = 'REJECTED';
        loanStatus = 'PENDING';
      }

      const updatedCollateral = await tx.collateral.update({
        where: { id: collateral.id },
        data: {
          marketValue: validatedData.marketValue,
          ltvPercentage: validatedData.ltvPercentage,
          maxLoanAmount: calc.maxLoanAmount,
          appraiserId: session.id,
          appraisalNotes: validatedData.appraisalNotes,
          status: collateralStatus,
        },
      });

      const updatedLoan = await tx.loan.update({
        where: { id: loan.id },
        data: {
          principalAmount: calc.approvedPrincipal,
          interestRate: calc.interestRate,
          storageFee: calc.storageFee,
          status: loanStatus,
        },
      });

      await tx.auditLog.create({
        data: {
          userId: session.id,
          action: `APPRAISAL_${validatedData.decision}`,
          targetType: 'Collateral',
          targetId: collateral.id,
          details: { marketValue: validatedData.marketValue, maxLoan: calc.maxLoanAmount },
        },
      });

      return { updatedCollateral, updatedLoan, calc };
    });

    return NextResponse.json({
      success: true,
      message: `Hasil penaksiran jaminan berhasil disimpan: Status ${validatedData.decision}`,
      data: result,
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message || 'Gagal menyimpan penaksiran jaminan.',
    }, { status: 400 });
  }
}
