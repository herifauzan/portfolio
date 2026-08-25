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
  HelpCircle
} from 'lucide-react';

interface CostEngineeringCalculatorProps {
  lang: Language;
  theme: ThemeMode;
  onContactClick: () => void;
}

export const CostEngineeringCalculator: React.FC<CostEngineeringCalculatorProps> = ({
  lang,
  theme,
  onContactClick
}) => {
  const [monthlySpendUSD, setMonthlySpendUSD] = useState<number>(10000);
  const [cloudProvider, setCloudProvider] = useState<string>('azure');
  const [workloadType, setWorkloadType] = useState<string>('k8s');
  const [hasDevOpsAutomation, setHasDevOpsAutomation] = useState<boolean>(true);

  // Estimation calculation
  const savingsPercentage = workloadType === 'legacy' ? 0.28 : workloadType === 'k8s' ? 0.22 : 0.18;
  const estimatedMonthlySavings = Math.round(monthlySpendUSD * savingsPercentage);
  const estimatedAnnualSavings = estimatedMonthlySavings * 12;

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
            <span>{lang === 'id' ? 'Keahlian FinOps & Cost Engineering' : 'FinOps & Cost Engineering Tool'}</span>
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Input Controls (Left Column) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Monthly Spend Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs sm:text-sm font-semibold">
                    {lang === 'id' ? 'Estimasi Pengeluaran Cloud Bulanan ($ USD)' : 'Monthly Cloud Expenditure ($ USD)'}
                  </label>
                  <span className="text-base font-mono font-bold text-cyan-500">
                    ${monthlySpendUSD.toLocaleString()} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="100000"
                  step="1000"
                  value={monthlySpendUSD}
                  onChange={(e) => setMonthlySpendUSD(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1 font-mono">
                  <span>$2,000</span>
                  <span>$50,000</span>
                  <span>$100,000+</span>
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
                    { id: 'hybrid', label: 'Hybrid / Multi' }
                  ].map((prov) => (
                    <button
                      key={prov.id}
                      type="button"
                      onClick={() => setCloudProvider(prov.id)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        cloudProvider === prov.id
                          ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold'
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
                          ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold'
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
            <div className={`lg:col-span-5 p-6 rounded-2xl border flex flex-col justify-between ${
              theme === 'dark'
                ? 'bg-slate-950/90 border-slate-800'
                : 'bg-slate-50 border-slate-200 shadow-inner'
            }`}>
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-500 uppercase tracking-wider mb-3">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{lang === 'id' ? 'Proyeksi Penghematan' : 'Savings Projection'}</span>
                </div>

                <div className="mb-4">
                  <div className="text-3xl sm:text-4xl font-extrabold text-emerald-500 dark:text-emerald-400">
                    ${estimatedMonthlySavings.toLocaleString()}
                    <span className="text-sm font-normal text-slate-400"> / bulan</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-300 mt-1">
                    ~ ${(estimatedAnnualSavings).toLocaleString()} / tahun (Annualized)
                  </div>
                </div>

                <div className="space-y-2 text-xs mb-6 border-t border-slate-800/80 pt-4">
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
                    <span>Storage Lifecycle & Network Egress Tuning</span>
                  </div>
                </div>
              </div>

              <button
                id="request-finops-audit-btn"
                onClick={onContactClick}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors shadow-md shadow-emerald-500/20 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{lang === 'id' ? 'Ajukan Konsultasi Arsitektur' : 'Request Architecture Audit'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
