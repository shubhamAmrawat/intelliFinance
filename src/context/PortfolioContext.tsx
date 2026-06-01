import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ActiveInvestment, Transaction, PortfolioSummary } from '../types';
import { initialInvestments, initialTransactions } from '../data/mockData';

interface PortfolioContextType {
  investments: ActiveInvestment[];
  transactions: Transaction[];
  addInvestment: (investment: Omit<ActiveInvestment, 'id' | 'startDate' | 'status' | 'accruedInterest'>) => void;
  withdrawInvestment: (id: string) => void;
  getPortfolioSummary: () => PortfolioSummary;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [investments, setInvestments] = useState<ActiveInvestment[]>(() => {
    const saved = localStorage.getItem('portfolio_investments');
    return saved ? JSON.parse(saved) : initialInvestments;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('portfolio_transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  useEffect(() => {
    localStorage.setItem('portfolio_investments', JSON.stringify(investments));
  }, [investments]);

  useEffect(() => {
    localStorage.setItem('portfolio_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addInvestment = (newInv: Omit<ActiveInvestment, 'id' | 'startDate' | 'status' | 'accruedInterest'>) => {
    const id = `inv-${Date.now()}`;
    const today = new Date().toISOString().split('T')[0];
    
    const investment: ActiveInvestment = {
      ...newInv,
      id,
      startDate: today,
      status: 'Active',
      accruedInterest: 0,
    };

    setInvestments((prev) => [investment, ...prev]);

    // Create deposit transaction
    const tx: Transaction = {
      id: `tx-${Date.now()}`,
      type: 'Deposit',
      investmentId: id,
      bankName: investment.bankName,
      amount: investment.type === 'FD' ? investment.principal : (investment.monthlyInstallment || 0),
      date: today,
      description: `${investment.type} Booking - ${investment.payoutOption} Payout`,
    };

    setTransactions((prev) => [tx, ...prev]);
  };

  const withdrawInvestment = (id: string) => {
    const today = new Date().toISOString().split('T')[0];
    
    setInvestments((prev) =>
      prev.map((inv) => {
        if (inv.id === id) {
          return {
            ...inv,
            status: 'Withdrawn',
          };
        }
        return inv;
      })
    );

    const targetInv = investments.find((inv) => inv.id === id);
    if (targetInv) {
      // Simulate premature withdrawal payout (apply a minor penalty of 1% on interest earned)
      const penaltyAccruedInterest = Math.round(targetInv.accruedInterest * 0.85); // 15% interest penalty for premature breaking
      const payoutAmount = targetInv.principal + penaltyAccruedInterest;

      const tx: Transaction = {
        id: `tx-${Date.now()}`,
        type: 'Withdrawal',
        investmentId: id,
        bankName: targetInv.bankName,
        amount: payoutAmount,
        date: today,
        description: `Premature Withdrawal - Accrued Interest (with penalty): ₹${penaltyAccruedInterest.toLocaleString('en-IN')}`,
      };

      setTransactions((prev) => [tx, ...prev]);
    }
  };

  const getPortfolioSummary = (): PortfolioSummary => {
    const active = investments.filter((inv) => inv.status === 'Active');
    
    const totalInvested = active.reduce((sum, inv) => {
      // For RD, principal represents total deposited so far
      return sum + inv.principal;
    }, 0);

    const totalAccruedInterest = active.reduce((sum, inv) => sum + inv.accruedInterest, 0);
    const totalCurrentValue = totalInvested + totalAccruedInterest;
    
    const totalMaturityValue = active.reduce((sum, inv) => {
      // For payout options that are paid out regularly (Monthly/Quarterly),
      // maturity value back is just the principal (interest is already pocketed).
      // For Cumulative, it is the full maturity amount.
      if (inv.type === 'RD') return sum + inv.maturityAmount;
      return sum + (inv.payoutOption === 'Cumulative' ? inv.maturityAmount : inv.principal);
    }, 0);

    const fdCount = active.filter((inv) => inv.type === 'FD').length;
    const rdCount = active.filter((inv) => inv.type === 'RD').length;

    return {
      totalInvested,
      totalCurrentValue,
      totalAccruedInterest,
      totalMaturityValue,
      fdCount,
      rdCount,
    };
  };

  return (
    <PortfolioContext.Provider
      value={{
        investments,
        transactions,
        addInvestment,
        withdrawInvestment,
        getPortfolioSummary,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
