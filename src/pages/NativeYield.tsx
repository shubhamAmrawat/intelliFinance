import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Slider } from '../components/ui/Slider';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs';
import { Badge } from '../components/ui/Badge';
import { Drawer } from '../components/ui/Drawer';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { calculateFDDetails, calculateRDDetails } from '../data/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import confetti from 'canvas-confetti';
import { 
  ShieldCheck, 
  Sparkles, 
  Percent, 
  Zap, 
  ArrowRight, 
  Lock, 
  CheckCircle2, 
  Wallet,
  TrendingUp,
  AlertCircle,
  Info
} from 'lucide-react';

export const NativeYield: React.FC = () => {
  const { theme } = useTheme();
  const { addInvestment } = usePortfolio();
  const { user, updateSavingsBalance } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Page States
  const [activeTab, setActiveTab] = useState<'FD' | 'RD'>('FD');
  
  // FD Calculator state
  const [fdPrincipal, setFdPrincipal] = useState<number>(100000);
  const [fdTenure, setFdTenure] = useState<number>(24); // months
  const [fdPayout, setFdPayout] = useState<'Cumulative' | 'Monthly' | 'Quarterly'>('Cumulative');
  const fdRate = 9.25; // Premium native FD rate

  // RD Calculator state
  const [rdInstallment, setRdInstallment] = useState<number>(5000);
  const [rdTenure, setRdTenure] = useState<number>(24); // months
  const rdRate = 9.00; // Premium native RD rate

  // Booking Drawer states
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [bookingStep, setBookingStep] = useState<number>(1);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Calculations
  const fdResults = calculateFDDetails(fdPrincipal, fdRate, fdTenure, fdPayout);
  const rdResults = calculateRDDetails(rdInstallment, rdRate, rdTenure);

  const principalColor = theme === 'dark' ? '#3f3f46' : '#e4e4e7';
  const accentColor = '#10b981'; // Emerald green

  const fdChartData = [
    { name: 'Principal Amount', value: fdResults.principal, color: principalColor },
    { name: 'Interest Earned', value: fdResults.interestEarned, color: accentColor }
  ];

  const rdChartData = [
    { name: 'Principal Invested', value: rdResults.totalPrincipal, color: principalColor },
    { name: 'Interest Earned', value: rdResults.interestEarned, color: accentColor }
  ];

  const formatCurrency = (val: number) => `₹${val.toLocaleString('en-IN')}`;

  const handleStartBooking = () => {
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(location.pathname)}`);
      return;
    }
    
    // Check if savings balance is sufficient for initial payment
    const requiredAmount = activeTab === 'FD' ? fdPrincipal : rdInstallment;
    if (user.savingsBalance < requiredAmount) {
      setErrorMessage(`Insufficient balance in your Savings Account. You require ₹${requiredAmount.toLocaleString('en-IN')} but only have ₹${user.savingsBalance.toLocaleString('en-IN')}.`);
    } else {
      setErrorMessage('');
    }

    setBookingStep(1);
    setIsBookingOpen(true);
  };

  const handleConfirmInvestment = () => {
    const deductAmount = activeTab === 'FD' ? fdPrincipal : rdInstallment;
    
    if (user && user.savingsBalance < deductAmount) {
      alert('Insufficient funds in your savings wallet!');
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      
      // Debit from simulated account
      updateSavingsBalance(-deductAmount);

      // Book deposit
      addInvestment({
        type: activeTab,
        bankId: 'intellifinance',
        bankName: 'IntelliFinance Native Yield',
        bankLogo: 'IF',
        bankColor: '#09090b', // Brand color
        principal: activeTab === 'FD' ? fdPrincipal : rdResults.totalPrincipal,
        monthlyInstallment: activeTab === 'RD' ? rdInstallment : undefined,
        interestRate: activeTab === 'FD' ? fdRate : rdRate,
        tenureMonths: activeTab === 'FD' ? fdTenure : rdTenure,
        maturityDate: new Date(Date.now() + (activeTab === 'FD' ? fdTenure : rdTenure) * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        maturityAmount: activeTab === 'FD' ? fdResults.maturityAmount : rdResults.maturityAmount,
        payoutOption: activeTab === 'FD' ? fdPayout : 'Cumulative',
        isSeniorCitizen: false
      });

      // Blast confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });

      setBookingStep(2); // Show success screen
    }, 2000);
  };

  return (
    <PageWrapper title="Invest Natively">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        
        {/* HERO HEADER */}
        <section className="text-center max-w-3xl mx-auto space-y-6">
          <Badge variant="success" className="px-3 py-1 font-bold text-xs">
            <Sparkles className="h-3 w-3 mr-1 text-amber-500 fill-amber-500" />
            Invest Natively
          </Badge>
          
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-[1.1]">
            Invest Natively in <br />
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">IntelliFinance Yields</span>
          </h1>
          
          <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto font-medium">
            Invest directly in our automated algorithmic portfolios. Enjoy market-leading returns, ₹500 entry caps, and absolute premature liquidity.
          </p>

          <div className="flex items-center justify-center space-x-6 text-xs text-neutral-450 dark:text-neutral-500 font-semibold pt-2">
            <div className="flex items-center space-x-1">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>Sovereign Collateral Backed</span>
            </div>
            <div className="flex items-center space-x-1">
              <Percent className="h-4 w-4 text-emerald-500" />
              <span>Up to 9.25% p.a.</span>
            </div>
            <div className="flex items-center space-x-1">
              <Zap className="h-4 w-4 text-emerald-500" />
              <span>0% Early-Exit Penalties</span>
            </div>
          </div>
        </section>

        {/* CALCULATORS AND SOLVERS */}
        <section className="space-y-6">
          <Tabs defaultValue="FD" onValueChange={(val) => setActiveTab(val as 'FD' | 'RD')}>
            <div className="flex justify-center mb-8">
              <TabsList className="grid grid-cols-2 w-72">
                <TabsTrigger value="FD">Fixed Deposit (FD)</TabsTrigger>
                <TabsTrigger value="RD">Recurring Deposit (RD)</TabsTrigger>
              </TabsList>
            </div>

            {/* FD CALCULATOR CONTAINER */}
            <TabsContent value="FD" className="mt-0">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Sliders Control Card */}
                <div className="lg:col-span-7">
                  <Card className="border border-neutral-100 dark:border-neutral-900/60 p-6 sm:p-8 space-y-8">
                    <div className="flex items-center justify-between border-b border-neutral-50 dark:border-neutral-900/50 pb-4">
                      <div>
                        <h3 className="font-bold text-neutral-900 dark:text-white text-base">Native FD Configurator</h3>
                        <p className="text-[10px] text-neutral-400">Configure your direct cumulative or non-cumulative returns.</p>
                      </div>
                      <Badge variant="info" className="px-2 py-0.5 font-bold text-[10px]">{fdRate}% p.a.</Badge>
                    </div>

                    <div className="space-y-6">
                      <Slider
                        label="Investment Amount"
                        min={500}
                        max={1000000}
                        step={500}
                        value={fdPrincipal}
                        onChange={setFdPrincipal}
                        formatValue={formatCurrency}
                        minLabel="₹500"
                        maxLabel="₹10L"
                        allowDirectInput={true}
                      />

                      <Slider
                        label="Tenure (Months)"
                        min={3}
                        max={120}
                        step={3}
                        value={fdTenure}
                        onChange={setFdTenure}
                        formatValue={(val) => `${val} Months (${(val/12).toFixed(1)} Yrs)`}
                        minLabel="3 Months"
                        maxLabel="10 Years"
                      />

                      {/* Interest Payout Options */}
                      <div className="space-y-2 text-left">
                        <div className="flex items-center space-x-1.5">
                          <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">Interest Payout Frequency</label>
                          <div className="group relative">
                            <Info className="h-3.5 w-3.5 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer" />
                            <div className="pointer-events-none absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 w-52 bg-neutral-900 dark:bg-neutral-800 text-white text-[10px] rounded p-2.5 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50 leading-normal">
                              <strong>Cumulative</strong> compounds quarterly and pays at maturity. <strong>Monthly/Quarterly</strong> pays interest regularly to your linked savings bank account.
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {(['Cumulative', 'Monthly', 'Quarterly'] as const).map((opt) => (
                            <button
                              key={opt}
                              onClick={() => setFdPayout(opt)}
                              className={`py-2 px-3 rounded-lg border text-xs font-bold transition-all cursor-pointer text-center ${
                                fdPayout === opt
                                  ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 border-neutral-950 dark:border-white shadow-sm'
                                  : 'border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-900'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Return Analytics Card */}
                <div className="lg:col-span-5 space-y-6">
                  <Card className="border border-neutral-100 dark:border-neutral-900/60 overflow-hidden">
                    <CardContent className="p-6 space-y-6 text-left">
                      <div className="flex justify-between items-center pb-3 border-b border-neutral-50 dark:border-neutral-900/50">
                        <h4 className="text-sm font-bold text-neutral-900 dark:text-white font-bold">Maturity Projection</h4>
                        <Badge variant="success">Max Growth</Badge>
                      </div>

                      {/* Donut Chart */}
                      <div className="h-44 w-full flex items-center justify-center relative">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={fdChartData}
                              cx="50%"
                              cy="50%"
                              innerRadius={50}
                              outerRadius={70}
                              paddingAngle={2}
                              dataKey="value"
                            >
                              {fdChartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute text-center">
                          <span className="text-[9px] text-neutral-400 dark:text-neutral-500 uppercase font-bold tracking-wider">Total Value</span>
                          <p className="text-sm font-extrabold text-neutral-900 dark:text-white mt-0.5">
                            {formatCurrency(fdResults.maturityAmount)}
                          </p>
                        </div>
                      </div>

                      {/* Numbers */}
                      <div className="grid grid-cols-2 gap-4 pt-2 border-t border-neutral-50 dark:border-neutral-900/50">
                        <div>
                          <p className="text-[9px] text-neutral-400 uppercase font-bold tracking-wider">Principal Invested</p>
                          <p className="text-sm font-bold text-neutral-850 dark:text-neutral-200 mt-0.5">{formatCurrency(fdResults.principal)}</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-neutral-400 uppercase font-bold tracking-wider">Interest Earned</p>
                          <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">+{formatCurrency(fdResults.interestEarned)}</p>
                        </div>
                      </div>

                      {fdPayout !== 'Cumulative' && (
                        <div className="p-3 bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-850 rounded-lg text-xs">
                          <span className="text-neutral-400 font-medium">Regular Payout:</span>
                          <span className="text-neutral-900 dark:text-white font-bold ml-1.5">
                            {fdPayout === 'Monthly' 
                              ? `${formatCurrency(fdResults.monthlyPayout)} / month` 
                              : `${formatCurrency(fdResults.quarterlyPayout)} / quarter`}
                          </span>
                        </div>
                      )}

                      <Button fullWidth className="font-bold py-2.5 cursor-pointer" onClick={handleStartBooking}>
                        Invest Natively in FD
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </div>

              </div>
            </TabsContent>

            {/* RD CALCULATOR CONTAINER */}
            <TabsContent value="RD" className="mt-0">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Sliders Control Card */}
                <div className="lg:col-span-7">
                  <Card className="border border-neutral-100 dark:border-neutral-900/60 p-6 sm:p-8 space-y-8">
                    <div className="flex items-center justify-between border-b border-neutral-50 dark:border-neutral-900/50 pb-4">
                      <div>
                        <h3 className="font-bold text-neutral-900 dark:text-white text-base">Native RD Configurator</h3>
                        <p className="text-[10px] text-neutral-400">Configure your direct monthly installments returns.</p>
                      </div>
                      <Badge variant="info" className="px-2 py-0.5 font-bold text-[10px]">{rdRate}% p.a.</Badge>
                    </div>

                    <div className="space-y-6">
                      <Slider
                        label="Monthly Savings Amount"
                        min={100}
                        max={100000}
                        step={100}
                        value={rdInstallment}
                        onChange={setRdInstallment}
                        formatValue={formatCurrency}
                        minLabel="₹100/mo"
                        maxLabel="₹1L/mo"
                        allowDirectInput={true}
                      />

                      <Slider
                        label="Tenure (Months)"
                        min={6}
                        max={120}
                        step={6}
                        value={rdTenure}
                        onChange={setRdTenure}
                        formatValue={(val) => `${val} Months (${(val/12).toFixed(1)} Yrs)`}
                        minLabel="6 Months"
                        maxLabel="10 Years"
                      />
                    </div>
                  </Card>
                </div>

                {/* Return Analytics Card */}
                <div className="lg:col-span-5 space-y-6">
                  <Card className="border border-neutral-100 dark:border-neutral-900/60 overflow-hidden">
                    <CardContent className="p-6 space-y-6 text-left">
                      <div className="flex justify-between items-center pb-3 border-b border-neutral-50 dark:border-neutral-900/50">
                        <h4 className="text-sm font-bold text-neutral-900 dark:text-white font-bold">Maturity Projection</h4>
                        <Badge variant="success">Habit Wealth</Badge>
                      </div>

                      {/* Donut Chart */}
                      <div className="h-44 w-full flex items-center justify-center relative">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={rdChartData}
                              cx="50%"
                              cy="50%"
                              innerRadius={50}
                              outerRadius={70}
                              paddingAngle={2}
                              dataKey="value"
                            >
                              {rdChartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute text-center">
                          <span className="text-[9px] text-neutral-400 dark:text-neutral-500 uppercase font-bold tracking-wider">Total Value</span>
                          <p className="text-sm font-extrabold text-neutral-900 dark:text-white mt-0.5">
                            {formatCurrency(rdResults.maturityAmount)}
                          </p>
                        </div>
                      </div>

                      {/* Numbers */}
                      <div className="grid grid-cols-2 gap-4 pt-2 border-t border-neutral-50 dark:border-neutral-900/50">
                        <div>
                          <p className="text-[9px] text-neutral-400 uppercase font-bold tracking-wider">Total Principal Invested</p>
                          <p className="text-sm font-bold text-neutral-850 dark:text-neutral-200 mt-0.5">{formatCurrency(rdResults.totalPrincipal)}</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-neutral-400 uppercase font-bold tracking-wider">Interest Earned</p>
                          <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">+{formatCurrency(rdResults.interestEarned)}</p>
                        </div>
                      </div>

                      <div className="p-3 bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-850 rounded-lg text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                        *Compounds quarterly. First monthly installment debited instantly; remaining debits process automatically on the 1st of every month.
                      </div>

                      <Button fullWidth className="font-bold py-2.5 cursor-pointer" onClick={handleStartBooking}>
                        Invest Natively in RD
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </div>

              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* COMPARISON PROOF METRICS */}
        <section className="space-y-6 text-left max-w-4xl mx-auto">
          <div>
            <Badge variant="secondary">Yield comparison</Badge>
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">Why Invest Natively in IntelliFinance?</h3>
            <p className="text-xs text-neutral-450 dark:text-neutral-500 mt-0.5">Compare direct yield performance with standard banking averages.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-2 border-emerald-500/30 bg-emerald-500/5 p-5 flex flex-col justify-between">
              <div className="space-y-2">
                <Badge variant="success">IntelliFinance Native</Badge>
                <h4 className="text-3xl font-extrabold text-neutral-900 dark:text-white mt-2">9.25% <span className="text-xs font-normal text-neutral-450">p.a.</span></h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed font-medium">Secured by algorithmic sovereign treasury backing. 0% penalty on early exits. Instant dashboard liquidity.</p>
              </div>
              <div className="mt-4 pt-3 border-t border-emerald-500/10 flex items-center space-x-1 text-emerald-600 dark:text-emerald-450 text-[10px] font-bold">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>+2.10% over Private Bank</span>
              </div>
            </Card>

            <Card className="border border-neutral-100 dark:border-neutral-900 p-5 flex flex-col justify-between opacity-80">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-neutral-450">Average Private Bank</span>
                <h4 className="text-2xl font-bold text-neutral-800 dark:text-neutral-300 mt-2">7.15% <span className="text-xs font-normal text-neutral-450">p.a.</span></h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed">Typical HDFC, ICICI rate windows. 1.00% premature penalties apply. Complex documentation.</p>
              </div>
              <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-850 text-neutral-400 text-[10px]">
                Standard Private Tier-1
              </div>
            </Card>

            <Card className="border border-neutral-100 dark:border-neutral-900 p-5 flex flex-col justify-between opacity-70">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-neutral-450">Average PSU Bank</span>
                <h4 className="text-2xl font-bold text-neutral-850 dark:text-neutral-300 mt-2">6.50% <span className="text-xs font-normal text-neutral-450">p.a.</span></h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed">State Bank / PSU average windows. Low entry rate caps. Lengthy branch processes.</p>
              </div>
              <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-850 text-neutral-400 text-[10px]">
                Nationalized Banking
              </div>
            </Card>
          </div>
        </section>

      </div>

      {/* CHECKOUT BOOKING DRAWER */}
      <Drawer
        isOpen={isBookingOpen}
        onClose={() => {
          if (!isProcessing) setIsBookingOpen(false);
        }}
        title={`Review & Book IntelliFinance Native ${activeTab}`}
        description="Verify simulated funding checkout and complete booking transaction."
      >
        {bookingStep === 1 ? (
          <div className="space-y-6 pt-4 text-left">
            {/* Investment Summary */}
            <div className="p-4 bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-850 rounded-xl space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400 font-medium">Scheme Type</span>
                <span className="text-neutral-900 dark:text-white font-bold">IntelliFinance {activeTab === 'FD' ? 'Fixed Deposit' : 'Recurring Deposit'}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400 font-medium">Interest Rate</span>
                <span className="text-emerald-600 dark:text-emerald-450 font-extrabold">{activeTab === 'FD' ? fdRate : rdRate}% p.a.</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400 font-medium">Booking Tenure</span>
                <span className="text-neutral-900 dark:text-white font-bold">{activeTab === 'FD' ? fdTenure : rdTenure} Months</span>
              </div>
              <div className="flex justify-between items-center text-xs border-t border-neutral-200/50 dark:border-neutral-800/80 pt-3">
                <span className="text-neutral-900 dark:text-white font-bold">
                  {activeTab === 'FD' ? 'Total Investment Amount' : 'RD Monthly Installment'}
                </span>
                <span className="text-neutral-900 dark:text-white font-extrabold text-sm">
                  {activeTab === 'FD' ? formatCurrency(fdPrincipal) : formatCurrency(rdInstallment)}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400 font-medium">Est. Maturity Amount</span>
                <span className="text-neutral-950 dark:text-neutral-200 font-extrabold">
                  {activeTab === 'FD' ? formatCurrency(fdResults.maturityAmount) : formatCurrency(rdResults.maturityAmount)}
                </span>
              </div>
            </div>

            {/* Funding Source / Wallet Info */}
            {user && (
              <div className="border border-neutral-200/60 dark:border-neutral-800/80 p-4 rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="h-8 w-8 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 flex items-center justify-center">
                      <Wallet className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-neutral-900 dark:text-white">Savings Account Wallet</p>
                      <p className="text-[9px] text-neutral-450 uppercase font-semibold">Simulated Balance: {formatCurrency(user.savingsBalance)}</p>
                    </div>
                  </div>
                  <Badge variant={user.savingsBalance >= (activeTab === 'FD' ? fdPrincipal : rdInstallment) ? 'success' : 'destructive'}>
                    {user.savingsBalance >= (activeTab === 'FD' ? fdPrincipal : rdInstallment) ? 'Funded' : 'Low Balance'}
                  </Badge>
                </div>

                {errorMessage ? (
                  <div className="p-3 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 rounded-lg text-[10px] text-red-600 dark:text-red-400 flex items-start space-x-2">
                    <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                ) : (
                  <div className="flex justify-between items-center text-xs text-neutral-500 font-medium bg-neutral-50 dark:bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-100 dark:border-neutral-850">
                    <span>Remaining wallet after debit:</span>
                    <span className="text-neutral-800 dark:text-neutral-300 font-bold">
                      {formatCurrency(user.savingsBalance - (activeTab === 'FD' ? fdPrincipal : rdInstallment))}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <Button
                fullWidth
                disabled={isProcessing || !!errorMessage}
                onClick={handleConfirmInvestment}
                className="h-11 flex items-center justify-center font-bold"
              >
                {isProcessing ? (
                  <div className="flex items-center space-x-2">
                    <div className="h-4 w-4 border-2 border-neutral-450 border-t-white rounded-full animate-spin" />
                    <span>Allocating Yield Securities...</span>
                  </div>
                ) : (
                  <span className="flex items-center">
                    <Lock className="w-4 h-4 mr-2" />
                    Confirm & Book Investment
                  </span>
                )}
              </Button>

              <Button
                fullWidth
                variant="outline"
                disabled={isProcessing}
                onClick={() => setIsBookingOpen(false)}
                className="py-2 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </Button>
            </div>

            <div className="text-center text-[10px] text-neutral-400 dark:text-neutral-500 flex items-center justify-center space-x-1.5 mt-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>Sovereign collateral trust security code active</span>
            </div>
          </div>
        ) : (
          /* SUCCESS SCREEN */
          <div className="text-center py-6 space-y-6">
            <div className="mx-auto h-16 w-16 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-full flex items-center justify-center text-emerald-500">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-extrabold text-neutral-900 dark:text-white">Investment Allocation Successful</h3>
              <p className="text-xs text-neutral-550 dark:text-neutral-450 max-w-sm mx-auto leading-relaxed">
                Your IntelliFinance Native {activeTab} contract has been verified and registered on the portfolio engine.
              </p>
            </div>

            {/* Visual Receipt Ticket */}
            <div className="border border-neutral-100 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-950/40 p-4 rounded-xl max-w-xs mx-auto text-left text-xs space-y-2.5 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-bl-full" />
              <div className="flex justify-between">
                <span className="text-neutral-400">Issuer</span>
                <span className="font-bold text-neutral-850 dark:text-neutral-200">IntelliFinance Native Yield</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Deposit ID</span>
                <span className="font-semibold text-neutral-850 dark:text-neutral-300 font-mono">IF-DEP-{Math.floor(Math.random()*900000+100000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Yield Type</span>
                <span className="font-bold text-neutral-850 dark:text-neutral-200">{activeTab} (Cumulative)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Annual Return</span>
                <span className="font-extrabold text-emerald-600 dark:text-emerald-450">{activeTab === 'FD' ? fdRate : rdRate}% p.a.</span>
              </div>
              <div className="flex justify-between border-t border-dashed border-neutral-200 dark:border-neutral-800 pt-2.5 mt-1 font-semibold text-sm">
                <span className="text-neutral-900 dark:text-white">Maturity Value</span>
                <span className="text-neutral-900 dark:text-white font-extrabold">
                  {activeTab === 'FD' ? formatCurrency(fdResults.maturityAmount) : formatCurrency(rdResults.maturityAmount)}
                </span>
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <Button
                fullWidth
                variant="outline"
                className="py-2.5 font-bold"
                onClick={() => {
                  setIsBookingOpen(false);
                  navigate('/dashboard');
                }}
              >
                Go to Dashboard
              </Button>
              <Button
                fullWidth
                className="py-2.5 font-bold"
                onClick={() => {
                  setIsBookingOpen(false);
                  setBookingStep(1);
                }}
              >
                Done
              </Button>
            </div>
          </div>
        )}
      </Drawer>
    </PageWrapper>
  );
};
