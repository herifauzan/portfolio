import React, { useState } from 'react';
import { Language, ThemeMode } from '../types';
import {
  CheckCircle2,
  Send,
  Copy,
  Check,
  Coins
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

  const USD_TO_IDR = 16000;

  const savingsPercentage = workloadType === 'legacy' ? 0.28 : workloadType === 'k8s' ? 0.24 : 0.18;
  const estimatedMonthlySavingsUSD = Math.round(monthlySpendUSD * savingsPercentage);
  const estimatedAnnualSavingsUSD = estimatedMonthlySavingsUSD * 12;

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
    setTimeout(() => setCopied(false), 1800);
    if (onShowToast) {
      onShowToast(lang === 'id' ? 'Ringkasan estimasi FinOps disalin' : 'FinOps estimate copied');
    }
  };

  return (
    <section
      id="finops-calculator"
      className={`section-py transition-colors duration-200 ${
        theme === 'dark' ? 'bg-[#0c0f16] text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <h2 className="text-fluid-section font-semibold">
            {lang === 'id' ? 'Estimator Optimasi Biaya Cloud' : 'Cloud Cost Optimization Estimator'}
          </h2>
          <p className={`mt-2 text-sm sm:text-base max-w-2xl ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            {lang === 'id'
              ? 'Simulasikan potensi efisiensi 15% hingga 28% anggaran cloud melalui Kubernetes right-sizing dan FinOps governance.'
              : 'Simulate 15% to 28% cloud spend reduction via Kubernetes right-sizing and FinOps governance.'}
          </p>
        </div>

        {/* Interactive Estimator Ledger */}
        <div
          className={`p-5 sm:p-8 rounded-2xl border ${
            theme === 'dark'
              ? 'bg-[#0e121a] border-white/[0.08]'
              : 'bg-slate-50/60 border-slate-200'
          }`}
        >
          {/* Currency Bar */}
          <div
            className={`flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b ${
              theme === 'dark' ? 'border-white/[0.08]' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <Coins className="w-4 h-4 text-slate-400" strokeWidth={1.75} />
              <span className="text-xs sm:text-sm font-medium">
                {lang === 'id' ? 'Mata uang' : 'Display currency'}
              </span>
            </div>
            <div
              className={`p-1 rounded-lg border flex items-center ${
                theme === 'dark' ? 'bg-[#090b10] border-white/[0.08]' : 'bg-white border-slate-200'
              }`}
            >
              <button
                type="button"
                onClick={() => setCurrency('IDR')}
                className={`pressable min-h-[36px] px-3 rounded-md text-xs font-medium cursor-pointer ${
                  currency === 'IDR'
                    ? theme === 'dark'
                      ? 'bg-cyan-400 text-slate-950 font-semibold'
                      : 'bg-slate-900 text-white font-semibold'
                    : theme === 'dark'
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                IDR (Rupiah)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`pressable min-h-[36px] px-3 rounded-md text-xs font-medium cursor-pointer ${
                  currency === 'USD'
                    ? theme === 'dark'
                      ? 'bg-cyan-400 text-slate-950 font-semibold'
                      : 'bg-slate-900 text-white font-semibold'
                    : theme === 'dark'
                    ? 'text-slate-400 hover:text-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Input Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex flex-wrap justify-between items-baseline gap-2 mb-2.5">
                  <label htmlFor="cloud-spend-slider" className="text-xs sm:text-sm font-medium">
                    {lang === 'id' ? 'Pengeluaran cloud bulanan' : 'Monthly cloud expenditure'}
                  </label>
                  <span className="text-base sm:text-lg font-mono font-semibold tabular-nums text-cyan-500">
                    {formatCurrency(monthlySpendUSD)} / {lang === 'id' ? 'bln' : 'mo'}
                  </span>
                </div>
                <input
                  id="cloud-spend-slider"
                  type="range"
                  min="2000"
                  max="100000"
                  step="1000"
                  value={monthlySpendUSD}
                  onChange={(e) => setMonthlySpendUSD(Number(e.target.value))}
                  className="w-full h-2 bg-slate-300 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1.5 font-mono tabular-nums">
                  <span>{formatCurrency(2000)}</span>
                  <span>{formatCurrency(50000)}</span>
                  <span>{formatCurrency(100000)}+</span>
                </div>
              </div>

              {/* Typical Spend Composition (One Lead Accent + Neutral Ramp) */}
              <div
                className={`p-4 rounded-xl border ${
                  theme === 'dark' ? 'bg-[#090b10] border-white/[0.08]' : 'bg-white border-slate-200'
                }`}
              >
                <div className="text-xs font-medium text-slate-400 mb-2.5">
                  {lang === 'id' ? 'Distribusi komponen infrastruktur tipikal' : 'Typical infrastructure spend distribution'}
                </div>
                <div className="w-full h-2.5 rounded-full overflow-hidden flex gap-0.5 mb-3">
                  <div className="bg-cyan-500 h-full" style={{ width: '45%' }} title="Compute 45%" />
                  <div className="bg-slate-400 dark:bg-slate-500 h-full" style={{ width: '25%' }} title="Database 25%" />
                  <div className="bg-slate-300 dark:bg-slate-600 h-full" style={{ width: '18%' }} title="Storage 18%" />
                  <div className="bg-slate-200 dark:bg-slate-700 h-full" style={{ width: '12%' }} title="Network 12%" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono tabular-nums text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-500 shrink-0" />
                    <span>Compute 45%</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0" />
                    <span>DB 25%</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600 shrink-0" />
                    <span>Storage 18%</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-slate-700 shrink-0" />
                    <span>Net 12%</span>
                  </span>
                </div>
              </div>

              {/* Cloud Provider Select (Responsive 1-col mobile, 3-col sm+) */}
              <div>
                <div className="text-xs sm:text-sm font-medium mb-2">
                  {lang === 'id' ? 'Penyedia cloud utama' : 'Primary cloud provider'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'azure', label: 'Microsoft Azure' },
                    { id: 'aws', label: 'AWS' },
                    { id: 'hybrid', label: 'Hybrid / Multi-Cloud' }
                  ].map((prov) => (
                    <button
                      key={prov.id}
                      type="button"
                      onClick={() => setCloudProvider(prov.id)}
                      className={`pressable min-h-[44px] px-3 rounded-lg text-xs font-medium border cursor-pointer ${
                        cloudProvider === prov.id
                          ? theme === 'dark'
                            ? 'bg-cyan-400 text-slate-950 border-cyan-400 font-semibold'
                            : 'bg-slate-900 text-white border-slate-900 font-semibold'
                          : theme === 'dark'
                          ? 'bg-[#090b10] border-white/[0.08] text-slate-300 hover:bg-slate-800/80'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {prov.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Workload Profile (Responsive 1-col mobile, 3-col sm+) */}
              <div>
                <div className="text-xs sm:text-sm font-medium mb-2">
                  {lang === 'id' ? 'Tipe beban kerja' : 'Workload profile'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'k8s', label: 'Kubernetes / Microservices' },
                    { id: 'legacy', label: 'Monolith / VM Legacy' },
                    { id: 'data', label: 'Data & Analytics' }
                  ].map((workload) => (
                    <button
                      key={workload.id}
                      type="button"
                      onClick={() => setWorkloadType(workload.id)}
                      className={`pressable min-h-[44px] px-3 rounded-lg text-xs font-medium border cursor-pointer ${
                        workloadType === workload.id
                          ? theme === 'dark'
                            ? 'bg-cyan-400 text-slate-950 border-cyan-400 font-semibold'
                            : 'bg-slate-900 text-white border-slate-900 font-semibold'
                          : theme === 'dark'
                          ? 'bg-[#090b10] border-white/[0.08] text-slate-300 hover:bg-slate-800/80'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {workload.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Output Projection */}
            <div
              className={`lg:col-span-5 p-5 sm:p-6 rounded-xl border flex flex-col justify-between ${
                theme === 'dark'
                  ? 'bg-[#090b10] border-white/[0.08]'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-medium text-slate-400">
                    {lang === 'id' ? 'Proyeksi penghematan' : 'Projected savings'}
                  </span>
                  <span className="text-xs font-mono font-semibold tabular-nums text-emerald-500">
                    {(savingsPercentage * 100).toFixed(0)}% efficiency
                  </span>
                </div>

                <div className="mb-5">
                  <div className="text-2xl sm:text-3xl font-semibold tabular-nums text-emerald-500">
                    {formatCurrency(estimatedMonthlySavingsUSD)}
                    <span className="text-xs sm:text-sm font-normal text-slate-400">
                      {' '}/ {lang === 'id' ? 'bulan' : 'month'}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-mono tabular-nums text-slate-400 mt-1">
                    {formatCurrency(estimatedAnnualSavingsUSD)} / {lang === 'id' ? 'tahun' : 'year'}
                  </div>
                </div>

                <div
                  className={`space-y-2.5 text-xs mb-6 border-t pt-4 ${
                    theme === 'dark' ? 'border-white/[0.08]' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" strokeWidth={1.75} />
                    <span>Kubernetes CPU &amp; RAM bin-packing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" strokeWidth={1.75} />
                    <span>Reserved Instances &amp; Savings Plans</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" strokeWidth={1.75} />
                    <span>Infracost checks in GitOps CI/CD</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" strokeWidth={1.75} />
                    <span>Zero compromise on 99.99% SLA</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleCopyEstimate}
                  className={`pressable w-full flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg text-xs font-medium border cursor-pointer ${
                    copied
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-500'
                      : theme === 'dark'
                      ? 'border-white/[0.1] bg-slate-900 text-slate-200 hover:bg-slate-800'
                      : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" strokeWidth={1.75} /> : <Copy className="w-4 h-4" strokeWidth={1.75} />}
                  <span>
                    {copied
                      ? lang === 'id'
                        ? 'Ringkasan disalin'
                        : 'Summary copied'
                      : lang === 'id'
                      ? 'Salin ringkasan estimasi'
                      : 'Copy estimate summary'}
                  </span>
                </button>

                <button
                  id="request-finops-audit-btn"
                  onClick={onContactClick}
                  className={`pressable w-full flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  <Send className="w-4 h-4" strokeWidth={1.75} />
                  <span>{lang === 'id' ? 'Ajukan asesmen FinOps' : 'Request FinOps audit'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
