import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
import { prisma } from '../../../lib/prisma';
import { createCollateralSchema } from '../../../lib/validations/pawn';
import { enforceRole } from '../../../lib/rbac';

// Mock getSession helper for demonstration (replace with NextAuth getSession)
async function getAuthenticatedUser(req: NextRequest) {
  const userId = req.headers.get('x-user-id') || 'mock-client-id';
  const role = (req.headers.get('x-user-role') as any) || 'CLIENT';
  return { id: userId, role, name: 'Nasabah Test', email: 'nasabah@example.com', kycStatus: 'VERIFIED' };
}

/**
 * POST /api/collaterals - Pengajuan Barang Jaminan Online (Nasabah)
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getAuthenticatedUser(req);
    enforceRole(session, ['CLIENT']);

    const body = await req.json();
    const validatedData = createCollateralSchema.parse(body);

    const itemDetails = validatedData.type === 'HP' ? validatedData.hpDetails : validatedData.motorDetails;
    const detailsJson = {
      ...itemDetails,
      documents: validatedData.documents || [],
    };

    // Save Collateral to DB
    const collateral = await prisma.collateral.create({
      data: {
        userId: session.id,
        type: validatedData.type,
        details: detailsJson as any,
        photoUrls: validatedData.photoUrls,
        status: 'PENDING',
      },
    });

    // Create Initial Draft Loan Request
    const loanCount = await prisma.loan.count();
    const loanNumber = `LOAN-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(loanCount + 1).padStart(4, '0')}`;

    const loan = await prisma.loan.create({
      data: {
        loanNumber,
        userId: session.id,
        collateralId: collateral.id,
        requestedAmount: validatedData.requestedAmount,
        principalAmount: 0, // Belum disetujui appraiser
        interestRate: 0,
        tenureDays: validatedData.tenureDays,
        status: 'PENDING',
      },
    });

    // Record Audit Log
    await prisma.auditLog.create({
      data: {
        userId: session.id,
        action: 'SUBMIT_COLLATERAL',
        targetType: 'Collateral',
        targetId: collateral.id,
        details: { type: validatedData.type, requestedAmount: validatedData.requestedAmount },
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Pengajuan jaminan barang berhasil dikirim. Menunggu verifikasi Penilai.',
      data: { collateral, loan },
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message || 'Gagal memproses pengajuan barang jaminan.',
    }, { status: 400 });
  }
}
