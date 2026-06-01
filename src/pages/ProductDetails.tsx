import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Card, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Drawer } from '../components/ui/Drawer';
import { mockBanks, calculateFDDetails, calculateRDDetails } from '../data/mockData';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';
import { 
  ShieldCheck, 
  ChevronLeft, 
  Info, 
  AlertCircle, 
  ArrowRight,
  CheckCircle2,
  Lock
} from 'lucide-react';


export const ProductDetails: React.FC = () => {
  const { bankId } = useParams<{ bankId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addInvestment } = usePortfolio();
  const { user, updateSavingsBalance } = useAuth();

  // Parse queries
  const initialType = (searchParams.get('type') as 'FD' | 'RD') || 'FD';
  const initialAmount = Number(searchParams.get('amount')) || 100000;
  const initialTenure = Number(searchParams.get('tenure')) || 12;
  const initialSenior = searchParams.get('senior') === 'true';

  const bank = mockBanks.find((b) => b.id === bankId) || mockBanks[0];

  // Booking states
  const [investmentType, setInvestmentType] = useState<'FD' | 'RD'>(initialType);
  const [amount, setAmount] = useState<number>(initialAmount);
  const [tenure, setTenure] = useState<number>(initialTenure);
  const [isSenior, setIsSenior] = useState<boolean>(initialSenior);
  const [payoutOption, setPayoutOption] = useState<'Cumulative' | 'Monthly' | 'Quarterly'>('Cumulative');
  
  // Drawer simulator states
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [bookingStep, setBookingStep] = useState<number>(1);
  const [panNumber, setPanNumber] = useState<string>('');
  const [isVerifyingPan, setIsVerifyingPan] = useState<boolean>(false);
  const [selectedFundingBank, setSelectedFundingBank] = useState<string>('sbi');
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);

  const handleStartBooking = () => {
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(location.pathname + location.search)}`);
      return;
    }
    setIsBookingOpen(true);
  };

  // Re-adjust parameters if bank changes
  useEffect(() => {
    // Make sure amount is within min bounds of bank
    const minAmount = investmentType === 'FD' ? bank.minDepositFD : bank.minDepositRD;
    if (amount < minAmount) {
      setAmount(minAmount);
    }
  }, [bank, investmentType]);

  // Redirect to premium native yield portal if bank is IntelliFinance
  useEffect(() => {
    if (bankId === 'intellifinance') {
      navigate('/invest-natively', { replace: true });
    }
  }, [bankId, navigate]);

  // Calculations
  const activeRateBracket = (investmentType === 'FD' ? bank.fdRates : bank.rdRates)
    .find((r) => r.tenureMonths === tenure) || (investmentType === 'FD' ? bank.fdRates[2] : bank.rdRates[0]);
  const activeRate = isSenior ? activeRateBracket.seniorRate : activeRateBracket.rate;

  const fdCalc = calculateFDDetails(amount, activeRate, tenure, payoutOption);
  const rdCalc = calculateRDDetails(amount, activeRate, tenure);

  const interestEarned = investmentType === 'FD' ? fdCalc.interestEarned : rdCalc.interestEarned;
  const maturityAmount = investmentType === 'FD' ? fdCalc.maturityAmount : rdCalc.maturityAmount;

  // Verify PAN simulator
  const handleVerifyPan = () => {
    if (panNumber.length !== 10) {
      alert('Please enter a valid 10-character PAN (e.g. ABCDE1234F)');
      return;
    }
    setIsVerifyingPan(true);
    setTimeout(() => {
      setIsVerifyingPan(false);
      setBookingStep(3); // Go to payment
    }, 1500);
  };

  // Process Booking Payment simulator
  const handleConfirmPayment = () => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      
      // Deduct funds from savings account cash balance
      updateSavingsBalance(-amount);

      // Save investment in portfolio state
      addInvestment({
        type: investmentType,
        bankId: bank.id,
        bankName: bank.name,
        bankLogo: bank.logo,
        bankColor: bank.color,
        principal: investmentType === 'FD' ? amount : rdCalc.totalPrincipal,
        monthlyInstallment: investmentType === 'RD' ? amount : undefined,
        interestRate: activeRate,
        tenureMonths: tenure,
        maturityDate: new Date(Date.now() + tenure * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        maturityAmount: maturityAmount,
        payoutOption: investmentType === 'FD' ? payoutOption : 'Cumulative',
        isSeniorCitizen: isSenior
      });

      // Confetti burst!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });

      setBookingStep(4); // Success screen
    }, 2000);
  };

  // Close booking modal resetting state
  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setBookingStep(1);
    setPanNumber('');
  };

  return (
    <PageWrapper title={`${bank.name} ${investmentType} Rates`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Back Link */}
        <div className="text-left">
          <Link 
            to={investmentType === 'FD' ? '/compare-fd' : '/compare-rd'} 
            className="inline-flex items-center text-xs font-semibold text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            <ChevronLeft className="w-4.5 h-4.5 mr-1" /> Back to comparisons
          </Link>
        </div>

        {/* BANK BANNER TITLE */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-neutral-100 dark:border-neutral-900 pb-6 text-left">
          <div className="flex items-center space-x-4">
            <div 
              className="h-14 w-14 rounded-2xl flex items-center justify-center text-white font-extrabold text-2xl shadow-md"
              style={{ backgroundColor: bank.color }}
            >
              {bank.logo}
            </div>
            <div>
              <div className="flex items-center space-x-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white leading-tight">
                  {bank.name}
                </h1>
                <Badge variant="secondary" className="px-2 py-0.5 text-xs font-bold uppercase">{bank.category} Bank</Badge>
              </div>
              
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-xs text-neutral-450 dark:text-neutral-500 font-semibold">
                <span className="flex items-center text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="w-4 h-4 mr-1 shrink-0" /> Safety Rating: {bank.rating} ({bank.ratingAgency})
                </span>
                <span className="hidden sm:inline text-neutral-300 dark:text-neutral-800">&bull;</span>
                <span className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded font-bold">
                  DICGC Insured up to ₹5L
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button
              onClick={() => {
                setInvestmentType(investmentType === 'FD' ? 'RD' : 'FD');
                setTenure(investmentType === 'FD' ? 12 : 12);
              }}
              className="flex-1 md:flex-initial h-10 px-4 rounded-lg border border-neutral-200 dark:border-neutral-800 text-xs font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-900 text-neutral-600 dark:text-neutral-300 transition-colors cursor-pointer"
            >
              Switch to {investmentType === 'FD' ? 'Recurring Deposit' : 'Fixed Deposit'}
            </button>
            <Button size="lg" className="flex-1 md:flex-initial cursor-pointer" onClick={handleStartBooking}>
              Book {investmentType} Now
            </Button>
          </div>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Specific Calculator & Booking Terms */}
          <div className="lg:col-span-8 space-y-8 text-left">
            
            {/* Custom Calculator Card */}
            <Card className="border border-neutral-100 dark:border-neutral-900 p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-neutral-50 dark:border-neutral-900/50">
                <CardTitle className="text-lg">Yield Estimator for {bank.shortName}</CardTitle>
                <p className="text-xs text-neutral-450 dark:text-neutral-500 mt-1">
                  Adjust principal/installment and check maturity valuations computed specifically at {bank.shortName}'s interest levels.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Principal / Installment */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                    {investmentType === 'FD' ? 'Deposit Amount (₹)' : 'Monthly Installment (₹)'}
                  </label>
                  <input
                    type="number"
                    min={investmentType === 'FD' ? bank.minDepositFD : bank.minDepositRD}
                    step={1000}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full h-11 px-3 rounded-lg border border-neutral-250 dark:border-neutral-800 text-base font-bold bg-transparent text-neutral-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-neutral-950 dark:focus:ring-neutral-200"
                  />
                  <p className="text-[10px] text-neutral-400">
                    Minimum requirement: ₹{(investmentType === 'FD' ? bank.minDepositFD : bank.minDepositRD).toLocaleString('en-IN')}
                  </p>
                </div>

                {/* Tenure Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Tenure Bracket</label>
                  <select
                    value={tenure}
                    onChange={(e) => setTenure(Number(e.target.value))}
                    className="w-full h-11 px-3 rounded-lg border border-neutral-250 dark:border-neutral-800 text-sm font-semibold bg-transparent text-neutral-900 dark:text-white focus:outline-none cursor-pointer"
                  >
                    {(investmentType === 'FD' ? bank.fdRates : bank.rdRates).map((bracket) => (
                      <option key={bracket.tenureMonths} value={bracket.tenureMonths}>
                        {bracket.tenureMonths < 12 ? `${bracket.tenureMonths} Months` : `${bracket.tenureMonths / 12} Year${bracket.tenureMonths > 12 ? 's' : ''}`}
                      </option>
                    ))}
                  </select>
                </div>

                {/* General/Senior Toggle */}
                <div className="flex items-center justify-between h-11 border border-neutral-200 dark:border-neutral-800 px-4 rounded-lg bg-neutral-50/50 dark:bg-neutral-900/10">
                  <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400">Senior Citizen Rates (+0.50%)</span>
                  <button
                    onClick={() => setIsSenior(!isSenior)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      isSenior ? 'bg-emerald-600' : 'bg-neutral-200 dark:bg-neutral-800'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        isSenior ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* FD Payout options */}
                {investmentType === 'FD' && (
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Payout Mode</label>
                    <select
                      value={payoutOption}
                      onChange={(e) => setPayoutOption(e.target.value as any)}
                      className="w-full h-11 px-3 rounded-lg border border-neutral-255 dark:border-neutral-800 text-sm font-semibold bg-transparent text-neutral-905 dark:text-white focus:outline-none cursor-pointer"
                    >
                      <option value="Cumulative">Cumulative (Quarterly Compounding)</option>
                      <option value="Monthly">Monthly Payout</option>
                      <option value="Quarterly">Quarterly Payout</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Dynamic calculations summary block */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-850 p-6 rounded-xl">
                <div>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">Interest Rate</p>
                  <p className="text-xl font-extrabold text-neutral-900 dark:text-white mt-1">
                    {activeRate.toFixed(2)}% <span className="text-xs text-neutral-450 font-normal">p.a.</span>
                  </p>
                  <p className="text-[10px] text-neutral-400 mt-1 font-semibold">
                    {isSenior ? 'Senior citizen bonus applied' : 'General individual'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">Interest Earned</p>
                  <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                    +₹{interestEarned.toLocaleString('en-IN')}
                  </p>
                  <p className="text-[10px] text-neutral-400 mt-1 font-medium">Total accrued</p>
                </div>
                <div>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">Maturity Amount</p>
                  <p className="text-xl font-extrabold text-neutral-900 dark:text-white mt-1">
                    ₹{maturityAmount.toLocaleString('en-IN')}
                  </p>
                  <p className="text-[10px] text-neutral-400 mt-1 font-semibold">
                    {investmentType === 'FD' && payoutOption !== 'Cumulative' 
                      ? '* Regular Payout'
                      : '* Compound Maturity'}
                  </p>
                </div>
              </div>

            </Card>

            {/* General Interest Rate Grid */}
            <Card className="border border-neutral-100 dark:border-neutral-900 p-6">
              <CardTitle className="text-base mb-4">Complete Interest Rates Table ({investmentType === 'FD' ? 'FD' : 'RD'})</CardTitle>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-neutral-100 dark:border-neutral-900 text-xs font-bold text-neutral-400 uppercase tracking-wider">
                      <th className="py-2.5 text-left">Tenure</th>
                      <th className="py-2.5 text-left">General Rate</th>
                      <th className="py-2.5 text-left">Senior Citizen</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-50 dark:divide-neutral-900/50">
                    {(investmentType === 'FD' ? bank.fdRates : bank.rdRates).map((bracket) => (
                      <tr 
                        key={bracket.tenureMonths} 
                        className={`text-neutral-700 dark:text-neutral-305 ${
                          tenure === bracket.tenureMonths ? 'bg-neutral-50/40 dark:bg-neutral-900/30 font-semibold' : ''
                        }`}
                      >
                        <td className="py-3">
                          {bracket.tenureMonths < 12 
                            ? `${bracket.tenureMonths} Months` 
                            : `${bracket.tenureMonths / 12} Year${bracket.tenureMonths > 12 ? 's' : ''}`}
                        </td>
                        <td className="py-3 text-neutral-900 dark:text-white">{bracket.rate.toFixed(2)}% p.a.</td>
                        <td className="py-3 text-emerald-600 dark:text-emerald-400">{bracket.seniorRate.toFixed(2)}% p.a.</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Premature & Tax terms explanation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border border-neutral-100 dark:border-neutral-900 p-5 space-y-2">
                <h4 className="text-sm font-bold text-neutral-900 dark:text-white flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1.5 text-neutral-500" /> Premature Withdrawal Terms
                </h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed">
                  {bank.prematurePenalty}. Breaking a deposit early recalculates interest to the duration actually held, usually applying a minor penalty. We simulate premature breaking in your dashboard dashboard.
                </p>
              </Card>
              
              <Card className="border border-neutral-100 dark:border-neutral-900 p-5 space-y-2">
                <h4 className="text-sm font-bold text-neutral-900 dark:text-white flex items-center">
                  <Info className="w-4 h-4 mr-1.5 text-neutral-500" /> Compounding Frequency
                </h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed">
                  Compounding occurs on a {bank.compoundingFrequency} basis. Accrued interest is added to your principal base, magnifying your returns continuously over multi-year tenures.
                </p>
              </Card>
            </div>

          </div>

          {/* Right Side: Quick Safety and Credentials Summary */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <Card className="border border-neutral-100 dark:border-neutral-900 p-6 space-y-6">
              <CardTitle className="text-sm uppercase tracking-wider text-neutral-400 font-semibold">Credibility Profile</CardTitle>
              
              <div className="space-y-4">
                {/* safety badge */}
                <div className="flex items-center space-x-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 p-3 rounded-xl">
                  <div className="h-8 w-8 rounded-lg bg-emerald-550 flex items-center justify-center text-white shrink-0">
                    <ShieldCheck className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-emerald-800 dark:text-emerald-450">Sovereign Insured</h4>
                    <p className="text-[10px] text-neutral-500 dark:text-emerald-500 mt-0.5">DICGC protection active.</p>
                  </div>
                </div>

                {/* Rating score */}
                <div className="p-4 rounded-xl border border-neutral-100 dark:border-neutral-850 space-y-2 bg-neutral-50/50 dark:bg-neutral-900/10">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-500 dark:text-neutral-400 font-semibold">Safety Score</span>
                    <span className="font-extrabold text-neutral-900 dark:text-white">{bank.safetyScore}/10</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-200 dark:bg-neutral-850 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-550" 
                      style={{ width: `${bank.safetyScore * 10}%` }}
                    />
                  </div>
                  <p className="text-[9px] text-neutral-450 dark:text-neutral-500 leading-tight">
                    Computed based on non-performing assets (NPA) ratio, liquidity coverage, and credit adequacy metrics.
                  </p>
                </div>

                {/* CRISIL/ICRA agencies info */}
                <div className="space-y-2.5">
                  <div className="flex justify-between text-xs border-b border-neutral-50 dark:border-neutral-900/50 pb-2">
                    <span className="text-neutral-450 dark:text-neutral-500 font-medium">Credit Rating</span>
                    <span className="font-bold text-neutral-800 dark:text-white">{bank.rating}</span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-neutral-50 dark:border-neutral-900/50 pb-2">
                    <span className="text-neutral-450 dark:text-neutral-500 font-medium">Agency</span>
                    <span className="font-bold text-neutral-805 dark:text-white">{bank.ratingAgency}</span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-neutral-50 dark:border-neutral-900/50 pb-2">
                    <span className="text-neutral-450 dark:text-neutral-500 font-medium">Bank Category</span>
                    <span className="font-bold text-neutral-805 dark:text-white">{bank.category}</span>
                  </div>
                </div>

              </div>
            </Card>

            <Card className="border border-neutral-100 dark:border-neutral-900 p-6 space-y-4">
              <h4 className="text-xs uppercase font-bold text-neutral-400 tracking-wider">Investor Checklist</h4>
              <ul className="space-y-2.5 text-xs text-neutral-500 dark:text-neutral-450">
                <li className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                  <span>Valid PAN and Aadhaar Card.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                  <span>Active Netbanking/UPI account.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                  <span>Mobile linked to Aadhaar for OTP verification.</span>
                </li>
              </ul>
            </Card>
          </div>

        </div>

        {/* ============================================================ */}
        {/* MULTI-STEP BOOKING DRAWER SIMULATOR */}
        {/* ============================================================ */}
        <Drawer
          isOpen={isBookingOpen}
          onClose={handleCloseBooking}
          title={`Booking ${investmentType} with ${bank.shortName}`}
          description={`Tenure: ${tenure} Months | Rate: ${activeRate.toFixed(2)}%`}
        >
          {/* Progress bar */}
          {bookingStep < 4 && (
            <div className="mb-6 pt-2">
              <div className="flex justify-between text-[10px] text-neutral-400 dark:text-neutral-500 font-bold uppercase tracking-wider mb-1.5">
                <span>Step {bookingStep} of 3</span>
                <span>
                  {bookingStep === 1 && 'Confirm Yield'}
                  {bookingStep === 2 && 'Verify Identity'}
                  {bookingStep === 3 && 'Fund Deposit'}
                </span>
              </div>
              <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-neutral-950 dark:bg-neutral-100 transition-all duration-300"
                  style={{ width: `${(bookingStep / 3) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* STEP 1: SUMMARY CONFIRMATION */}
          {bookingStep === 1 && (
            <div className="space-y-6 text-left">
              <div className="bg-neutral-50 dark:bg-neutral-900/50 p-4 rounded-xl border border-neutral-100 dark:border-neutral-850 space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500 dark:text-neutral-400">Deposit Type</span>
                  <span className="font-bold text-neutral-900 dark:text-white">{investmentType === 'FD' ? 'Fixed Deposit (FD)' : 'Recurring Deposit (RD)'}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500 dark:text-neutral-400">
                    {investmentType === 'FD' ? 'Principal Sum' : 'Monthly Recurring'}
                  </span>
                  <span className="font-bold text-neutral-900 dark:text-white">₹{amount.toLocaleString('en-IN')}</span>
                </div>
                {investmentType === 'RD' && (
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-500 dark:text-neutral-400">Total Invested (24 Mo)</span>
                    <span className="font-bold text-neutral-900 dark:text-white">₹{rdCalc.totalPrincipal.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-500 dark:text-neutral-400">Rate of Interest</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-450">{activeRate.toFixed(2)}% p.a.</span>
                </div>
                {investmentType === 'FD' && (
                  <div className="flex justify-between text-xs">
                    <span className="text-neutral-500 dark:text-neutral-400">Payout option</span>
                    <span className="font-bold text-neutral-900 dark:text-white">{payoutOption}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs border-t border-neutral-200/50 dark:border-neutral-800 pt-3">
                  <span className="text-neutral-500 dark:text-neutral-400 font-semibold">Interest Earned</span>
                  <span className="font-extrabold text-emerald-600 dark:text-emerald-450">+₹{interestEarned.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-950 dark:text-neutral-50 font-bold">Maturity Value</span>
                  <span className="font-extrabold text-neutral-950 dark:text-white">₹{maturityAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="flex items-start space-x-2 text-[10px] text-neutral-450 dark:text-neutral-500 bg-neutral-50/30 p-2.5 rounded-lg border border-neutral-100 dark:border-neutral-900/50">
                <Info className="h-4 w-4 shrink-0 text-neutral-400" />
                <span>
                  By proceeding, you verify that you agree to {bank.name}'s terms. The interest rate remains locked and fixed for the entire duration of the tenure.
                </span>
              </div>

              <Button fullWidth onClick={() => setBookingStep(2)} className="group cursor-pointer">
                Confirm Details <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          )}

          {/* STEP 2: IDENTITY VERIFICATION */}
          {bookingStep === 2 && (
            <div className="space-y-6 text-left">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">PAN CARD NUMBER</label>
                  <input
                    type="text"
                    maxLength={10}
                    placeholder="ABCDE1234F"
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                    disabled={isVerifyingPan}
                    className="w-full h-11 px-3 rounded-lg border border-neutral-250 dark:border-neutral-805 text-base font-bold bg-transparent text-neutral-900 dark:text-white tracking-widest focus:outline-none uppercase focus:ring-1 focus:ring-neutral-950"
                  />
                  <p className="text-[10px] text-neutral-450">
                    Entering a 10-character PAN matches KYC validation guidelines.
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">AADHAAR CARD OTP</label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="123456"
                    disabled={isVerifyingPan}
                    className="w-full h-11 px-3 rounded-lg border border-neutral-250 dark:border-neutral-805 text-base font-semibold bg-transparent text-neutral-900 dark:text-white tracking-[0.4em] text-center focus:outline-none focus:ring-1 focus:ring-neutral-950"
                  />
                  <p className="text-[10px] text-neutral-450 text-center">
                    Enter any 6-digit dummy code to simulate secure Aadhaar OTP check.
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-[10px] text-neutral-400 justify-center">
                <Lock className="h-3.5 w-3.5" />
                <span>Encrypted secure channel with NSDL & UIDAI</span>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 cursor-pointer" onClick={() => setBookingStep(1)} disabled={isVerifyingPan}>
                  Back
                </Button>
                <Button className="flex-1 cursor-pointer" onClick={handleVerifyPan} disabled={isVerifyingPan || panNumber.length !== 10}>
                  {isVerifyingPan ? 'Verifying...' : 'Verify & Continue'}
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: MOCK PAYMENT NETBANKING/UPI */}
          {bookingStep === 3 && (
            <div className="space-y-6 text-left">
              <div className="space-y-4">
                <label className="text-xs font-bold text-neutral-450 uppercase tracking-wider block">Link funding source bank account</label>
                
                <div className="space-y-2.5">
                  {[
                    { id: 'sbi', name: 'State Bank of India', label: 'XXXX 4859' },
                    { id: 'hdfc', name: 'HDFC Bank', label: 'XXXX 9284' },
                    { id: 'icici', name: 'ICICI Bank', label: 'XXXX 1025' }
                  ].map((bankAcc) => (
                    <button
                      key={bankAcc.id}
                      onClick={() => setSelectedFundingBank(bankAcc.id)}
                      disabled={isProcessingPayment}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border text-left cursor-pointer transition-all ${
                        selectedFundingBank === bankAcc.id
                          ? 'border-neutral-950 bg-neutral-50/50 dark:border-white dark:bg-neutral-900/30 font-semibold'
                          : 'border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50/30'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="h-7 w-7 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center font-bold text-xs uppercase text-neutral-700 dark:text-neutral-300">
                          {bankAcc.name[0]}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-neutral-905 dark:text-white leading-tight">{bankAcc.name}</p>
                          <p className="text-[10px] text-neutral-450 mt-0.5">Linked Savings Account</p>
                        </div>
                      </div>
                      <span className="text-[10px] text-neutral-500 font-semibold">{bankAcc.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-850 p-4 rounded-xl space-y-1">
                <span className="text-[10px] text-neutral-450 uppercase font-semibold">Total to Debit</span>
                <p className="text-lg font-extrabold text-neutral-950 dark:text-white">
                  ₹{amount.toLocaleString('en-IN')}
                </p>
                <p className="text-[9px] text-neutral-450 font-medium">
                  {investmentType === 'FD' ? 'One-time debit authorization' : 'First month installment debit authorization'}
                </p>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 cursor-pointer" onClick={() => setBookingStep(2)} disabled={isProcessingPayment}>
                  Back
                </Button>
                <Button className="flex-1 cursor-pointer" onClick={handleConfirmPayment} disabled={isProcessingPayment}>
                  {isProcessingPayment ? 'Processing...' : `Authorize ₹${amount.toLocaleString('en-IN')}`}
                </Button>
              </div>
            </div>
          )}

          {/* STEP 4: SUCCESS CONGRATS */}
          {bookingStep === 4 && (
            <div className="space-y-6 py-6 text-center">
              <div className="flex justify-center">
                <div className="h-16 w-16 rounded-full bg-emerald-50 dark:bg-emerald-950/20 flex items-center justify-center text-emerald-600 dark:text-emerald-450">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-neutral-900 dark:text-white">Congratulations!</h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-450">
                  Your {investmentType} has been successfully created and linked to your PAN.
                </p>
              </div>

              <div className="max-w-xs mx-auto bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-850 p-4 rounded-xl space-y-2 text-left text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">Reference ID:</span>
                  <span className="font-bold text-neutral-800 dark:text-white">TXN-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">FD Provider:</span>
                  <span className="font-bold text-neutral-800 dark:text-white">{bank.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">Invested Sum:</span>
                  <span className="font-bold text-neutral-800 dark:text-white">₹{amount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">Yield Locked:</span>
                  <span className="font-bold text-emerald-600">{activeRate.toFixed(2)}% p.a.</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <Button fullWidth onClick={() => {
                  handleCloseBooking();
                  navigate('/dashboard');
                }} className="cursor-pointer">
                  Go to Portfolio Dashboard
                </Button>
                <button
                  onClick={handleCloseBooking}
                  className="text-xs font-semibold text-neutral-450 hover:text-neutral-800 dark:hover:text-white transition-colors cursor-pointer py-1.5"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}

        </Drawer>

      </div>
    </PageWrapper>
  );
};
