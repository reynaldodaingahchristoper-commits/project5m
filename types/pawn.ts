// TypeScript Interfaces & Types for PinjamJamin Platform

export type Role = 'CLIENT' | 'APPRAISER' | 'ADMIN';
export type KycStatus = 'UNVERIFIED' | 'PENDING' | 'VERIFIED' | 'REJECTED';

export type CollateralType = 'HP' | 'MOTOR';

export type CollateralStatus =
  | 'PENDING'
  | 'UNDER_REVIEW'
  | 'APPROVED'
  | 'IN_STORE_INSPECTION'
  | 'REJECTED'
  | 'IN_STORAGE'
  | 'RELEASED'
  | 'AUCTIONED';

export type LoanStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'ACTIVE'
  | 'PAID'
  | 'EXTENDED'
  | 'DEFAULTED'
  | 'AUCTION_READY';

export type PaymentType =
  | 'INTEREST_EXTENSION'
  | 'FULL_PAYMENT'
  | 'PARTIAL_PAYMENT';

export type PaymentMethod = 'CASH' | 'MANUAL_TRANSFER';

// Dynamic Collateral JSON Payloads
export interface HpCollateralDetails {
  brand: string;
  model: string;
  ramStorage: string; // e.g. "8GB / 128GB"
  conditionGrade: 'MINT' | 'GOOD' | 'FAIR' | 'DEFECTIVE';
  boxEquipments: string[]; // e.g. ["CHARGER", "ORIGINAL_BOX", "RECIEPT"]
  imei: string;
  physicalNotes?: string;
}

export interface MotorCollateralDetails {
  brand: string;
  model: string;
  year: number;
  licensePlate: string; // e.g. "B 1234 ABC"
  taxStatus: 'ACTIVE' | 'EXPIRED';
  bpkbStatus: 'MATCHED' | 'PLEDGED_OTHER';
  stnkStatus: 'AVAILABLE' | 'LOST';
  engineNumber: string;
  frameNumber: string;
  mileageKm?: number;
  notes?: string;
}

export type CollateralDetails = HpCollateralDetails | MotorCollateralDetails;

// API Input DTOs
export interface CreateCollateralDTO {
  type: CollateralType;
  details: CollateralDetails;
  photoUrls: string[];
  requestedAmount: number;
  tenureDays: number;
}

export interface AppraisalInputDTO {
  collateralId: string;
  marketValue: number;
  ltvPercentage: number; // e.g., 60 for 60%
  decision: 'APPROVED' | 'IN_STORE_INSPECTION' | 'REJECTED';
  notes?: string;
}

export interface RecordDisbursementDTO {
  loanId: string;
  disbursementMethod: PaymentMethod;
  disbursementProofUrl?: string;
  notes?: string;
}

export interface RecordManualPaymentDTO {
  loanId: string;
  amountPaid: number;
  principalPaid: number;
  interestPaid: number;
  penaltyPaid?: number;
  paymentType: PaymentType;
  paymentMethod: PaymentMethod;
  referenceNumber?: string;
  proofUrl?: string;
  notes?: string;
  extensionDays?: number; // Optional if extending tenure
}
