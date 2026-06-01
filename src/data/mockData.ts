import type { Bank, ActiveInvestment, Transaction } from '../types';

export const mockBanks: Bank[] = [
  {
    id: 'sbi',
    name: 'State Bank of India',
    shortName: 'SBI',
    logo: 'S',
    color: '#0054a6', // SBI Blue
    rating: 'AAA (Stable)',
    ratingAgency: 'CRISIL',
    safetyScore: 9.9,
    category: 'Government',
    minDepositFD: 1000,
    minDepositRD: 100,
    prematurePenalty: '0.50% - 1.00% penalty on applicable rate',
    dicgcInsured: true,
    compoundingFrequency: 'Quarterly',
    fdRates: [
      { tenureMonths: 3, rate: 5.50, seniorRate: 6.00 },
      { tenureMonths: 6, rate: 6.25, seniorRate: 6.75 },
      { tenureMonths: 12, rate: 6.80, seniorRate: 7.30 },
      { tenureMonths: 24, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 36, rate: 6.75, seniorRate: 7.25 },
      { tenureMonths: 60, rate: 6.50, seniorRate: 7.50 },
      { tenureMonths: 120, rate: 6.50, seniorRate: 7.50 }
    ],
    rdRates: [
      { tenureMonths: 12, rate: 6.80, seniorRate: 7.30 },
      { tenureMonths: 24, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 36, rate: 6.75, seniorRate: 7.25 },
      { tenureMonths: 60, rate: 6.50, seniorRate: 7.50 },
      { tenureMonths: 120, rate: 6.50, seniorRate: 7.50 }
    ]
  },
  {
    id: 'hdfc',
    name: 'HDFC Bank',
    shortName: 'HDFC',
    logo: 'H',
    color: '#1c3f94', // HDFC Blue/Red Accent
    rating: 'AAA (Stable)',
    ratingAgency: 'CRISIL',
    safetyScore: 9.8,
    category: 'Private',
    minDepositFD: 5000,
    minDepositRD: 1000,
    prematurePenalty: '1.00% penalty on applicable rate',
    dicgcInsured: true,
    compoundingFrequency: 'Quarterly',
    fdRates: [
      { tenureMonths: 3, rate: 6.00, seniorRate: 6.50 },
      { tenureMonths: 6, rate: 6.60, seniorRate: 7.10 },
      { tenureMonths: 12, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 24, rate: 7.30, seniorRate: 7.80 },
      { tenureMonths: 36, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 60, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 120, rate: 7.00, seniorRate: 7.75 }
    ],
    rdRates: [
      { tenureMonths: 12, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 24, rate: 7.30, seniorRate: 7.80 },
      { tenureMonths: 36, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 60, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 120, rate: 7.00, seniorRate: 7.75 }
    ]
  },
  {
    id: 'icici',
    name: 'ICICI Bank',
    shortName: 'ICICI',
    logo: 'I',
    color: '#f58220', // ICICI Orange
    rating: 'AAA (Stable)',
    ratingAgency: 'ICRA',
    safetyScore: 9.8,
    category: 'Private',
    minDepositFD: 10000,
    minDepositRD: 500,
    prematurePenalty: '0.50% - 1.00% penalty depending on tenure',
    dicgcInsured: true,
    compoundingFrequency: 'Quarterly',
    fdRates: [
      { tenureMonths: 3, rate: 6.00, seniorRate: 6.50 },
      { tenureMonths: 6, rate: 6.65, seniorRate: 7.15 },
      { tenureMonths: 12, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 24, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 36, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 60, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 120, rate: 6.90, seniorRate: 7.40 }
    ],
    rdRates: [
      { tenureMonths: 12, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 24, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 36, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 60, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 120, rate: 6.90, seniorRate: 7.40 }
    ]
  },
  {
    id: 'axis',
    name: 'Axis Bank',
    shortName: 'Axis',
    logo: 'A',
    color: '#ae1c4f', // Axis Burgundy
    rating: 'AAA (Stable)',
    ratingAgency: 'CRISIL',
    safetyScore: 9.7,
    category: 'Private',
    minDepositFD: 5000,
    minDepositRD: 1000,
    prematurePenalty: '1.00% penalty on applicable rate',
    dicgcInsured: true,
    compoundingFrequency: 'Quarterly',
    fdRates: [
      { tenureMonths: 3, rate: 6.00, seniorRate: 6.50 },
      { tenureMonths: 6, rate: 6.70, seniorRate: 7.20 },
      { tenureMonths: 12, rate: 7.20, seniorRate: 7.70 },
      { tenureMonths: 24, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 36, rate: 7.10, seniorRate: 7.60 },
      { tenureMonths: 60, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 120, rate: 7.00, seniorRate: 7.75 }
    ],
    rdRates: [
      { tenureMonths: 12, rate: 7.20, seniorRate: 7.70 },
      { tenureMonths: 24, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 36, rate: 7.10, seniorRate: 7.60 },
      { tenureMonths: 60, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 120, rate: 7.00, seniorRate: 7.75 }
    ]
  },
  {
    id: 'kotak',
    name: 'Kotak Mahindra Bank',
    shortName: 'Kotak',
    logo: 'K',
    color: '#e61a22', // Kotak Red/Blue
    rating: 'AAA (Stable)',
    ratingAgency: 'ICRA',
    safetyScore: 9.7,
    category: 'Private',
    minDepositFD: 5000,
    minDepositRD: 100,
    prematurePenalty: '1.00% penalty on applicable rate',
    dicgcInsured: true,
    compoundingFrequency: 'Quarterly',
    fdRates: [
      { tenureMonths: 3, rate: 5.75, seniorRate: 6.25 },
      { tenureMonths: 6, rate: 6.50, seniorRate: 7.00 },
      { tenureMonths: 12, rate: 7.15, seniorRate: 7.65 },
      { tenureMonths: 24, rate: 7.20, seniorRate: 7.70 },
      { tenureMonths: 36, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 60, rate: 6.25, seniorRate: 6.75 },
      { tenureMonths: 120, rate: 6.25, seniorRate: 6.75 }
    ],
    rdRates: [
      { tenureMonths: 12, rate: 7.15, seniorRate: 7.65 },
      { tenureMonths: 24, rate: 7.20, seniorRate: 7.70 },
      { tenureMonths: 36, rate: 7.00, seniorRate: 7.50 },
      { tenureMonths: 60, rate: 6.25, seniorRate: 6.75 },
      { tenureMonths: 120, rate: 6.25, seniorRate: 6.75 }
    ]
  },
  {
    id: 'idfc',
    name: 'IDFC FIRST Bank',
    shortName: 'IDFC',
    logo: 'D',
    color: '#9e1b1e', // IDFC Crimson
    rating: 'AA+ (Positive)',
    ratingAgency: 'CRISIL',
    safetyScore: 9.2,
    category: 'Private',
    minDepositFD: 10000,
    minDepositRD: 100,
    prematurePenalty: '0.50% penalty on applicable rate',
    dicgcInsured: true,
    compoundingFrequency: 'Quarterly',
    fdRates: [
      { tenureMonths: 3, rate: 6.50, seniorRate: 7.00 },
      { tenureMonths: 6, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 12, rate: 7.75, seniorRate: 8.25 },
      { tenureMonths: 24, rate: 7.75, seniorRate: 8.25 },
      { tenureMonths: 36, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 60, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 120, rate: 7.25, seniorRate: 7.75 }
    ],
    rdRates: [
      { tenureMonths: 12, rate: 7.75, seniorRate: 8.25 },
      { tenureMonths: 24, rate: 7.75, seniorRate: 8.25 },
      { tenureMonths: 36, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 60, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 120, rate: 7.25, seniorRate: 7.75 }
    ]
  },
  {
    id: 'utkarsh',
    name: 'Utkarsh Small Finance Bank',
    shortName: 'Utkarsh SFB',
    logo: 'U',
    color: '#0083ca', // Utkarsh Sky Blue
    rating: 'A+ (Stable)',
    ratingAgency: 'CARE',
    safetyScore: 8.5,
    category: 'Small Finance',
    minDepositFD: 1000,
    minDepositRD: 500,
    prematurePenalty: '1.00% penalty on applicable rate',
    dicgcInsured: true,
    compoundingFrequency: 'Quarterly',
    fdRates: [
      { tenureMonths: 3, rate: 7.00, seniorRate: 7.60 },
      { tenureMonths: 6, rate: 7.75, seniorRate: 8.35 },
      { tenureMonths: 12, rate: 8.50, seniorRate: 9.10 },
      { tenureMonths: 24, rate: 8.60, seniorRate: 9.20 },
      { tenureMonths: 36, rate: 8.25, seniorRate: 8.85 },
      { tenureMonths: 60, rate: 7.75, seniorRate: 8.35 },
      { tenureMonths: 120, rate: 7.25, seniorRate: 7.85 }
    ],
    rdRates: [
      { tenureMonths: 12, rate: 8.50, seniorRate: 9.10 },
      { tenureMonths: 24, rate: 8.60, seniorRate: 9.20 },
      { tenureMonths: 36, rate: 8.25, seniorRate: 8.85 },
      { tenureMonths: 60, rate: 7.75, seniorRate: 8.35 },
      { tenureMonths: 120, rate: 7.25, seniorRate: 7.85 }
    ]
  },
  {
    id: 'equitas',
    name: 'Equitas Small Finance Bank',
    shortName: 'Equitas SFB',
    logo: 'E',
    color: '#008751', // Equitas Teal
    rating: 'AA- (Stable)',
    ratingAgency: 'CRISIL',
    safetyScore: 8.8,
    category: 'Small Finance',
    minDepositFD: 5000,
    minDepositRD: 1000,
    prematurePenalty: 'No penalty on premature withdrawal after 6 months',
    dicgcInsured: true,
    compoundingFrequency: 'Quarterly',
    fdRates: [
      { tenureMonths: 3, rate: 6.75, seniorRate: 7.25 },
      { tenureMonths: 6, rate: 7.50, seniorRate: 8.00 },
      { tenureMonths: 12, rate: 8.25, seniorRate: 8.75 },
      { tenureMonths: 24, rate: 8.30, seniorRate: 8.80 },
      { tenureMonths: 36, rate: 8.00, seniorRate: 8.50 },
      { tenureMonths: 60, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 120, rate: 7.00, seniorRate: 7.50 }
    ],
    rdRates: [
      { tenureMonths: 12, rate: 8.25, seniorRate: 8.75 },
      { tenureMonths: 24, rate: 8.30, seniorRate: 8.80 },
      { tenureMonths: 36, rate: 8.00, seniorRate: 8.50 },
      { tenureMonths: 60, rate: 7.25, seniorRate: 7.75 },
      { tenureMonths: 120, rate: 7.00, seniorRate: 7.50 }
    ]
  },
  {
    id: 'intellifinance',
    name: 'IntelliFinance Native Yield',
    shortName: 'IntelliFinance',
    logo: 'IF',
    color: '#09090b', // Charcoal/Black native color
    rating: 'AAA (Sovereign Backed)',
    ratingAgency: 'Sovereign Guaranteed',
    safetyScore: 10.0,
    category: 'Direct Yield',
    minDepositFD: 500,
    minDepositRD: 100,
    prematurePenalty: '0% penalty on premature withdrawal',
    dicgcInsured: true,
    compoundingFrequency: 'Quarterly',
    fdRates: [
      { tenureMonths: 3, rate: 7.50, seniorRate: 8.00 },
      { tenureMonths: 6, rate: 8.25, seniorRate: 8.75 },
      { tenureMonths: 12, rate: 9.10, seniorRate: 9.60 },
      { tenureMonths: 24, rate: 9.25, seniorRate: 9.75 },
      { tenureMonths: 36, rate: 9.00, seniorRate: 9.50 },
      { tenureMonths: 60, rate: 8.75, seniorRate: 9.25 },
      { tenureMonths: 120, rate: 8.50, seniorRate: 9.00 }
    ],
    rdRates: [
      { tenureMonths: 12, rate: 8.90, seniorRate: 9.40 },
      { tenureMonths: 24, rate: 9.00, seniorRate: 9.50 },
      { tenureMonths: 36, rate: 8.75, seniorRate: 9.25 },
      { tenureMonths: 60, rate: 8.50, seniorRate: 9.00 },
      { tenureMonths: 120, rate: 8.25, seniorRate: 8.75 }
    ]
  }
];

// Helper calculations
export const calculateFDDetails = (
  principal: number,
  ratePercent: number,
  tenureMonths: number,
  payoutOption: 'Cumulative' | 'Monthly' | 'Quarterly'
) => {
  const rate = ratePercent / 100;
  const tenureYears = tenureMonths / 12;

  let maturityAmount = 0;
  let totalInterest = 0;

  if (payoutOption === 'Cumulative') {
    // Quarterly compounding: A = P * (1 + r/4)^(4*t)
    maturityAmount = principal * Math.pow(1 + rate / 4, 4 * tenureYears);
    totalInterest = maturityAmount - principal;
  } else if (payoutOption === 'Monthly') {
    // Paid out monthly: Interest = P * r/12 per month. Principal paid back at end.
    totalInterest = principal * rate * tenureYears;
    maturityAmount = principal; // Interest is paid out regularly, principal remains same
  } else if (payoutOption === 'Quarterly') {
    // Paid out quarterly: Interest = P * r/4 per quarter. Principal paid back at end.
    totalInterest = principal * rate * tenureYears;
    maturityAmount = principal;
  }

  return {
    principal,
    interestEarned: Math.round(totalInterest),
    maturityAmount: Math.round(maturityAmount + (payoutOption !== 'Cumulative' ? 0 : 0)), // adjustments
    accruedInterest: Math.round(totalInterest * 0.15), // Mocking that 15% of the time has elapsed for active visual rendering
    monthlyPayout: payoutOption === 'Monthly' ? Math.round(principal * (rate / 12)) : 0,
    quarterlyPayout: payoutOption === 'Quarterly' ? Math.round(principal * (rate / 4)) : 0
  };
};

export const calculateRDDetails = (
  monthlyInstallment: number,
  ratePercent: number,
  tenureMonths: number
) => {
  const rate = ratePercent / 100;
  let maturityAmount = 0;
  let totalPrincipalInvested = monthlyInstallment * tenureMonths;

  // Indian banks compound RD interest quarterly.
  // Each monthly installment gets compounded for its remaining period.
  // Compound factors: (1 + r/4)^(remaining_months / 3)
  for (let month = 1; month <= tenureMonths; month++) {
    const remainingMonths = tenureMonths - month + 1;
    const remainingQuarters = remainingMonths / 3;
    const amount = monthlyInstallment * Math.pow(1 + rate / 4, remainingQuarters);
    maturityAmount += amount;
  }

  const interestEarned = maturityAmount - totalPrincipalInvested;

  return {
    totalPrincipal: totalPrincipalInvested,
    interestEarned: Math.round(interestEarned),
    maturityAmount: Math.round(maturityAmount),
    accruedInterest: Math.round(interestEarned * 0.25) // Mocking elapsed time
  };
};

// Initial Active Investments
export const initialInvestments: ActiveInvestment[] = [
  {
    id: 'inv-1',
    type: 'FD',
    bankId: 'hdfc',
    bankName: 'HDFC Bank',
    bankLogo: 'H',
    bankColor: '#1c3f94',
    principal: 200000,
    interestRate: 7.25,
    startDate: '2026-01-15',
    tenureMonths: 12,
    maturityDate: '2027-01-15',
    maturityAmount: 214878, // exact calculation rounded
    accruedInterest: 5410,
    payoutOption: 'Cumulative',
    isSeniorCitizen: false,
    status: 'Active'
  },
  {
    id: 'inv-2',
    type: 'RD',
    bankId: 'sbi',
    bankName: 'State Bank of India',
    bankLogo: 'S',
    bankColor: '#0054a6',
    principal: 50000, // 10,000 * 5 months deposited
    monthlyInstallment: 10000,
    interestRate: 7.00,
    startDate: '2026-01-01',
    tenureMonths: 24, // 2 year RD
    maturityDate: '2028-01-01',
    maturityAmount: 258165, // maturity after 24 months
    accruedInterest: 1020,
    payoutOption: 'Cumulative',
    isSeniorCitizen: false,
    status: 'Active'
  },
  {
    id: 'inv-3',
    type: 'FD',
    bankId: 'utkarsh',
    bankName: 'Utkarsh Small Finance Bank',
    bankLogo: 'U',
    bankColor: '#0083ca',
    principal: 100000,
    interestRate: 9.10, // Senior citizen rate for 12 months
    startDate: '2025-08-10',
    tenureMonths: 12,
    maturityDate: '2026-08-10',
    maturityAmount: 109416,
    accruedInterest: 7120,
    payoutOption: 'Cumulative',
    isSeniorCitizen: true,
    status: 'Active'
  }
];

export const initialTransactions: Transaction[] = [
  {
    id: 'tx-1',
    type: 'Deposit',
    investmentId: 'inv-1',
    bankName: 'HDFC Bank',
    amount: 200000,
    date: '2026-01-15',
    description: 'FD Booking - Cumulative payout'
  },
  {
    id: 'tx-2',
    type: 'Deposit',
    investmentId: 'inv-2',
    bankName: 'State Bank of India',
    amount: 10000,
    date: '2026-01-01',
    description: 'RD Installment #1'
  },
  {
    id: 'tx-3',
    type: 'Deposit',
    investmentId: 'inv-2',
    bankName: 'State Bank of India',
    amount: 10000,
    date: '2026-02-01',
    description: 'RD Installment #2'
  },
  {
    id: 'tx-4',
    type: 'Deposit',
    investmentId: 'inv-2',
    bankName: 'State Bank of India',
    amount: 10000,
    date: '2026-03-01',
    description: 'RD Installment #3'
  },
  {
    id: 'tx-5',
    type: 'Deposit',
    investmentId: 'inv-2',
    bankName: 'State Bank of India',
    amount: 10000,
    date: '2026-04-01',
    description: 'RD Installment #4'
  },
  {
    id: 'tx-6',
    type: 'Deposit',
    investmentId: 'inv-2',
    bankName: 'State Bank of India',
    amount: 10000,
    date: '2026-05-01',
    description: 'RD Installment #5'
  },
  {
    id: 'tx-7',
    type: 'Deposit',
    investmentId: 'inv-3',
    bankName: 'Utkarsh Small Finance Bank',
    amount: 100000,
    date: '2025-08-10',
    description: 'Senior Citizen FD Booking'
  }
];
