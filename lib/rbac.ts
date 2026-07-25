// Role-Based Access Control (RBAC) Security Helper

import { Role } from '../types/pawn';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: Role;
  kycStatus: string;
}

export class AuthorizationError extends Error {
  constructor(message = 'Akses ditolak: Anda tidak memiliki wewenang untuk tindakan ini.') {
    super(message);
    this.name = 'AuthorizationError';
  }
}

/**
 * Memastikan sesi pengguna memiliki salah satu dari role yang diizinkan.
 */
export function enforceRole(session: UserSession | null, allowedRoles: Role[]) {
  if (!session) {
    throw new AuthorizationError('Silakan login terlebih dahulu untuk melanjutkan.');
  }

  if (!allowedRoles.includes(session.role)) {
    throw new AuthorizationError(
      `Role '${session.role}' tidak diizinkan mengakses fitur ini.`
    );
  }
}

/**
 * Validasi spesifik untuk pencatatan pembayaran offline (hanya Kasir / ADMIN).
 */
export function enforceAdminOnly(session: UserSession | null) {
  enforceRole(session, ['ADMIN']);
}

/**
 * Validasi spesifik untuk penaksiran jaminan (Penilai / APPRAISER & ADMIN).
 */
export function enforceAppraiserOrAdmin(session: UserSession | null) {
  enforceRole(session, ['APPRAISER', 'ADMIN']);
}

/**
 * Validasi apakah nasabah mengakses datanya sendiri atau diakses oleh Admin.
 */
export function enforceOwnerOrAdmin(session: UserSession | null, resourceOwnerId: string) {
  if (!session) {
    throw new AuthorizationError('Silakan login terlebih dahulu.');
  }

  if (session.role === 'ADMIN') return;

  if (session.id !== resourceOwnerId) {
    throw new AuthorizationError('Anda hanya dapat mengakses data pinjaman milik Anda sendiri.');
  }
}
