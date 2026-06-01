import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Drawer } from '../components/ui/Drawer';
import { mockBanks, calculateRDDetails } from '../data/mockData';

import { useTheme } from '../context/ThemeContext';
import { 
  SlidersHorizontal, 
  Check, 
  AlertCircle
} from 'lucide-react';

export const RDCompare: React.FC = () => {
  const { theme } = useTheme();
  // Input settings
  const [tenure, setTenure] = useState<number>(12); // Default to 12 months (1 year)
  const [installment, setInstallment] = useState<number>(5000); // Default to ₹5,000/month
  const [isSenior, setIsSenior] = useState<boolean>(false);
  
  // Filter settings
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('rate_desc');

  // Compare selection tray
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([]);
  const [isCompareDrawerOpen, setIsCompareDrawerOpen] = useState<boolean>(false);

  const tenures = [
    { label: '1 Year', value: 12 },
    { label: '2 Years', value: 24 },
    { label: '3 Years', value: 36 },
    { label: '5 Years', value: 60 }
  ];

  const categories = ['All', 'Direct Yield', 'Government', 'Private', 'Small Finance'];

  // Handle bank selection for comparison
  const handleToggleCompare = (bankId: string) => {
    if (selectedForCompare.includes(bankId)) {
      setSelectedForCompare(selectedForCompare.filter(id => id !== bankId));
    } else {
      if (selectedForCompare.length >= 3) {
        alert('You can compare a maximum of 3 banks at a time.');
        return;
      }
      setSelectedForCompare([...selectedForCompare, bankId]);
    }
  };

  // Compile bank data with calculations based on current sliders
  const bankData = mockBanks.map((bank) => {
    // Find rate for selected tenure (or closest)
    const rateBracket = bank.rdRates.find(r => r.tenureMonths === tenure) || bank.rdRates[0];
    const rate = isSenior ? rateBracket.seniorRate : rateBracket.rate;
    const calc = calculateRDDetails(installment, rate, tenure);

    return {
      bank,
      rate,
      maturityAmount: calc.maturityAmount,
      totalPrincipal: calc.totalPrincipal,
      interestEarned: calc.interestEarned
    };
  });

  // Filter bank data
  const filteredBanks = bankData.filter(({ bank }) => {
    if (categoryFilter === 'All') return true;
    return bank.category === categoryFilter;
  });

  // Sort bank data
  const sortedBanks = [...filteredBanks].sort((a, b) => {
    if (sortBy === 'rate_desc') {
      return b.rate - a.rate;
    } else if (sortBy === 'rate_asc') {
      return a.rate - b.rate;
    } else if (sortBy === 'maturity_desc') {
      return b.maturityAmount - a.maturityAmount;
    } else if (sortBy === 'min_deposit_asc') {
      return a.bank.minDepositRD - b.bank.minDepositRD;
    } else if (sortBy === 'safety_desc') {
      return b.bank.safetyScore - a.bank.safetyScore;
    } else {
      return a.bank.name.localeCompare(b.bank.name);
    }
  });

  // Selected banks detailed info for comparison modal
  const compareBanks = selectedForCompare
    .map(id => {
      const item = bankData.find(d => d.bank.id === id);
      return item;
    })
    .filter(Boolean) as typeof bankData;

  return (
    <PageWrapper title="Compare Recurring Deposit (RD) Rates">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Header Title */}
        <div className="text-left space-y-2">
          <h1 className="text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            Compare Recurring Deposit Rates
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Compare rates for fixed monthly savings. Choose an installment amount and tenure bracket.
          </p>
        </div>

        {/* CONTROLS CARD */}
        <Card className="border border-neutral-100 dark:border-neutral-900 bg-white dark:bg-neutral-950 p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
            
            {/* Monthly Installment Input */}
            <div className="space-y-2 text-left">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Monthly Installment (₹)</label>
              <input
                type="number"
                min={500}
                max={100000}
                step={500}
                value={installment}
                onChange={(e) => setInstallment(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-lg border border-neutral-200 dark:border-neutral-880 text-sm font-semibold bg-transparent text-neutral-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-neutral-900 dark:focus:ring-neutral-200"
              />
            </div>

            {/* Tenure selector */}
            <div className="space-y-2 text-left md:col-span-2">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Tenure Bracket</label>
              <div className="grid grid-cols-4 gap-2">
                {tenures.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setTenure(t.value)}
                    className={`h-10 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                      tenure === t.value
                        ? 'bg-neutral-950 border-neutral-950 text-white dark:bg-neutral-50 dark:border-neutral-50 dark:text-neutral-950 font-bold'
                        : 'border-neutral-200 text-neutral-500 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggle options */}
            <div className="flex items-center justify-between sm:justify-start space-x-3 h-10 border-t md:border-t-0 pt-4 md:pt-0 border-neutral-100 dark:border-neutral-900">
              <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">Senior Citizen Rates (+0.5%):</span>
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

          </div>
        </Card>

        {/* FILTERS & SORT ROW */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-2 border-t border-neutral-50 dark:border-neutral-900/50">
          {/* Category tabs */}
          <div className="flex space-x-1.5 overflow-x-auto pb-1 max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-neutral-150 border-neutral-250 text-neutral-900 dark:bg-neutral-900 dark:border-neutral-800 dark:text-white font-bold'
                    : 'border-neutral-100 text-neutral-400 dark:border-neutral-900 dark:text-neutral-500 hover:text-neutral-750 dark:hover:text-neutral-350'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sorting */}
          <div className="flex items-center space-x-2 text-xs self-end">
            <span className="text-neutral-450 dark:text-neutral-550 flex items-center font-medium">
              <SlidersHorizontal className="h-3.5 w-3.5 mr-1" /> Sort by:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-neutral-50 dark:bg-neutral-900 border border-neutral-155 dark:border-neutral-855 text-xs font-semibold px-2 py-1 rounded-md text-neutral-750 dark:text-neutral-350 focus:outline-none cursor-pointer"
            >
              <option value="rate_desc">Interest Rate (High to Low)</option>
              <option value="rate_asc">Interest Rate (Low to High)</option>
              <option value="maturity_desc">Maturity Amount (High to Low)</option>
              <option value="min_deposit_asc">Minimum Installment (Low to High)</option>
              <option value="safety_desc">Safety Score (Highest First)</option>
              <option value="name_asc">Bank Name (A-Z)</option>
            </select>
          </div>
        </div>

        {/* COMPARISON LIST */}
        <div className="space-y-4">
          
          {/* Desktop Table Header */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 bg-neutral-50 dark:bg-neutral-900/60 rounded-xl border border-neutral-100 dark:border-neutral-900 text-left text-xs font-bold text-neutral-400 uppercase tracking-wider">
            <div className="col-span-4">Bank Provider</div>
            <div className="col-span-2">Interest Rate</div>
            <div className="col-span-2">Total Invested</div>
            <div className="col-span-2">Estimated Maturity</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Listings */}
          <div className="space-y-3">
            {sortedBanks.length > 0 ? (
              sortedBanks.map(({ bank, rate, maturityAmount, totalPrincipal, interestEarned }) => {
                const isSelected = selectedForCompare.includes(bank.id);
                const isInstallmentValid = installment >= bank.minDepositRD;

                return (
                  <Card 
                    key={bank.id}
                    className={`overflow-hidden hover:border-neutral-300 dark:hover:border-neutral-805 transition-all duration-200 text-left ${
                      isSelected ? 'border-neutral-400 dark:border-neutral-600 bg-neutral-50/20 dark:bg-neutral-950/10' : ''
                    }`}
                  >
                    <div className="p-5 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      
                      {/* Bank Details */}
                      <div className="col-span-1 md:col-span-4 flex items-center space-x-4">
                        <div 
                          className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-extrabold text-sm shrink-0 shadow-sm"
                          style={{ backgroundColor: bank.color }}
                        >
                          {bank.logo}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-bold text-neutral-900 dark:text-white text-sm sm:text-base leading-tight">
                              {bank.name}
                            </h3>
                            <Badge variant="secondary" className="px-1.5 py-0 text-[10px] uppercase font-bold shrink-0">
                              {bank.category}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-2 mt-1.5 text-xs text-neutral-450 dark:text-neutral-500 font-medium">
                            <span className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded text-[10px] font-bold">
                              CRISIL {bank.rating.split(' ')[0]}
                            </span>
                            <span>&bull;</span>
                            <span>Min: ₹{bank.minDepositRD.toLocaleString('en-IN')}/mo</span>
                          </div>
                        </div>
                      </div>

                      {/* Interest Rate */}
                      <div className="col-span-1 md:col-span-2 border-t md:border-t-0 pt-3 md:pt-0 border-neutral-50 dark:border-neutral-900/50 flex md:block justify-between items-center">
                        <span className="text-xs text-neutral-400 dark:text-neutral-550 font-semibold md:hidden">Interest Rate:</span>
                        <div>
                          <p className="text-base sm:text-lg font-extrabold text-neutral-900 dark:text-white leading-tight">
                            {rate.toFixed(2)}% <span className="text-[10px] text-neutral-450 font-normal">p.a.</span>
                          </p>
                          <p className="text-[10px] text-neutral-400 dark:text-neutral-550 font-semibold mt-0.5">
                            Quarterly compounding
                          </p>
                        </div>
                      </div>

                      {/* Total Invested */}
                      <div className="col-span-1 md:col-span-2 flex md:block justify-between items-center">
                        <span className="text-xs text-neutral-400 dark:text-neutral-555 font-semibold md:hidden">Total Invested:</span>
                        <div>
                          <p className="text-base sm:text-lg font-bold text-neutral-700 dark:text-neutral-300 leading-tight">
                            ₹{totalPrincipal.toLocaleString('en-IN')}
                          </p>
                          <p className="text-[10px] text-neutral-400 dark:text-neutral-500 font-medium mt-0.5">
                            ₹{installment.toLocaleString('en-IN')} &times; {tenure} months
                          </p>
                        </div>
                      </div>

                      {/* Estimated Maturity Amount */}
                      <div className="col-span-1 md:col-span-2 flex md:block justify-between items-center pb-3 md:pb-0">
                        <span className="text-xs text-neutral-400 dark:text-neutral-550 font-semibold md:hidden">Estimated Maturity:</span>
                        <div>
                          <p className="text-base sm:text-lg font-extrabold text-neutral-905 dark:text-white leading-tight">
                            ₹{maturityAmount.toLocaleString('en-IN')}
                          </p>
                          <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">
                            +₹{interestEarned.toLocaleString('en-IN')} Interest
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="col-span-1 md:col-span-2 border-t md:border-t-0 pt-4 md:pt-0 border-neutral-100 dark:border-neutral-900 flex md:justify-end items-center space-x-3.5">
                        {/* Compare Button */}
                        <button
                          onClick={() => handleToggleCompare(bank.id)}
                          className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-neutral-900 border-neutral-900 text-white dark:bg-neutral-100 dark:border-neutral-100 dark:text-neutral-950 font-bold'
                              : 'border-neutral-200 text-neutral-500 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 mr-0.5 shrink-0" />}
                          <span>{isSelected ? 'Selected' : 'Compare'}</span>
                        </button>

                        {/* Details CTA */}
                        <Link to={`/product/${bank.id}?type=RD&amount=${installment}&tenure=${tenure}&senior=${isSenior}`} className="flex-1 md:flex-initial">
                          <Button size="sm" className="w-full md:w-auto" disabled={!isInstallmentValid}>
                            Details
                          </Button>
                        </Link>
                      </div>

                    </div>

                    {/* Minimum RD installment validation warning */}
                    {!isInstallmentValid && (
                      <div className="px-5 py-2.5 bg-rose-50 dark:bg-rose-950/20 text-rose-750 dark:text-rose-400 border-t border-rose-100 dark:border-rose-900/40 flex items-center space-x-2 text-[11px] font-semibold">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>
                          Installment amount is lower than the minimum monthly deposit requirement of ₹{bank.minDepositRD.toLocaleString('en-IN')} for this bank RD.
                        </span>
                      </div>
                    )}
                  </Card>
                );
              })
            ) : (
              <div className="text-center py-12 text-neutral-400 dark:text-neutral-500">
                No banks match the selected category.
              </div>
            )}
          </div>
        </div>

        {/* FLOATING COMPARE TRAY */}
        {selectedForCompare.length > 0 && (
          <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-30 bg-neutral-950 dark:bg-neutral-50 text-white dark:text-neutral-950 border border-neutral-850 dark:border-neutral-200 px-6 py-4 rounded-2xl shadow-2xl flex flex-col sm:flex-row items-center gap-4 w-[92%] max-w-2xl justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-2.5">
                {selectedForCompare.map((bankId) => {
                  const b = mockBanks.find(x => x.id === bankId);
                  if (!b) return null;
                  return (
                    <div 
                      key={bankId}
                      className="h-8 w-8 rounded-full border-2 border-neutral-950 dark:border-white flex items-center justify-center text-[10px] font-extrabold text-white"
                      style={{ backgroundColor: b.color }}
                      title={b.name}
                    >
                      {b.logo}
                    </div>
                  );
                })}
              </div>
              <div>
                <p className="text-xs font-bold leading-none">{selectedForCompare.length} of 3 selected</p>
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 font-semibold mt-1">Comparing {tenure}-month RD deposits</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto">
              <button
                onClick={() => setSelectedForCompare([])}
                className="text-xs font-bold text-neutral-400 hover:text-white dark:hover:text-black transition-colors px-3 py-2 cursor-pointer"
              >
                Clear All
              </button>
              <Button
                variant={theme === 'dark' ? 'secondary' : 'primary'}
                size="sm"
                className="w-full sm:w-auto"
                disabled={selectedForCompare.length < 2}
                onClick={() => setIsCompareDrawerOpen(true)}
              >
                Compare Now
              </Button>
            </div>
          </div>
        )}

        {/* COMPARE SIDE-BY-SIDE MODAL / DRAWER */}
        <Drawer
          isOpen={isCompareDrawerOpen}
          onClose={() => setIsCompareDrawerOpen(false)}
          title="RD Side-by-Side Comparison"
          description={`Comparing ${tenure} months tenure at ₹${installment.toLocaleString('en-IN')}/month`}
        >
          <div className="space-y-6 pt-4">
            <div className="grid grid-cols-3 gap-3 border-b border-neutral-100 dark:border-neutral-900 pb-6 text-center">
              {compareBanks.map(({ bank, rate, totalPrincipal, interestEarned, maturityAmount }) => (
                <div key={bank.id} className="space-y-4">
                  <div className="flex flex-col items-center">
                    <div 
                      className="h-10 w-10 rounded-xl flex items-center justify-center text-white font-extrabold text-base shadow-md mb-2"
                      style={{ backgroundColor: bank.color }}
                    >
                      {bank.logo}
                    </div>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-white line-clamp-1">{bank.name}</h4>
                    <p className="text-[9px] text-neutral-450 dark:text-neutral-500 font-semibold uppercase tracking-wider mt-0.5">{bank.category}</p>
                  </div>

                  <div className="space-y-3.5 bg-neutral-50 dark:bg-neutral-900/50 p-3.5 rounded-xl border border-neutral-100 dark:border-neutral-850 text-left">
                    <div>
                      <p className="text-[9px] font-bold text-neutral-400 uppercase">Rate</p>
                      <p className="text-sm font-extrabold text-neutral-900 dark:text-white mt-0.5">{rate.toFixed(2)}% p.a.</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-neutral-400 uppercase">Invested Sum</p>
                      <p className="text-sm font-semibold text-neutral-805 dark:text-neutral-350 mt-0.5">₹{totalPrincipal ? totalPrincipal.toLocaleString('en-IN') : ''}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-neutral-400 uppercase">Maturity Sum</p>
                      <p className="text-sm font-extrabold text-neutral-905 dark:text-white mt-0.5">₹{maturityAmount.toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-neutral-400 uppercase">Interest</p>
                      <p className="text-xs font-bold text-emerald-600 mt-0.5">+₹{interestEarned ? interestEarned.toLocaleString('en-IN') : ''}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-neutral-400 uppercase">Safety Rating</p>
                      <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200 mt-0.5">{bank.rating}</p>
                    </div>
                  </div>

                  <div>
                    <Link 
                      to={`/product/${bank.id}?type=RD&amount=${installment}&tenure=${tenure}&senior=${isSenior}`}
                      onClick={() => setIsCompareDrawerOpen(false)}
                    >
                      <Button size="sm" className="w-full text-xs">
                        Book RD
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center text-[10px] text-neutral-450 dark:text-neutral-500 font-medium">
              * Calculations are based on monthly RD compounding rules under RBI scheduled bank frameworks. All deposits are fully secure.
            </div>
          </div>
        </Drawer>

      </div>
    </PageWrapper>
  );
};
