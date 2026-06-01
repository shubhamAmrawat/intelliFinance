import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-100 dark:border-neutral-900 bg-white dark:bg-neutral-950/40 py-12 mt-auto transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Legal Disclaimer */}
          <div className="space-y-4 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-950 dark:bg-neutral-100 text-white dark:text-neutral-950">
                <TrendingUp className="h-4 w-4" />
              </div>
              <span className="text-sm font-bold tracking-tight text-neutral-900 dark:text-white">
                IntelliFinance
              </span>
            </Link>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm leading-relaxed">
              India's first smart aggregator for Fixed and Recurring Deposits. We help you compare rates, optimize yields, and manage maturities with modern financial tools.
            </p>
            <div className="flex items-center space-x-2 text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-lg p-2.5 max-w-sm">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>
                All partner banks are RBI-regulated. Deposits up to ₹5,00,000 are 100% insured by the Deposit Insurance and Credit Guarantee Corporation (DICGC).
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold text-neutral-900 dark:text-neutral-50 uppercase tracking-wider mb-4">
              Products
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/compare-fd" className="text-xs text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-250 transition-colors">
                  Fixed Deposits (FD)
                </Link>
              </li>
              <li>
                <Link to="/compare-rd" className="text-xs text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-250 transition-colors">
                  Recurring Deposits (RD)
                </Link>
              </li>
              <li>
                <Link to="/calculators" className="text-xs text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-250 transition-colors">
                  FD/RD Calculators
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-xs text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-250 transition-colors">
                  User Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / Mock Metadata */}
          <div>
            <h4 className="text-xs font-semibold text-neutral-900 dark:text-neutral-50 uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <span className="text-xs text-neutral-400 dark:text-neutral-500">About Us</span>
              </li>
              <li>
                <span className="text-xs text-neutral-400 dark:text-neutral-500">Security Pillars</span>
              </li>
              <li>
                <span className="text-xs text-neutral-400 dark:text-neutral-500">Privacy Policy</span>
              </li>
              <li>
                <span className="text-xs text-neutral-400 dark:text-neutral-500">Contact Support</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-100 dark:border-neutral-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-400 dark:text-neutral-500">
          <span>&copy; {currentYear} IntelliFinance Technologies Pvt. Ltd. All rights reserved.</span>
          <span className="mt-2 sm:mt-0">Aggregator License &bull; Made with pride in India</span>
        </div>
      </div>
    </footer>
  );
};
