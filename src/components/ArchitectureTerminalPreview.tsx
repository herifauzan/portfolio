import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Terminal, TrendingDown, ShieldCheck, Check, Copy } from 'lucide-react';
import { Language, ThemeMode } from '../types';

interface ArchitectureTerminalPreviewProps {
  lang: Language;
  theme: ThemeMode;
}

const clusterRows = [
  {
    name: 'tier1-bank-superapp',
    provider: 'Azure AKS',
    topology: 'Multi-Region HA',
    sla: '99.99%'
  },
  {
    name: 'islamic-banking-mesh',
    provider: 'Hybrid Mesh',
    topology: 'Core Banking',
    sla: '99.99%'
  },
  {
    name: 'telecom-analytics-dqm',
    provider: 'K8s Cluster',
    topology: 'Prometheus / Grafana',
    sla: '99.99%'
  }
];

const certHighlights = [
  'Azure DevOps Expert (AZ-400)',
  'Azure Solutions Architect (AZ-305)',
  'Certified Kubernetes Admin (CKA)',
  'GCP Professional Cloud Architect',
  'AWS Solutions Architect (SAA)',
  'Accenture MTA: Tech Architect Associate'
];

export const ArchitectureTerminalPreview: React.FC<ArchitectureTerminalPreviewProps> = ({
  lang,
  theme
}) => {
  const [activeTab, setActiveTab] = useState<'cli' | 'finops' | 'certs'>('cli');
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopySnippet = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const tabs = [
    { id: 'cli' as const, label: 'architecture.sh', icon: Terminal, accent: 'text-cyan-400 border-cyan-400' },
    { id: 'finops' as const, label: 'finops-audit.json', icon: TrendingDown, accent: 'text-emerald-400 border-emerald-400' },
    { id: 'certs' as const, label: '13-certs.lock', icon: ShieldCheck, accent: 'text-slate-100 border-cyan-400' }
  ];

  return (
    <div
      className={`w-full rounded-2xl border overflow-hidden font-mono text-xs ${
        theme === 'dark'
          ? 'bg-[#0b0e14] border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
          : 'bg-[#0f141e] border-slate-800 text-slate-100 shadow-lg'
      }`}
    >
      {/* Window Titlebar */}
      <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#111622] border-b border-white/[0.08] text-slate-400">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600 inline-block" />
          </div>
          <span className="text-[11px] font-medium text-slate-400 ml-1 truncate">
            heri-fauzan@enterprise-mesh
          </span>
        </div>

        <span className="text-[11px] font-medium text-emerald-400 shrink-0">
          multi-cloud
        </span>
      </div>

      {/* Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Architecture telemetry tabs"
        className="flex items-center gap-1 px-3 pt-2 bg-[#111622]/70 border-b border-white/[0.08] overflow-x-auto scrollbar-none"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`pressable relative flex items-center gap-1.5 px-3 py-2 rounded-t-lg text-xs font-medium whitespace-nowrap cursor-pointer border-b-2 transition-colors duration-150 ${
                isActive
                  ? `bg-[#0b0e14] ${tab.accent}`
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Terminal Body with Smooth Crossfade */}
      <div className="p-4 sm:p-5 min-h-[296px] bg-[#0b0e14] text-slate-300 leading-relaxed">
        <AnimatePresence mode="wait" initial={false}>
          {activeTab === 'cli' && (
            <motion.div
              key="cli"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-cyan-400 font-medium truncate">
                  $ kubectl get mesh -n enterprise-system
                </span>
                <button
                  onClick={() => handleCopySnippet('kubectl get mesh -n enterprise-system')}
                  className="pressable p-1.5 rounded-md text-slate-400 hover:text-slate-200 hover:bg-white/[0.06] shrink-0 cursor-pointer"
                  aria-label="Copy kubectl command"
                  title="Copy command"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.75} />
                  ) : (
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                  )}
                </button>
              </div>

              {/* Mobile Stacked Telemetry Rows (< sm) */}
              <div className="sm:hidden space-y-2 bg-[#111622] p-3 rounded-lg border border-white/[0.07]">
                {clusterRows.map((row) => (
                  <div
                    key={row.name}
                    className="pb-2 last:pb-0 border-b last:border-b-0 border-white/[0.06]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-100 font-semibold truncate">{row.name}</span>
                      <span className="text-emerald-400 font-medium tabular-nums shrink-0">{row.sla}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {row.provider} • {row.topology}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop / Tablet Tabular Telemetry Grid (>= sm) */}
              <div className="hidden sm:block bg-[#111622] p-3 rounded-lg border border-white/[0.07] space-y-1.5 tabular-nums">
                <div className="grid grid-cols-12 gap-2 text-[11px] text-slate-500 pb-1 border-b border-white/[0.06]">
                  <span className="col-span-5">Cluster (NDA)</span>
                  <span className="col-span-3">Provider</span>
                  <span className="col-span-3">Topology</span>
                  <span className="col-span-1 text-right">SLA</span>
                </div>
                {clusterRows.map((row) => (
                  <div key={row.name} className="grid grid-cols-12 gap-2 text-xs text-slate-200 items-center">
                    <span className="col-span-5 text-cyan-300 font-medium truncate">{row.name}</span>
                    <span className="col-span-3 text-slate-300 truncate">{row.provider}</span>
                    <span className="col-span-3 text-slate-400 truncate">{row.topology}</span>
                    <span className="col-span-1 text-right text-emerald-400 font-medium">{row.sla}</span>
                  </div>
                ))}
              </div>

              <div className="pt-1 space-y-1">
                <div className="text-cyan-400 font-medium">$ whoami --credentials</div>
                <p className="text-slate-300 text-xs">
                  Role: <span className="text-slate-100 font-medium">Lead Solutions Architect</span> | Multi-Cloud &amp; CKA
                </p>
                <p className="text-slate-400 text-xs">
                  Alumni: <span className="text-slate-200">Institut Teknologi Bandung (ITB)</span> &amp;{' '}
                  <span className="text-slate-200">Universitas Bakrie (M.M.)</span>
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'finops' && (
            <motion.div
              key="finops"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-2.5"
            >
              <div className="text-emerald-400 font-medium">
                // FinOps Cost Engineering Audit Summary
              </div>
              <pre className="text-[11px] sm:text-xs text-slate-300 leading-relaxed bg-[#111622] p-3.5 rounded-lg border border-white/[0.07] overflow-x-auto tabular-nums">
{`{
  "portfolio_managed": "Rp 35+ Billion",
  "monthly_savings": "15% - 28%",
  "annual_avoidance": "$36,000 - $120,000",
  "methods": [
    "Kubernetes Pod Bin-Packing",
    "Reserved Instances & Savings Plans",
    "Spot Node Pools for Batch",
    "Infracost Gates in GitOps CI/CD"
  ],
  "sla_compromised": false
}`}
              </pre>
            </motion.div>
          )}

          {activeTab === 'certs' && (
            <motion.div
              key="certs"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-2.5"
            >
              <div className="text-cyan-400 font-medium">
                # 13 Global Cloud &amp; Architecture Certifications
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {certHighlights.map((cert) => (
                  <div
                    key={cert}
                    className="flex items-center gap-2 text-slate-200 bg-[#111622] px-3 py-2 rounded-lg border border-white/[0.07]"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" strokeWidth={1.75} />
                    <span className="truncate">{cert}</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-400 pt-1">
                + 7 credentials across Azure (AZ-104, AZ-900, AI-900, DP-900, SC-900), Alibaba Cloud &amp; GCP-CDL.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Terminal Footer */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#111622] border-t border-white/[0.08] text-[11px] text-slate-400">
        <span>
          {lang === 'id' ? 'Pilih tab di atas untuk inspeksi' : 'Select tabs above to inspect'}
        </span>
        <span className="text-slate-300 font-medium">Ir. Heri Fauzan, S.T., M.M.</span>
      </div>
    </div>
  );
};
