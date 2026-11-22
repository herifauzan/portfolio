import React from 'react';
import { Building2, ShieldCheck, CheckCircle2, Award, TrendingUp } from 'lucide-react';
import { Language, ThemeMode } from '../types';

interface ClientTrustBarProps {
  lang: Language;
  theme: ThemeMode;
}

export const ClientTrustBar: React.FC<ClientTrustBarProps> = ({ lang, theme }) => {
  const clients = [
    {
      name: lang === 'id' ? 'Bank BUMN Tier-1 Terbesar' : 'Tier-1 State-Owned Bank',
      tag: lang === 'id' ? 'Super App Digital Banking Nasional' : 'Tier-1 Banking Super App',
      highlight: 'Rp 10 Miliar Proyek'
    },
    {
      name: lang === 'id' ? 'Bank Syariah Terbesar Indonesia' : 'Largest Islamic Bank',
      tag: lang === 'id' ? 'Restrukturisasi Post-Merger IT' : 'Post-Merger IT Consolidation',
      highlight: 'Core Banking'
    },
    {
      name: lang === 'id' ? 'Operator Telekomunikasi Terbesar' : 'Tier-1 National Telco',
      tag: lang === 'id' ? 'Klaster Kubernetes & Observabilitas DQM' : 'Kubernetes & CI/CD Telemetry',
      highlight: 'K8s Cluster'
    },
    {
      name: lang === 'id' ? 'BUMN Energi & Bahan Bakar' : 'National Energy Enterprise',
      tag: lang === 'id' ? 'Asesmen Arsitektur Distribusi Subsidi' : 'National Subsidy Platform',
      highlight: 'High Concurrency'
    },
    {
      name: lang === 'id' ? 'Bank Swasta Tier-1 Terkemuka' : 'Tier-1 Private Bank',
      tag: lang === 'id' ? 'Enablement AI-SDLC Engineering' : 'AI-SDLC Banking Workshop',
      highlight: 'AI Integration'
    },
    {
      name: lang === 'id' ? 'Asuransi Multinasional Global' : 'Global Insurance Enterprise',
      tag: lang === 'id' ? 'Migrasi Kritis On-Prem ke AWS Multi-AZ' : 'AWS Cloud Core Insurance',
      highlight: 'Zero Downtime'
    },
    {
      name: lang === 'id' ? 'Kementerian Pemerintah Singapura' : 'Singapore Public Sector',
      tag: lang === 'id' ? 'Automated CMS Content Migration' : 'GovTech Content Engine',
      highlight: 'GovTech'
    },
    {
      name: lang === 'id' ? 'Konglomerasi Energi & Logistik' : 'Energy & Logistics Terminal',
      tag: lang === 'id' ? 'Modernisasi Microservices Azure AKS' : 'AKS Hybrid Cloud Modernization',
      highlight: 'Hybrid Cloud'
    }
  ];

  return (
    <div
      className={`border-y transition-colors py-8 sm:py-10 ${
        theme === 'dark'
          ? 'bg-slate-950/80 border-slate-800/80'
          : 'bg-slate-50 border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bar Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-cyan-400"></span>
            <span className="text-xs uppercase tracking-wider font-bold text-cyan-500 dark:text-cyan-400">
              {lang === 'id' ? 'Portofolio Klien & Institusi Terpercaya (Disamarkan Sesuai NDA)' : 'Trusted by Tier-1 Enterprises & Institutions (Anonymized per NDA)'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>
              {lang === 'id'
                ? 'Total Portofolio Proyek Terkelola: > Rp 35 Miliar'
                : 'Over Rp 35 Billion in Enterprise Project Architectures Delivered'}
            </span>
          </div>
        </div>

        {/* Clients Marquee / Badges Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {clients.map((client, idx) => (
            <div
              key={idx}
              className={`p-3.5 sm:p-4 rounded-xl border transition-all duration-200 group ${
                theme === 'dark'
                  ? 'bg-slate-900/50 border-slate-800 hover:border-cyan-500/40 hover:bg-slate-900/80'
                  : 'bg-white border-slate-200/90 hover:border-cyan-500/50 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <span className={`text-xs sm:text-sm font-bold tracking-tight truncate group-hover:text-cyan-400 transition-colors ${
                  theme === 'dark' ? 'text-slate-100' : 'text-slate-900'
                }`}>
                  {client.name}
                </span>
                <span className="text-2xs font-mono font-semibold px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-500 shrink-0">
                  {client.highlight}
                </span>
              </div>
              <p className={`text-xs truncate ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                {client.tag}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
