import React from 'react';
import { Language, ThemeMode } from '../types';

interface ClientTrustBarProps {
  lang: Language;
  theme: ThemeMode;
}

export const ClientTrustBar: React.FC<ClientTrustBarProps> = ({ lang, theme }) => {
  const clients = [
    {
      name: lang === 'id' ? 'Bank BUMN Tier-1 Terbesar' : 'Tier-1 State-Owned Bank',
      tag: lang === 'id' ? 'Super App Digital Banking Nasional' : 'National Banking Super App',
      highlight: 'Rp 10 Miliar'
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
      highlight: 'High Scale'
    },
    {
      name: lang === 'id' ? 'Bank Swasta Tier-1 Terkemuka' : 'Tier-1 Private Bank',
      tag: lang === 'id' ? 'Enablement AI-SDLC Engineering' : 'AI-SDLC Engineering Workshop',
      highlight: 'AI Enablement'
    },
    {
      name: lang === 'id' ? 'Asuransi Multinasional Global' : 'Global Insurance Enterprise',
      tag: lang === 'id' ? 'Migrasi On-Prem ke AWS Multi-AZ' : 'AWS Multi-AZ Core Insurance',
      highlight: 'Zero Downtime'
    },
    {
      name: lang === 'id' ? 'Kementerian Pemerintah Singapura' : 'Singapore Public Sector',
      tag: lang === 'id' ? 'Automated CMS Content Migration' : 'GovTech Content Migration',
      highlight: 'GovTech'
    },
    {
      name: lang === 'id' ? 'Konglomerasi Energi & Logistik' : 'Energy & Logistics Terminal',
      tag: lang === 'id' ? 'Modernisasi Microservices Azure AKS' : 'AKS Hybrid Modernization',
      highlight: 'Hybrid Cloud'
    }
  ];

  return (
    <section
      aria-label={lang === 'id' ? 'Rekam jejak institusi klien' : 'Enterprise track record'}
      className={`border-y transition-colors duration-200 py-8 sm:py-10 ${
        theme === 'dark'
          ? 'bg-[#0c0f16] border-white/[0.08]'
          : 'bg-white border-slate-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <span
            className={`text-xs font-medium ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            {lang === 'id'
              ? 'Institusi & sektor yang dilayani (nama klien disamarkan sesuai NDA)'
              : 'Enterprise sectors delivered (client names anonymized per NDA)'}
          </span>
          <span
            className={`text-xs font-mono tabular-nums ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {lang === 'id'
              ? 'Nilai portofolio proyek terkelola: > Rp 35 Miliar'
              : 'Managed project value: > Rp 35 Billion'}
          </span>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {clients.map((client, idx) => (
            <div
              key={idx}
              className={`hover-card-surface p-4 rounded-xl border ${
                theme === 'dark'
                  ? 'bg-[#111622]/80 border-white/[0.08] hover:border-white/[0.16]'
                  : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <span
                  className={`text-xs sm:text-sm font-medium tracking-tight truncate ${
                    theme === 'dark' ? 'text-slate-100' : 'text-slate-900'
                  }`}
                >
                  {client.name}
                </span>
                <span
                  className={`text-[11px] font-mono tabular-nums shrink-0 ${
                    theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'
                  }`}
                >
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
    </section>
  );
};
