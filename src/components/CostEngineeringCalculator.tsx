import React, { useState } from 'react';
import { Language, ThemeMode } from '../types';
import {
  Calculator,
  TrendingDown,
  Server,
  Zap,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Send,
  HelpCircle,
  Copy,
  Check,
  Coins,
  Cpu,
  Database,
  HardDrive,
  Network
} from 'lucide-react';

interface CostEngineeringCalculatorProps {
  lang: Language;
  theme: ThemeMode;
  onContactClick: () => void;
  onShowToast?: (msg: string) => void;
}

export const CostEngineeringCalculator: React.FC<CostEngineeringCalculatorProps> = ({
  lang,
  theme,
  onContactClick,
  onShowToast
}) => {
  const [monthlySpendUSD, setMonthlySpendUSD] = useState<number>(12000);
  const [currency, setCurrency] = useState<'USD' | 'IDR'>('IDR');
  const [cloudProvider, setCloudProvider] = useState<string>('azure');
  const [workloadType, setWorkloadType] = useState<string>('k8s');
  const [copied, setCopied] = useState<boolean>(false);

  // Conversion rate USD to IDR
  const USD_TO_IDR = 16000;

  // Estimation calculation
  const savingsPercentage = workloadType === 'legacy' ? 0.28 : workloadType === 'k8s' ? 0.24 : 0.18;
  const estimatedMonthlySavingsUSD = Math.round(monthlySpendUSD * savingsPercentage);
  const estimatedAnnualSavingsUSD = estimatedMonthlySavingsUSD * 12;

  // Formatted values based on currency
  const formatCurrency = (amountUSD: number) => {
    if (currency === 'IDR') {
      const amountIDR = amountUSD * USD_TO_IDR;
      if (amountIDR >= 1_000_000_000) {
        return `Rp ${(amountIDR / 1_000_000_000).toFixed(1)} Miliar`;
      }
      return `Rp ${(amountIDR / 1_000_000).toFixed(0)} Juta`;
    }
    return `$${amountUSD.toLocaleString()}`;
  };

  const handleCopyEstimate = () => {
    const summary = `Ringkasan Estimasi FinOps (Ir. Heri Fauzan, S.T., M.M.)
- Pengeluaran Cloud Bulanan: ${formatCurrency(monthlySpendUSD)}
- Penyedia Cloud: ${cloudProvider.toUpperCase()}
- Tipe Beban Kerja: ${workloadType.toUpperCase()}
- Proyeksi Efisiensi: ${(savingsPercentage * 100).toFixed(0)}%
- Estimasi Hemat per Bulan: ${formatCurrency(estimatedMonthlySavingsUSD)}
- Estimasi Hemat per Tahun: ${formatCurrency(estimatedAnnualSavingsUSD)}
- Fokus: K8s Bin-Packing, Reserved Instances, Infracost CI/CD, Storage Lifecycle.`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    if (onShowToast) {
      onShowToast(lang === 'id' ? 'Ringkasan estimasi FinOps disalin!' : 'FinOps estimate copied!');
    }
  };

  return (
    <section
      id="finops-calculator"
      className={`py-20 md:py-28 transition-colors ${
        theme === 'dark' ? 'bg-slate-900/40 text-slate-100' : 'bg-slate-50/90 text-slate-900'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 mb-3">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>{lang === 'id' ? 'FinOps & Cost Architecture Tool' : 'FinOps & Cost Engineering Tool'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {lang === 'id' ? 'Estimator Optimasi Biaya Cloud' : 'Cloud Cost Optimization Estimator'}
          </h2>
          <p className={`mt-2 text-base ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            {lang === 'id'
              ? 'Simulasikan potensi penghematan 15% - 28% anggaran cloud enterprise Anda melalui arsitektur Kubernetes, resource right-sizing, dan best practice FinOps.'
              : 'Simulate how architectural right-sizing, Kubernetes bin-packing, and FinOps practices can trim 15% - 28% from your enterprise cloud bill.'}
          </p>
        </div>

        {/* Interactive Estimator Card */}
        <div className={`p-6 sm:p-10 rounded-2xl border ${
          theme === 'dark'
            ? 'bg-slate-900/90 border-slate-800 shadow-2xl'
            : 'bg-white border-slate-200 shadow-lg'
        }`}>
          {/* Top Controls: Currency Toggle */}
          <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800/60">
            <div className="flex items-center gap-2">
              <Coins className="w-4 h-4 text-emerald-400" />
              <span className="text-xs sm:text-sm font-semibold">
                {lang === 'id' ? 'Mata Uang Tampilan:' : 'Display Currency:'}
              </span>
            </div>
            <div className={`p-1 rounded-xl border flex items-center ${
              theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}>
              <button
                type="button"
                onClick={() => setCurrency('IDR')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  currency === 'IDR'
                    ? 'bg-emerald-500 text-slate-950 shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                IDR (Rupiah)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-emerald-500 text-slate-950 shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Input Controls (Left Column) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Monthly Spend Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs sm:text-sm font-semibold">
                    {lang === 'id' ? 'Estimasi Pengeluaran Cloud Bulanan' : 'Monthly Cloud Expenditure'}
                  </label>
                  <span className="text-base font-mono font-bold text-cyan-400">
                    {formatCurrency(monthlySpendUSD)} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="100000"
                  step="1000"
                  value={monthlySpendUSD}
                  onChange={(e) => setMonthlySpendUSD(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-2xs text-slate-500 mt-1 font-mono">
                  <span>{formatCurrency(2000)}</span>
                  <span>{formatCurrency(50000)}</span>
                  <span>{formatCurrency(100000)}+</span>
                </div>
              </div>

              {/* Workload Component Breakdown Visualizer */}
              <div className={`p-4 rounded-xl border ${
                theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="text-2xs uppercase tracking-wider font-semibold text-slate-400 mb-2">
                  {lang === 'id' ? 'Distribusi Komponen Cloud (Tipikal)' : 'Typical Cloud Spend Distribution'}
                </div>
                <div className="w-full h-3 rounded-full overflow-hidden flex mb-2">
                  <div className="bg-sky-500 h-full" style={{ width: '45%' }} title="Compute (45%)"></div>
                  <div className="bg-emerald-500 h-full" style={{ width: '25%' }} title="Database (25%)"></div>
                  <div className="bg-indigo-500 h-full" style={{ width: '18%' }} title="Storage (18%)"></div>
                  <div className="bg-amber-500 h-full" style={{ width: '12%' }} title="Networking (12%)"></div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-2xs font-medium text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-sky-500"></span> Compute (45%)
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Database (25%)
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span> Storage (18%)
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span> Network (12%)
                  </span>
                </div>
              </div>

              {/* Cloud Provider Select */}
              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">
                  {lang === 'id' ? 'Penyedia Cloud Utama' : 'Primary Cloud Provider'}
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'azure', label: 'Microsoft Azure' },
                    { id: 'aws', label: 'AWS' },
                    { id: 'hybrid', label: 'Hybrid / Multi-Cloud' }
                  ].map((prov) => (
                    <button
                      key={prov.id}
                      type="button"
                      onClick={() => setCloudProvider(prov.id)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        cloudProvider === prov.id
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                          : theme === 'dark'
                          ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                          : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {prov.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Workload Profile */}
              <div>
                <label className="block text-xs sm:text-sm font-semibold mb-2">
                  {lang === 'id' ? 'Tipe Beban Kerja (Workload Profile)' : 'Workload Profile'}
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'k8s', label: 'Kubernetes / Microservices' },
                    { id: 'legacy', label: 'Monolith / VM Legacy' },
                    { id: 'data', label: 'Data & Analytics' }
                  ].map((workload) => (
                    <button
                      key={workload.id}
                      type="button"
                      onClick={() => setWorkloadType(workload.id)}
                      className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        workloadType === workload.id
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                          : theme === 'dark'
                          ? 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                          : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {workload.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Output Projection (Right Column) */}
            <div className={`lg:col-span-5 p-6 sm:p-7 rounded-2xl border flex flex-col justify-between ${
              theme === 'dark'
                ? 'bg-slate-950/90 border-slate-800 shadow-xl'
                : 'bg-slate-50 border-slate-200 shadow-inner'
            }`}>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>{lang === 'id' ? 'Proyeksi Efisiensi FinOps' : 'FinOps Savings Projection'}</span>
                  </div>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {(savingsPercentage * 100).toFixed(0)}% ROI
                  </span>
                </div>

                <div className="mb-5">
                  <div className="text-2xl sm:text-4xl font-extrabold text-emerald-400">
                    {formatCurrency(estimatedMonthlySavingsUSD)}
                    <span className="text-xs sm:text-sm font-normal text-slate-400"> / bulan</span>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-300 mt-1">
                    ~ {formatCurrency(estimatedAnnualSavingsUSD)} / tahun (Annualized)
                  </div>
                </div>

                <div className="space-y-2.5 text-xs mb-6 border-t border-slate-800/80 pt-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Kubernetes CPU/RAM Bin-Packing Optimization</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Reserved & Savings Plans Recommendations</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Automated Infracost Checks in GitOps CI/CD</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Zero Impact on High-Availability (99.99% SLA)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleCopyEstimate}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    copied
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                      : theme === 'dark'
                      ? 'border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? (lang === 'id' ? 'Ringkasan Disalin!' : 'Estimate Copied!') : (lang === 'id' ? 'Salin Ringkasan Estimasi' : 'Copy Estimate Summary')}</span>
                </button>

                <button
                  id="request-finops-audit-btn"
                  onClick={onContactClick}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors shadow-md shadow-emerald-500/20 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === 'id' ? 'Ajukan Asesmen Arsitektur FinOps' : 'Request FinOps Architecture Audit'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
