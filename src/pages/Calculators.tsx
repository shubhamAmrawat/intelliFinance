import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Slider } from '../components/ui/Slider';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/Tabs';
import { Badge } from '../components/ui/Badge';
import { calculateFDDetails, calculateRDDetails } from '../data/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ShieldCheck, HelpCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Calculators: React.FC = () => {
  const { theme } = useTheme();

  // FD state
  const [fdPrincipal, setFdPrincipal] = useState<number>(100000);
  const [fdTenure, setFdTenure] = useState<number>(12); // months
  const [fdRate, setFdRate] = useState<number>(7.25);
  const [fdPayout, setFdPayout] = useState<'Cumulative' | 'Monthly' | 'Quarterly'>('Cumulative');

  // RD state
  const [rdInstallment, setRdInstallment] = useState<number>(5000);
  const [rdTenure, setRdTenure] = useState<number>(12); // months
  const [rdRate, setRdRate] = useState<number>(7.00);

  // Computations
  const fdResults = calculateFDDetails(fdPrincipal, fdRate, fdTenure, fdPayout);
  const rdResults = calculateRDDetails(rdInstallment, rdRate, rdTenure);

  const principalColor = theme === 'dark' ? '#e4e4e7' : '#171717';

  // Recharts Pie Data
  const fdChartData = [
    { name: 'Principal Amount', value: fdResults.principal, color: principalColor }, 
    { name: 'Interest Earned', value: fdResults.interestEarned, color: '#10b981' } // Emerald green
  ];

  const rdChartData = [
    { name: 'Principal Invested', value: rdResults.totalPrincipal, color: principalColor },
    { name: 'Interest Earned', value: rdResults.interestEarned, color: '#10b981' }
  ];

  const formatCurrency = (val: number) => `₹${val.toLocaleString('en-IN')}`;

  return (
    <PageWrapper title="FD & RD Maturity Calculators">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Header */}
        <div className="text-left space-y-2">
          <h1 className="text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            Maturity Yield Calculators
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Calculate your returns dynamically. Compare the interest payout frequencies of FDs vs recurring RD schedules.
          </p>
        </div>

        {/* CALCULATORS TAB CONTAINER */}
        <Tabs defaultValue="fd">
          <div className="flex justify-start mb-6">
            <TabsList>
              <TabsTrigger value="fd">Fixed Deposit (FD)</TabsTrigger>
              <TabsTrigger value="rd">Recurring Deposit (RD)</TabsTrigger>
            </TabsList>
          </div>

          {/* ============================================================ */}
          {/* FD CALCULATOR */}
          {/* ============================================================ */}
          <TabsContent value="fd" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Sliders */}
              <div className="lg:col-span-7 space-y-6">
                <Card className="p-6 sm:p-8 space-y-8 border border-neutral-100 dark:border-neutral-900">
                  {/* Sliders */}
                  <Slider
                    label="Investment Amount"
                    min={10000}
                    max={10000000}
                    step={10000}
                    value={fdPrincipal}
                    onChange={setFdPrincipal}
                    formatValue={formatCurrency}
                    minLabel="₹10K"
                    maxLabel="₹1Cr"
                  />

                  <Slider
                    label="Rate of Interest"
                    min={5.0}
                    max={15.0}
                    step={0.1}
                    value={fdRate}
                    onChange={setFdRate}
                    formatValue={(val) => `${val}% p.a.`}
                    minLabel="5%"
                    maxLabel="15%"
                  />

                  <Slider
                    label="Tenure"
                    min={3}
                    max={120}
                    step={3}
                    value={fdTenure}
                    onChange={setFdTenure}
                    formatValue={(val) => {
                      if (val < 12) return `${val} Months`;
                      const yrs = Math.floor(val / 12);
                      const rem = val % 12;
                      return `${yrs} Yr${yrs > 1 ? 's' : ''}${rem > 0 ? ` ${rem} Mo` : ''}`;
                    }}
                    minLabel="3 Months"
                    maxLabel="10 Years"
                  />

                  {/* Payout Options Selector */}
                  <div className="space-y-3 text-left">
                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Interest Payout Option</label>
                    <div className="grid grid-cols-3 gap-3">
                      {(['Cumulative', 'Monthly', 'Quarterly'] as const).map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setFdPayout(opt)}
                          className={`h-10 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            fdPayout === opt
                              ? 'bg-neutral-950 border-neutral-950 text-white dark:bg-neutral-50 dark:border-neutral-50 dark:text-neutral-950 font-bold'
                              : 'border-neutral-200 text-neutral-500 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-neutral-450 dark:text-neutral-500 leading-tight">
                      {fdPayout === 'Cumulative' && '* Interest is reinvested quarterly and paid out at maturity. Generates highest effective yield.'}
                      {fdPayout === 'Monthly' && '* Interest paid out monthly directly to your linked account. Principal returned at maturity.'}
                      {fdPayout === 'Quarterly' && '* Interest paid out every 3 months. Principal returned at maturity.'}
                    </p>
                  </div>
                </Card>
              </div>

              {/* Right Column: Analytics & Visual Summary */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="border border-neutral-100 dark:border-neutral-900 overflow-hidden text-left">
                  <CardContent className="p-6 space-y-6">
                    <div className="flex justify-between items-center pb-3 border-b border-neutral-50 dark:border-neutral-900/50">
                      <h4 className="text-sm font-bold text-neutral-900 dark:text-white">FD Maturity Breakdown</h4>
                      <Badge variant="success">Safe Yield</Badge>
                    </div>

                    {/* Donut Chart Visual */}
                    <div className="h-48 w-full flex items-center justify-center relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={fdChartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={75}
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
                      {/* Center aggregate labels */}
                      <div className="absolute text-center">
                        <span className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">Net Returns</span>
                        <p className="text-base font-extrabold text-neutral-900 dark:text-white mt-0.5">
                          {formatCurrency(fdResults.maturityAmount)}
                        </p>
                      </div>
                    </div>

                    {/* Numeric Statistics */}
                    <div className="space-y-4 pt-2">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">Invested Principal</p>
                          <p className="text-base font-bold text-neutral-900 dark:text-white mt-0.5">{formatCurrency(fdResults.principal)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">Interest Accrued</p>
                          <p className="text-base font-bold text-emerald-600 dark:text-emerald-450 mt-0.5">+{formatCurrency(fdResults.interestEarned)}</p>
                        </div>
                      </div>

                      {/* Non-Cumulative Payout Specific Statistic */}
                      {fdPayout !== 'Cumulative' && (
                        <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-850 p-3.5 rounded-xl">
                          <p className="text-[10px] text-neutral-450 uppercase font-semibold tracking-wider">
                            Estimated Payout ({fdPayout})
                          </p>
                          <p className="text-lg font-extrabold text-neutral-900 dark:text-white mt-1">
                            {fdPayout === 'Monthly' 
                              ? formatCurrency(fdResults.monthlyPayout) 
                              : formatCurrency(fdResults.quarterlyPayout)}
                          </p>
                        </div>
                      )}

                      <div className="border-t border-neutral-50 dark:border-neutral-900/50 pt-4 flex justify-between items-center">
                        <div>
                          <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">Maturity Date (Est.)</p>
                          <p className="text-xs font-bold text-neutral-700 dark:text-neutral-300 mt-1">
                            {new Date(Date.now() + fdTenure * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                        <Link to={`/compare-fd?amount=${fdPrincipal}&tenure=${fdTenure}`}>
                          <Button size="sm">Compare Offers</Button>
                        </Link>
                      </div>
                    </div>

                    {/* Tax / TDS Disclaimer */}
                    <div className="flex items-start space-x-2 text-[10px] text-neutral-400 dark:text-neutral-500 bg-neutral-50/50 dark:bg-neutral-900/20 p-2.5 rounded-lg border border-neutral-100/50 dark:border-neutral-850/50">
                      <HelpCircle className="h-4 w-4 shrink-0 text-neutral-400" />
                      <span>
                        TDS is applicable at 10% on interest income exceeding ₹40,000 (₹50,000 for senior citizens) in a financial year under Sec 194A.
                      </span>
                    </div>

                  </CardContent>
                </Card>
              </div>

            </div>
          </TabsContent>

          {/* ============================================================ */}
          {/* RD CALCULATOR */}
          {/* ============================================================ */}
          <TabsContent value="rd" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Sliders */}
              <div className="lg:col-span-7 space-y-6">
                <Card className="p-6 sm:p-8 space-y-8 border border-neutral-100 dark:border-neutral-900">
                  <Slider
                    label="Monthly Savings Amount"
                    min={500}
                    max={200000}
                    step={500}
                    value={rdInstallment}
                    onChange={setRdInstallment}
                    formatValue={formatCurrency}
                    minLabel="₹500/mo"
                    maxLabel="₹2L/mo"
                  />

                  <Slider
                    label="Rate of Interest"
                    min={5.0}
                    max={15.0}
                    step={0.1}
                    value={rdRate}
                    onChange={setRdRate}
                    formatValue={(val) => `${val}% p.a.`}
                    minLabel="5%"
                    maxLabel="15%"
                  />

                  <Slider
                    label="Tenure"
                    min={6}
                    max={120}
                    step={6}
                    value={rdTenure}
                    onChange={setRdTenure}
                    formatValue={(val) => {
                      if (val < 12) return `${val} Months`;
                      const yrs = Math.floor(val / 12);
                      const rem = val % 12;
                      return `${yrs} Yr${yrs > 1 ? 's' : ''}${rem > 0 ? ` ${rem} Mo` : ''}`;
                    }}
                    minLabel="6 Months"
                    maxLabel="10 Years"
                  />
                  
                  <div className="p-4 bg-emerald-50/30 dark:bg-emerald-950/10 border border-emerald-100/50 dark:border-emerald-900/30 rounded-xl space-y-1 text-left">
                    <h5 className="text-xs font-bold text-emerald-800 dark:text-emerald-450 flex items-center">
                      <ShieldCheck className="h-4 w-4 mr-1" /> Regular Habit Builder
                    </h5>
                    <p className="text-[11px] text-neutral-500 dark:text-neutral-450 leading-relaxed">
                      Recurring Deposits are a perfect way to build capital over time. With monthly payments of ₹{rdInstallment.toLocaleString('en-IN')}, you accumulate a large principal without stress.
                    </p>
                  </div>
                </Card>
              </div>

              {/* Right Column: Analytics */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="border border-neutral-100 dark:border-neutral-900 overflow-hidden text-left">
                  <CardContent className="p-6 space-y-6">
                    <div className="flex justify-between items-center pb-3 border-b border-neutral-50 dark:border-neutral-900/50">
                      <h4 className="text-sm font-bold text-neutral-900 dark:text-white">RD Maturity Breakdown</h4>
                      <Badge variant="info">Regular Savings</Badge>
                    </div>

                    {/* Donut Chart Visual */}
                    <div className="h-48 w-full flex items-center justify-center relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={rdChartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={75}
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
                        <span className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">Total Maturity</span>
                        <p className="text-base font-extrabold text-neutral-900 dark:text-white mt-0.5">
                          {formatCurrency(rdResults.maturityAmount)}
                        </p>
                      </div>
                    </div>

                    {/* Numeric Statistics */}
                    <div className="space-y-4 pt-2">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-[10px] text-neutral-400 dark:text-neutral-550 uppercase tracking-wider font-semibold">Total Principal Invested</p>
                          <p className="text-base font-bold text-neutral-900 dark:text-white mt-0.5">{formatCurrency(rdResults.totalPrincipal)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-neutral-400 dark:text-neutral-550 uppercase tracking-wider font-semibold">Interest Accrued</p>
                          <p className="text-base font-bold text-emerald-600 dark:text-emerald-450 mt-0.5">+{formatCurrency(rdResults.interestEarned)}</p>
                        </div>
                      </div>

                      <div className="border-t border-neutral-50 dark:border-neutral-900/50 pt-4 flex justify-between items-center">
                        <div>
                          <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">Maturity Date (Est.)</p>
                          <p className="text-xs font-bold text-neutral-700 dark:text-neutral-300 mt-1">
                            {new Date(Date.now() + rdTenure * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                        <Link to={`/compare-rd?amount=${rdInstallment}&tenure=${rdTenure}`}>
                          <Button size="sm">Compare Offers</Button>
                        </Link>
                      </div>
                    </div>

                    {/* Tax Disclaimer */}
                    <div className="flex items-start space-x-2 text-[10px] text-neutral-400 dark:text-neutral-500 bg-neutral-50/50 dark:bg-neutral-900/20 p-2.5 rounded-lg border border-neutral-100/50 dark:border-neutral-850/50">
                      <HelpCircle className="h-4 w-4 shrink-0 text-neutral-400" />
                      <span>
                        RD interest is taxed as per your individual income tax slab rates. No TDS is deducted if total RD/FD interest across branches is under ₹40K/year.
                      </span>
                    </div>

                  </CardContent>
                </Card>
              </div>

            </div>
          </TabsContent>
        </Tabs>

      </div>
    </PageWrapper>
  );
};
