import React, { useState } from 'react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Drawer } from '../components/ui/Drawer';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  History,
  FileSpreadsheet
} from 'lucide-react';
import { Link } from 'react-router-dom';


export const Dashboard: React.FC = () => {
  const { investments, transactions, withdrawInvestment, getPortfolioSummary } = usePortfolio();
  const { user } = useAuth();
  const { theme } = useTheme();
  
  // Tab selector for active vs closed deposits
  const [filterTab, setFilterTab] = useState<'Active' | 'Withdrawn'>('Active');
  
  // Premature break state
  const [withdrawTargetId, setWithdrawTargetId] = useState<string | null>(null);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState<boolean>(false);

  const summary = getPortfolioSummary();

  const filteredInvestments = investments.filter(
    (inv) => inv.status === (filterTab === 'Active' ? 'Active' : 'Withdrawn')
  );

  // 1. RECHARTS: Bank Allocation Data
  const activeInvestments = investments.filter((inv) => inv.status === 'Active');
  const bankAllocationMap: { [key: string]: { name: string; value: number; color: string } } = {};
  
  activeInvestments.forEach((inv) => {
    if (bankAllocationMap[inv.bankId]) {
      bankAllocationMap[inv.bankId].value += inv.principal;
    } else {
      bankAllocationMap[inv.bankId] = {
        name: inv.bankName,
        value: inv.principal,
        color: inv.bankColor
      };
    }
  });

  const allocationChartData = Object.values(bankAllocationMap);

  // 2. RECHARTS: Maturity Year Breakdown Data
  const maturityYearMap: { [year: string]: number } = {};
  activeInvestments.forEach((inv) => {
    const year = inv.maturityDate.split('-')[0];
    const amount = inv.type === 'FD' && inv.payoutOption !== 'Cumulative' ? inv.principal : inv.maturityAmount;
    maturityYearMap[year] = (maturityYearMap[year] || 0) + amount;
  });

  const maturityChartData = Object.keys(maturityYearMap)
    .sort()
    .map((year) => ({
      Year: year,
      Amount: maturityYearMap[year]
    }));

  const formatCurrency = (val: number) => `₹${val.toLocaleString('en-IN')}`;

  // Handle premature withdrawal trigger
  const handleTriggerWithdraw = (id: string) => {
    setWithdrawTargetId(id);
    setIsWithdrawModalOpen(true);
  };

  const handleConfirmPrematureWithdraw = () => {
    if (withdrawTargetId) {
      withdrawInvestment(withdrawTargetId);
      setIsWithdrawModalOpen(false);
      setWithdrawTargetId(null);
    }
  };

  const targetInvestmentDetails = investments.find(inv => inv.id === withdrawTargetId);
  const penaltyAccruedInterest = targetInvestmentDetails
    ? Math.round(targetInvestmentDetails.accruedInterest * 0.85) // 15% penalty
    : 0;

  // Generate dynamic insights
  const getInsights = () => {
    if (activeInvestments.length === 0) {
      return [
        {
          type: 'warning',
          text: 'Your deposit portfolio is empty. Book a high-yield Fixed Deposit today to grow your idle cash securely.'
        }
      ];
    }

    const insights = [];
    
    // Check SFB allocation
    const sfbPrincipal = activeInvestments
      .filter(inv => inv.bankId === 'utkarsh' || inv.bankId === 'equitas')
      .reduce((sum, inv) => sum + inv.principal, 0);
    
    const sfbPercentage = (sfbPrincipal / summary.totalInvested) * 100;
    
    if (sfbPercentage < 15) {
      insights.push({
        type: 'info',
        text: 'Your portfolio has low allocation in Small Finance Banks. You can safely allocate up to ₹5 Lakhs per bank to earn 1.5% - 2.0% higher yield under DICGC protection.'
      });
    }

    // Check laddering opportunities
    const shortTenuresCount = activeInvestments.filter(inv => inv.tenureMonths <= 12).length;
    if (shortTenuresCount === activeInvestments.length && activeInvestments.length >= 2) {
      insights.push({
        type: 'growth',
        text: 'All your deposits mature within 12 months. Consider "FD Laddering" (booking a 2-year or 3-year bracket) to lock in high yields for longer cycles.'
      });
    }

    // Default general advice
    insights.push({
      type: 'success',
      text: 'Your current assets are spread across regulated banks. DICGC deposit insurance fully covers your principal sum.'
    });

    return insights;
  };

  return (
    <PageWrapper title="Your Investment Dashboard">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left border-b border-neutral-100 dark:border-neutral-900 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
              Investment Cockpit
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              Monitor active fixed deposits, project maturity payouts, and manage withdrawal liquidations.
            </p>
          </div>
          
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <Link to="/compare-fd" className="flex-1 sm:flex-initial">
              <Button variant="outline" size="sm" className="w-full">
                Compare FDs
              </Button>
            </Link>
            <Link to="/compare-rd" className="flex-1 sm:flex-initial">
              <Button size="sm" className="w-full">
                Book RD
              </Button>
            </Link>
          </div>
        </div>

        {/* GUEST MODE CALLOUT */}
        {!user && (
          <Card className="border border-dashed border-neutral-200 dark:border-neutral-800 p-6 bg-neutral-50/20 text-center flex flex-col items-center justify-center space-y-3">
            <div className="space-y-1 max-w-lg">
              <h3 className="font-extrabold text-neutral-900 dark:text-white text-sm sm:text-base">Sign In to Track Savings Account Cash</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed">
                You are currently in guest mode. Sign in to link your savings account balance, simulate direct payment debits, and visualize combined net worth.
              </p>
            </div>
            <Link to="/login">
              <Button size="sm">Sign In Now</Button>
            </Link>
          </Card>
        )}

        {/* SUMMARY STATS GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-left">
          <Card className="p-5 border border-neutral-100 dark:border-neutral-900">
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">Invested Principal</span>
            <p className="text-xl sm:text-2xl font-extrabold text-neutral-900 dark:text-white mt-1.5">{formatCurrency(summary.totalInvested)}</p>
            <p className="text-[10px] text-neutral-450 dark:text-neutral-500 mt-1 font-semibold">{summary.fdCount} FDs &bull; {summary.rdCount} RDs active</p>
          </Card>

          <Card className="p-5 border border-neutral-100 dark:border-neutral-900">
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">Accrued Interest</span>
            <p className="text-xl sm:text-2xl font-extrabold text-emerald-600 dark:text-emerald-450 mt-1.5">+{formatCurrency(summary.totalAccruedInterest)}</p>
            <p className="text-[10px] text-neutral-450 dark:text-neutral-500 mt-1 font-semibold">Accruing continuously</p>
          </Card>

          <Card className="p-5 border border-neutral-100 dark:border-neutral-900">
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">
              {user ? 'Savings Cash Balance' : 'Current Portfolio Value'}
            </span>
            <p className="text-xl sm:text-2xl font-extrabold text-neutral-900 dark:text-white mt-1.5 font-bold">
              {formatCurrency(user ? user.savingsBalance : summary.totalCurrentValue)}
            </p>
            <p className="text-[10px] text-neutral-450 dark:text-neutral-500 mt-1 font-semibold">
              {user ? 'Simulated idle bank account' : 'Principal + Accrued'}
            </p>
          </Card>

          <Card className="p-5 border border-neutral-100 dark:border-neutral-900 bg-neutral-950 text-white dark:bg-white dark:text-neutral-950">
            <span className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">
              {user ? 'Combined Net Worth' : 'Est. Maturity Yield'}
            </span>
            <p className="text-xl sm:text-2xl font-extrabold mt-1.5 font-extrabold">
              {formatCurrency(user ? (user.savingsBalance + summary.totalCurrentValue) : summary.totalMaturityValue)}
            </p>
            <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-1 font-semibold">
              {user ? 'Portfolio value + bank cash' : 'Reinvested returns estimate'}
            </p>
          </Card>
        </div>

        {/* CHARTS CONTAINER GRID */}
        {activeInvestments.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
            
            {/* Allocation pie chart */}
            <Card className="border border-neutral-100 dark:border-neutral-900 p-6 space-y-4">
              <div>
                <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Provider Allocation</h4>
                <p className="text-[10px] text-neutral-400">Distribution of principal sums across banks.</p>
              </div>

              <div className="h-56 w-full flex items-center justify-center relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={allocationChartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {allocationChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip formatter={(value) => formatCurrency(Number(value))} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Custom Legend */}
              <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center text-xs">
                {allocationChartData.map((item) => (
                  <div key={item.name} className="flex items-center space-x-1.5">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-neutral-550 dark:text-neutral-400 font-semibold">{item.name}</span>
                    <span className="text-neutral-450">({Math.round((item.value / summary.totalInvested) * 100)}%)</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Maturity Year Timeline */}
            <Card className="border border-neutral-100 dark:border-neutral-900 p-6 space-y-4">
              <div>
                <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Cash Inflow Timeline</h4>
                <p className="text-[10px] text-neutral-450">Projected returns value based on maturity dates.</p>
              </div>

              <div className="h-56 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={maturityChartData} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#27272a' : '#f1f1f1'} vertical={false} />
                    <XAxis dataKey="Year" stroke={theme === 'dark' ? '#a3a3a3' : '#888888'} fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis 
                      stroke={theme === 'dark' ? '#a3a3a3' : '#888888'} 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(val) => `₹${val / 1000}k`}
                    />
                    <RechartsTooltip formatter={(value) => formatCurrency(Number(value))} />
                    <Bar dataKey="Amount" fill={theme === 'dark' ? '#e4e4e7' : '#171717'} radius={[4, 4, 0, 0]} maxBarSize={45}>
                      {maturityChartData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={theme === 'dark' ? '#e4e4e7' : '#171717'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

          </div>
        ) : (
          <Card className="p-8 text-center border border-dashed border-neutral-200 dark:border-neutral-800 bg-neutral-50/20">
            <p className="text-sm text-neutral-400 dark:text-neutral-500">No chart data available yet. Book your first deposit.</p>
          </Card>
        )}

        {/* ACTIVE DEPOSITS TABLE */}
        <section className="space-y-4">
          <div className="flex justify-between items-end border-b border-neutral-50 dark:border-neutral-900/50 pb-3 text-left">
            <div>
              <h3 className="text-lg font-bold text-neutral-900 dark:text-white">Your Deposits</h3>
              <p className="text-[10px] text-neutral-400 mt-0.5">Manage your active savings contracts.</p>
            </div>
            
            {/* Filter Toggle */}
            <div className="flex bg-neutral-100 dark:bg-neutral-900 p-0.5 rounded-lg text-xs border border-neutral-200/50 dark:border-neutral-800">
              <button
                onClick={() => setFilterTab('Active')}
                className={`px-3 py-1 rounded-md font-bold transition-all cursor-pointer ${
                  filterTab === 'Active'
                    ? 'bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-800 dark:text-neutral-450'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setFilterTab('Withdrawn')}
                className={`px-3 py-1 rounded-md font-bold transition-all cursor-pointer ${
                  filterTab === 'Withdrawn'
                    ? 'bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-800 dark:text-neutral-450'
                }`}
              >
                Closed / Broken
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {filteredInvestments.length > 0 ? (
              filteredInvestments.map((inv) => (
                <Card key={inv.id} className="overflow-hidden text-left hover:border-neutral-200 dark:hover:border-neutral-800 transition-colors">
                  <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    
                    {/* Bank & Name */}
                    <div className="sm:col-span-4 flex items-center space-x-3.5">
                      <div 
                        className="h-9 w-9 rounded-lg flex items-center justify-center text-white font-extrabold text-xs shrink-0"
                        style={{ backgroundColor: inv.bankColor }}
                      >
                        {inv.bankLogo}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-bold text-neutral-900 dark:text-white text-sm">{inv.bankName}</h4>
                          <Badge variant="secondary" className="px-1.5 py-0 text-[9px] uppercase font-bold">{inv.type}</Badge>
                        </div>
                        <p className="text-[10px] text-neutral-450 dark:text-neutral-500 mt-1 font-semibold">
                          Booked: {new Date(inv.startDate).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>

                    {/* Principal / Monthly */}
                    <div className="sm:col-span-2 flex sm:block justify-between items-center">
                      <span className="text-[10px] text-neutral-400 font-bold uppercase sm:hidden">Invested:</span>
                      <div>
                        <p className="text-sm font-bold text-neutral-850 dark:text-neutral-200 leading-tight">
                          {formatCurrency(inv.principal)}
                        </p>
                        <p className="text-[9px] text-neutral-400 dark:text-neutral-500 mt-0.5">
                          {inv.type === 'RD' ? `${formatCurrency(inv.monthlyInstallment || 0)}/mo` : 'One-time principal'}
                        </p>
                      </div>
                    </div>

                    {/* Interest Rate & payout */}
                    <div className="sm:col-span-2 flex sm:block justify-between items-center">
                      <span className="text-[10px] text-neutral-400 font-bold uppercase sm:hidden">Rate & Mode:</span>
                      <div>
                        <p className="text-sm font-bold text-neutral-850 dark:text-neutral-200 leading-tight">
                          {inv.interestRate.toFixed(2)}% <span className="text-[10px] text-neutral-450 font-normal">p.a.</span>
                        </p>
                        <p className="text-[9px] text-neutral-455 dark:text-neutral-500 mt-0.5 font-semibold">
                          {inv.payoutOption}
                        </p>
                      </div>
                    </div>

                    {/* Maturity Value & Date */}
                    <div className="sm:col-span-2 flex sm:block justify-between items-center">
                      <span className="text-[10px] text-neutral-400 font-bold uppercase sm:hidden">Est. Return:</span>
                      <div>
                        <p className="text-sm font-extrabold text-neutral-900 dark:text-white leading-tight">
                          {formatCurrency(inv.maturityAmount)}
                        </p>
                        <p className="text-[9px] text-neutral-455 dark:text-neutral-500 mt-0.5 font-bold">
                          Matures {new Date(inv.maturityDate).toLocaleDateString('en-IN', {
                            month: 'short',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>

                    {/* Status & Action */}
                    <div className="sm:col-span-2 border-t sm:border-t-0 pt-3 sm:pt-0 border-neutral-50 dark:border-neutral-900/50 flex sm:justify-end items-center space-x-3">
                      {inv.status === 'Active' ? (
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="w-full sm:w-auto text-xs px-2.5 py-1 text-rose-600 border-rose-100 hover:bg-rose-50/50 dark:text-rose-400 dark:border-rose-950/40 dark:hover:bg-rose-950/20"
                          onClick={() => handleTriggerWithdraw(inv.id)}
                        >
                          Break Deposit
                        </Button>
                      ) : (
                        <Badge variant="secondary" className="px-2 py-0.5 font-bold uppercase">Withdrawn</Badge>
                      )}
                    </div>

                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-12 border border-neutral-100 dark:border-neutral-900 rounded-xl text-neutral-405 dark:text-neutral-505 bg-neutral-50/10">
                No {filterTab.toLowerCase()} deposits in your portfolio.
              </div>
            )}
          </div>
        </section>

        {/* TRANSACTION STATEMENTS & RECOMMENDATIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
          
          {/* Smart insights */}
          <div className="lg:col-span-1 space-y-4">
            <h4 className="text-sm font-bold text-neutral-900 dark:text-white flex items-center">
              <TrendingUp className="h-4 w-4 mr-1.5 text-neutral-500" /> Smart Portfolio Insights
            </h4>
            
            <div className="space-y-3">
              {getInsights().map((insight, idx) => (
                <div 
                  key={idx} 
                  className={`p-4 rounded-xl border text-xs leading-relaxed font-medium ${
                    insight.type === 'warning' && 'bg-rose-50/30 border-rose-100 dark:bg-rose-950/10 dark:border-rose-900/30 text-rose-800 dark:text-rose-400'
                  } ${
                    insight.type === 'info' && 'bg-sky-50/30 border-sky-100 dark:bg-sky-950/10 dark:border-sky-900/30 text-sky-800 dark:text-sky-400'
                  } ${
                    insight.type === 'growth' && 'bg-amber-50/30 border-amber-100 dark:bg-amber-950/10 dark:border-amber-900/30 text-amber-805 dark:text-amber-400'
                  } ${
                    insight.type === 'success' && 'bg-emerald-50/30 border-emerald-100 dark:bg-emerald-950/10 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-400'
                  }`}
                >
                  {insight.text}
                </div>
              ))}
            </div>
          </div>

          {/* Statement lists */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-end">
              <h4 className="text-sm font-bold text-neutral-900 dark:text-white flex items-center">
                <History className="h-4 w-4 mr-1.5 text-neutral-500" /> Recent Statements
              </h4>
              <span className="text-[10px] text-neutral-450 dark:text-neutral-500 font-bold uppercase tracking-wider flex items-center">
                <FileSpreadsheet className="h-3.5 w-3.5 mr-1" /> Export CSV
              </span>
            </div>

            <Card className="border border-neutral-100 dark:border-neutral-900 overflow-hidden">
              <div className="max-h-72 overflow-y-auto divide-y divide-neutral-50 dark:divide-neutral-900/40">
                {transactions.length > 0 ? (
                  transactions.map((tx) => (
                    <div key={tx.id} className="p-4 flex items-center justify-between text-xs hover:bg-neutral-50/20 transition-colors">
                      <div className="flex items-center space-x-3.5">
                        <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                          tx.type === 'Deposit'
                            ? 'bg-neutral-90 bg-neutral-100 dark:bg-neutral-900 text-neutral-850 dark:text-neutral-300'
                            : 'bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-450'
                        }`}>
                          {tx.type === 'Deposit' ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                        </div>
                        <div>
                          <p className="font-bold text-neutral-900 dark:text-white leading-tight">{tx.description}</p>
                          <p className="text-[10px] text-neutral-450 mt-1 font-semibold">
                            {tx.bankName} &bull; {new Date(tx.date).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                      <span className={`font-extrabold ${
                        tx.type === 'Deposit' ? 'text-neutral-900 dark:text-white' : 'text-rose-600 dark:text-rose-450'
                      }`}>
                        {tx.type === 'Deposit' ? '-' : '+'}{formatCurrency(tx.amount)}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center text-neutral-400 dark:text-neutral-500">No transactions recorded yet.</div>
                )}
              </div>
            </Card>
          </div>

        </div>

        {/* ============================================================ */}
        {/* PREMATURE BREAK CONFIRMATION MODAL */}
        {/* ============================================================ */}
        <Drawer
          isOpen={isWithdrawModalOpen}
          onClose={() => setIsWithdrawModalOpen(false)}
          title="Confirm premature withdrawal?"
          description={`Target Account: ${targetInvestmentDetails?.bankName} ${targetInvestmentDetails?.type}`}
        >
          <div className="space-y-6 pt-4 text-left">
            <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 p-4 rounded-xl flex items-start space-x-2.5">
              <AlertTriangle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-rose-800 dark:text-rose-450">Premature Breaking Penalty (15% Interest Penalty)</h5>
                <p className="text-[11px] text-neutral-500 dark:text-rose-500/80 mt-1 leading-relaxed">
                  Liquidating this deposit before maturity triggers the bank's premature penalty. You will receive 85% of the accrued interest earned up to today.
                </p>
              </div>
            </div>

            <div className="bg-neutral-50 dark:bg-neutral-900/50 p-4 rounded-xl border border-neutral-100 dark:border-neutral-850 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-neutral-500 dark:text-neutral-450">Original Principal:</span>
                <span className="font-bold text-neutral-900 dark:text-white">{targetInvestmentDetails ? formatCurrency(targetInvestmentDetails.principal) : ''}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 dark:text-neutral-450">Interest Accrued (up to today):</span>
                <span className="font-bold text-neutral-900 dark:text-white">{targetInvestmentDetails ? formatCurrency(targetInvestmentDetails.accruedInterest) : ''}</span>
              </div>
              <div className="flex justify-between text-rose-600 dark:text-rose-450">
                <span className="font-semibold">Premature Break Penalty:</span>
                <span className="font-bold">-{formatCurrency(Math.round((targetInvestmentDetails?.accruedInterest || 0) * 0.15))}</span>
              </div>
              <div className="flex justify-between border-t border-neutral-200/50 dark:border-neutral-800 pt-2.5 mt-1">
                <span className="text-neutral-950 dark:text-neutral-50 font-bold text-sm">Estimated Payout:</span>
                <span className="text-base font-extrabold text-neutral-950 dark:text-white">
                  {formatCurrency((targetInvestmentDetails?.principal || 0) + penaltyAccruedInterest)}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1 cursor-pointer" 
                onClick={() => setIsWithdrawModalOpen(false)}
              >
                Keep Active
              </Button>
              <Button 
                variant="success"
                className="flex-1 bg-rose-600 hover:bg-rose-700 text-white dark:bg-rose-500 dark:hover:bg-rose-600 cursor-pointer"
                onClick={handleConfirmPrematureWithdraw}
              >
                Confirm Liquidation
              </Button>
            </div>
          </div>
        </Drawer>

      </div>
    </PageWrapper>
  );
};
