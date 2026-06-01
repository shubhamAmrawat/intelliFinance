export type BankCategory = 'Government' | 'Private' | 'Small Finance' | 'Direct Yield';

export interface RateBracket {
  tenureMonths: number; // exact or ceiling of months
  rate: number; // annual percentage rate (e.g. 7.5)
  seniorRate: number; // rate for senior citizens (e.g. 8.0)
}

export interface Bank {
  id: string;
  name: string;
  shortName: string;
  logo: string; // Tailwind color name or visual initials
  color: string; // hex color or tailwind class for branding
  rating: string; // e.g. "CRISIL AAA"
  ratingAgency: string; // e.g. "CRISIL", "ICRA"
  safetyScore: number; // rating out of 10
  category: BankCategory;
  fdRates: RateBracket[];
  rdRates: RateBracket[];
  minDepositFD: number;
  minDepositRD: number;
  prematurePenalty: string;
  dicgcInsured: boolean;
  compoundingFrequency: 'Monthly' | 'Quarterly' | 'Half-Yearly' | 'Yearly';
}

export type InvestmentType = 'FD' | 'RD';
export type PayoutOption = 'Cumulative' | 'Monthly' | 'Quarterly';
export type InvestmentStatus = 'Active' | 'Matured' | 'Withdrawn';

export interface ActiveInvestment {
  id: string;
  type: InvestmentType;
  bankId: string;
  bankName: string;
  bankLogo: string;
  bankColor: string;
  principal: number; // for FD, this is the deposit. For RD, it is total principal deposited so far.
  monthlyInstallment?: number; // only for RD
  interestRate: number;
  startDate: string;
  tenureMonths: number;
  maturityDate: string;
  maturityAmount: number;
  accruedInterest: number;
  payoutOption: PayoutOption;
  isSeniorCitizen: boolean;
  status: InvestmentStatus;
}

export interface Transaction {
  id: string;
  type: 'Deposit' | 'Withdrawal' | 'Interest_Payout';
  investmentId: string;
  bankName: string;
  amount: number;
  date: string;
  description: string;
}

export interface PortfolioSummary {
  totalInvested: number;
  totalCurrentValue: number;
  totalAccruedInterest: number;
  totalMaturityValue: number;
  fdCount: number;
  rdCount: number;
}
