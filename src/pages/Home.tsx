import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { mockBanks, calculateFDDetails } from '../data/mockData';
import { 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Percent, 
  Zap, 
  ChevronRight, 
  TrendingUp, 
  Calendar,
  Lock,
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const [calcAmount, setCalcAmount] = useState<number>(100000);
  const [calcTenure, setCalcTenure] = useState<number>(12);

  // Get top 3 banks with highest 12-month FD rates
  const topBanks = [...mockBanks]
    .map(bank => {
      const rateBracket = bank.fdRates.find(r => r.tenureMonths === 12);
      return {
        ...bank,
        rate12m: rateBracket ? rateBracket.rate : 0,
        seniorRate12m: rateBracket ? rateBracket.seniorRate : 0
      };
    })
    .sort((a, b) => b.rate12m - a.rate12m)
    .slice(0, 3);

  // Calculate results for the preview card using HDFC Bank's rate
  const hdfcBank = mockBanks.find(b => b.id === 'hdfc') || mockBanks[0];
  const activeRateBracket = hdfcBank.fdRates.find(r => r.tenureMonths === calcTenure) || hdfcBank.fdRates[2];
  const previewResults = calculateFDDetails(calcAmount, activeRateBracket.rate, calcTenure, 'Cumulative');

  return (
    <PageWrapper title="Save. Compare. Grow.">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-24">
        
        {/* HERO SECTION */}
        <section className="text-center max-w-4xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center space-x-2 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/80 px-3 py-1 rounded-full text-xs font-semibold text-neutral-800 dark:text-neutral-200"
          >
            <Sparkles className="h-3 w-3 text-amber-500 fill-amber-500" />
            <span>Simplify your deposits. Maximize your yields.</span>
          </motion.div>
          
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-neutral-950 dark:text-white leading-[1.05]">
            Compare India’s Best <br className="hidden sm:inline" />
            <span className="bg-clip-text text-neutral-950 dark:text-neutral-400">FD & RD Rates.</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto font-medium">
            Book high-yield fixed and recurring deposits from RBI-regulated banks in under 3 minutes. Secure. DICGC-insured. Completely paperless.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/compare-fd">
              <Button size="lg" className="group">
                Compare FD Rates
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/invest-natively">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 border-none text-white font-semibold flex items-center gap-1.5 shadow-sm">
                Invest Natively
                <Sparkles className="h-4 w-4 text-amber-300 fill-amber-300 animate-pulse" />
              </Button>
            </Link>
            <Link to="/calculators">
              <Button variant="outline" size="lg">
                Try Calculators
              </Button>
            </Link>
          </div>

          {/* Quick DICGC Trust Badge */}
          <div className="flex items-center justify-center space-x-2 pt-6 text-xs text-neutral-450 dark:text-neutral-550 font-medium">
            <ShieldCheck className="h-4.5 w-4.5 text-emerald-500" />
            <span>DICGC Insured up to ₹5 Lakh per bank</span>
            <span className="text-neutral-300 dark:text-neutral-800">&bull;</span>
            <Lock className="h-3.5 w-3.5" />
            <span>Secure 256-bit encryption</span>
          </div>
        </section>

        {/* HERO ABSTRACT VISUAL */}
        <section className="relative">
          <div className="absolute inset-0 bg-radial-gradient from-neutral-200/20 to-transparent dark:from-neutral-800/10 pointer-events-none rounded-3xl" />
          <Card className="overflow-hidden border border-neutral-200/50 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-950/20 backdrop-blur-sm p-4 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
              {/* Left explanation */}
              <div className="lg:col-span-2 space-y-6 text-left p-2">
                <Badge variant="success">Aggregator Benefits</Badge>
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white leading-tight">
                  One dashboard. Multiple banks. Zero hassle.
                </h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-450 leading-relaxed">
                  Why open five different bank accounts just to get the best interest rates? Compare government, private, and high-yield small finance banks side-by-side. Track everything in a single, clean investor cockpit.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="flex items-start space-x-3">
                    <div className="h-5 w-5 rounded-full bg-neutral-900 dark:bg-neutral-100 flex items-center justify-center text-white dark:text-neutral-950 font-bold text-[10px] mt-0.5">1</div>
                    <span className="text-xs text-neutral-700 dark:text-neutral-300 font-medium">Auto-renew or withdraw on maturity in one click.</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="h-5 w-5 rounded-full bg-neutral-900 dark:bg-neutral-100 flex items-center justify-center text-white dark:text-neutral-950 font-bold text-[10px] mt-0.5">2</div>
                    <span className="text-xs text-neutral-700 dark:text-neutral-300 font-medium">Automatic TDS tracking & annual tax statements.</span>
                  </div>
                </div>
              </div>

              {/* Right Mock UI Preview */}
              <div className="lg:col-span-3 bg-white dark:bg-neutral-950 rounded-xl border border-neutral-100 dark:border-neutral-900 shadow-2xl p-6 text-left space-y-6">
                <div className="flex items-center justify-between border-b border-neutral-50 dark:border-neutral-900/50 pb-4">
                  <div>
                    <h4 className="text-xs text-neutral-450 uppercase font-semibold tracking-wider">Your Active Portfolio</h4>
                    <p className="text-2xl font-extrabold text-neutral-900 dark:text-neutral-50 mt-1">₹3,64,878</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded-full font-bold">
                      +₹13,550 Accrued
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100/50 dark:border-neutral-850">
                    <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 rounded-lg bg-[#1c3f94] flex items-center justify-center text-white font-bold text-xs">H</div>
                      <div>
                        <p className="text-xs font-bold text-neutral-900 dark:text-white">HDFC Bank FD</p>
                        <p className="text-[10px] text-neutral-450">Matures Jan 2027</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-neutral-900 dark:text-white">₹2,00,000</p>
                      <p className="text-[10px] text-neutral-450">7.25% &bull; Cumulative</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100/50 dark:border-neutral-850">
                    <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 rounded-lg bg-[#0054a6] flex items-center justify-center text-white font-bold text-xs">S</div>
                      <div>
                        <p className="text-xs font-bold text-neutral-900 dark:text-white">SBI RD</p>
                        <p className="text-[10px] text-neutral-450">Matures Jan 2028</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-neutral-900 dark:text-white">₹50,000</p>
                      <p className="text-[10px] text-neutral-450">₹10K/mo &bull; 7.00%</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-neutral-400 dark:text-neutral-500">Maturity Timeline:</span>
                  <Link to="/dashboard" className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 flex items-center hover:underline">
                    Manage Portfolio <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* TOP RATES ROW */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <Badge variant="info">Trending rates</Badge>
              <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-white mt-1">
                Highest Yields on 1-Year FDs
              </h2>
            </div>
            <Link to="/compare-fd" className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 flex items-center hover:underline group">
              View all FD rates <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topBanks.map((bank) => (
              <Card key={bank.id} className="relative overflow-hidden group hover:border-neutral-350 dark:hover:border-neutral-700">
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="h-9 w-9 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-sm"
                        style={{ backgroundColor: bank.color }}
                      >
                        {bank.logo}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-neutral-900 dark:text-white leading-tight">{bank.name}</h4>
                        <p className="text-[11px] text-neutral-400 dark:text-neutral-500 font-medium">{bank.category} Bank</p>
                      </div>
                    </div>
                    <Badge variant="secondary">{bank.rating}</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-neutral-50 dark:border-neutral-900/50 pt-4">
                    <div>
                      <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">General Rate</p>
                      <p className="text-xl font-extrabold text-neutral-900 dark:text-white mt-1">{bank.rate12m}% <span className="text-xs text-neutral-400 font-medium">p.a.</span></p>
                    </div>
                    <div>
                      <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">Senior Citizen</p>
                      <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{bank.seniorRate12m}% <span className="text-xs text-neutral-450 font-medium">p.a.</span></p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">Min: ₹{bank.minDepositFD.toLocaleString('en-IN')}</span>
                    <Link to={`/product/${bank.id}`}>
                      <Button variant="outline" size="sm" className="cursor-pointer">
                        Invest Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CALCULATOR PREVIEW */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <Badge variant="info">Maturity Calculator</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white leading-tight">
              See how your savings multiply.
            </h2>
            <p className="text-neutral-550 dark:text-neutral-450 text-sm leading-relaxed">
              Use our smart estimators to find exactly how much maturity value you will earn. Toggle compounding frequencies and compare payouts to find your ideal investment structure.
            </p>
            <div className="space-y-4 pt-2">
              <div className="flex space-x-3">
                <div className="mt-1 h-5 w-5 rounded-full bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Percent className="h-3 w-3" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Quarterly compounding</h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-450 mt-0.5">Calculated based on standard Reserve Bank guidelines for maximum yield growth.</p>
                </div>
              </div>
              <div className="flex space-x-3">
                <div className="mt-1 h-5 w-5 rounded-full bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Zap className="h-3 w-3" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Live estimations</h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-450 mt-0.5">Instant computation as you slide. Zero latency.</p>
                </div>
              </div>
            </div>
            <div className="pt-2">
              <Link to="/calculators">
                <Button variant="outline" className="group">
                  Open full calculator
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Inline Slider Card */}
          <Card className="border border-neutral-100 dark:border-neutral-900/60 p-6 sm:p-8 space-y-6 text-left">
            <div className="flex items-center space-x-3 pb-3 border-b border-neutral-50 dark:border-neutral-900/50">
              <div className="h-7 w-7 rounded-lg bg-neutral-950 dark:bg-neutral-100 text-white dark:text-neutral-950 flex items-center justify-center font-bold text-xs">P</div>
              <div>
                <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Maturity Quick Estimator</h4>
                <p className="text-[10px] text-neutral-400">Simulating HDFC Bank 12-Month Rate (7.25%)</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Sliders */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-neutral-500 font-semibold mb-1">
                  <span>INVESTMENT AMOUNT</span>
                  <span className="text-neutral-900 dark:text-neutral-50 font-bold">₹{calcAmount.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={1000000}
                  step={10000}
                  value={calcAmount}
                  onChange={(e) => setCalcAmount(Number(e.target.value))}
                  className="w-full accent-neutral-950 dark:accent-neutral-50"
                />
                <div className="flex justify-between text-[10px] text-neutral-400 font-medium">
                  <span>₹10,000</span>
                  <span>₹10,00,000</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs text-neutral-500 font-semibold mb-1">
                  <span>TENURE</span>
                  <span className="text-neutral-900 dark:text-neutral-50 font-bold">{calcTenure} Months</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={60}
                  step={3}
                  value={calcTenure}
                  onChange={(e) => setCalcTenure(Number(e.target.value))}
                  className="w-full accent-neutral-950 dark:accent-neutral-50"
                />
                <div className="flex justify-between text-[10px] text-neutral-400 font-medium">
                  <span>3 Months</span>
                  <span>60 Months</span>
                </div>
              </div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-2 gap-4 bg-neutral-50 dark:bg-neutral-900/40 p-4 rounded-xl border border-neutral-100 dark:border-neutral-850">
              <div>
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">Invested Principal</p>
                <p className="text-sm font-bold text-neutral-700 dark:text-neutral-350 mt-0.5">₹{previewResults.principal.toLocaleString('en-IN')}</p>
              </div>
              <div>
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">Interest Earned</p>
                <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">+₹{previewResults.interestEarned.toLocaleString('en-IN')}</p>
              </div>
              <div className="col-span-2 border-t border-neutral-100 dark:border-neutral-800 pt-2.5 mt-1">
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wider font-semibold">Total Maturity Value</p>
                <p className="text-lg font-extrabold text-neutral-950 dark:text-white mt-0.5">₹{previewResults.maturityAmount.toLocaleString('en-IN')}</p>
              </div>
            </div>
          </Card>
        </section>

        {/* WHY CHOOSE US */}
        <section className="text-center space-y-12">
          <div className="max-w-2xl mx-auto space-y-3">
            <Badge variant="secondary">Security First</Badge>
            <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-white">
              Sovereign Safety. Digital Speed.
            </h2>
            <p className="text-neutral-500 dark:text-neutral-450 text-sm leading-relaxed">
              We build on three pillars: maximum regulatory trust, absolute pricing transparency, and native digital simplicity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4 text-left p-4">
              <div className="h-10 w-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h4 className="text-lg font-bold text-neutral-900 dark:text-white">100% Insured</h4>
              <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed">
                Deposits booked are held directly in your name with RBI-licensed scheduled banks, insured by DICGC (a wholly-owned subsidiary of RBI) up to ₹5,00,000.
              </p>
            </div>

            <div className="space-y-4 text-left p-4">
              <div className="h-10 w-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 flex items-center justify-center">
                <Percent className="h-5 w-5" />
              </div>
              <h4 className="text-lg font-bold text-neutral-900 dark:text-white">Best Rate Guarantee</h4>
              <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed">
                We pull active interest tables daily. You will never miss out on special promotional rate brackets, senior citizen bonuses, or high-yield tenures.
              </p>
            </div>

            <div className="space-y-4 text-left p-4">
              <div className="h-10 w-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 flex items-center justify-center">
                <Zap className="h-5 w-5" />
              </div>
              <h4 className="text-lg font-bold text-neutral-900 dark:text-white">Paperless Booking</h4>
              <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed">
                Skip bank branches and physical application forms. Verify your identity with secure digital KYC and deposit funds in minutes.
              </p>
            </div>
          </div>
        </section>

        {/* SMART INSIGHTS SECTION */}
        <section className="space-y-6">
          <div className="text-left">
            <Badge variant="info">Smart Insights</Badge>
            <h2 className="text-2xl font-extrabold text-neutral-900 dark:text-white mt-1">
              Deposit Strategy & Editorial
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="hover:border-neutral-300 dark:hover:border-neutral-800 transition-colors">
              <CardContent className="p-6 space-y-4">
                <span className="text-[10px] font-bold text-neutral-400 flex items-center">
                  <Calendar className="h-3.5 w-3.5 mr-1" /> MAY 2026 &bull; STRATEGY
                </span>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white hover:underline leading-tight">
                  <Link to="/compare-fd">Understanding the "FD Laddering" Strategy to Maximize Accrued Yield</Link>
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed">
                  Instead of locking your entire savings in a single 5-year FD, break it into five equal amounts maturing in 1, 2, 3, 4, and 5 years. This provides regular liquidity while maximizing rates.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 flex items-center">
                    Read editorial <ChevronRight className="ml-1 h-3.5 w-3.5" />
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:border-neutral-300 dark:hover:border-neutral-800 transition-colors">
              <CardContent className="p-6 space-y-4">
                <span className="text-[10px] font-bold text-neutral-400 flex items-center">
                  <TrendingUp className="h-3.5 w-3.5 mr-1" /> MAY 2026 &bull; MARKET WATCH
                </span>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white hover:underline leading-tight">
                  <Link to="/compare-fd">Small Finance Banks vs. PSU Giants: Is the Extra 1.5% Yield Worth the Risk?</Link>
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed">
                  Small Finance Banks offer rates up to 9.0%. We analyze the DICGC insurance framework, RBI credit ratings, and capital adequacy ratios to help you assess safety.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 flex items-center">
                    Read analysis <ChevronRight className="ml-1 h-3.5 w-3.5" />
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-white">Frequently Asked Questions</h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-450">Everything you need to know about booking deposits on IntelliFinance.</p>
          </div>

          <div className="space-y-4 text-left">
            <Card className="border border-neutral-100 dark:border-neutral-900">
              <CardContent className="p-5 space-y-2">
                <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Is it safe to book Fixed Deposits through an aggregator?</h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed">
                  Yes, 100%. IntelliFinance is a licensed technology facilitator. Your funds are transferred directly from your linked bank account to the selected partner bank via secured RBI-approved channels (UPI/Netbanking). The partner bank issues the Fixed Deposit certificate in your name, which you can verify in your internet banking dashboard.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-neutral-100 dark:border-neutral-900">
              <CardContent className="p-5 space-y-2">
                <h4 className="text-sm font-bold text-neutral-900 dark:text-white">How does DICGC insurance protect my savings?</h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed">
                  The Deposit Insurance and Credit Guarantee Corporation (a wholly-owned subsidiary of the RBI) insures principal and interest up to ₹5,00,000 per depositor, per bank. Even in the highly unlikely event of a bank liquidation, your deposits within this limit are protected and refunded by the government.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-neutral-100 dark:border-neutral-900">
              <CardContent className="p-5 space-y-2">
                <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Can I withdraw my Fixed Deposit prematurely?</h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed">
                  Yes, most partner banks allow premature withdrawal. You can break your FD online via our dashboard. Please note that banks usually charge a premature penalty (typically 0.5% to 1.0% lower interest rate than the rate for the actual duration the deposit was held).
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

      </div>
    </PageWrapper>
  );
};
