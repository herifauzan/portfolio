import React, { useState } from 'react';
import { Terminal, ShieldCheck, TrendingDown, Cpu, Server, Check, Copy } from 'lucide-react';
import { Language, ThemeMode } from '../types';

interface ArchitectureTerminalPreviewProps {
  lang: Language;
  theme: ThemeMode;
}

export const ArchitectureTerminalPreview: React.FC<ArchitectureTerminalPreviewProps> = ({
  lang,
  theme
}) => {
  const [activeTab, setActiveTab] = useState<'cli' | 'finops' | 'certs'>('cli');
  const [copied, setCopied] = useState(false);

  const handleCopySnippet = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`w-full rounded-2xl border shadow-2xl overflow-hidden transition-all duration-300 font-mono text-xs ${
        theme === 'dark'
          ? 'bg-slate-950/95 border-slate-800 shadow-cyan-950/20'
          : 'bg-slate-900 border-slate-800 text-slate-100 shadow-xl'
      }`}
    >
      {/* Window Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 text-slate-400">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
          </div>
          <span className="text-2xs font-semibold tracking-wider text-slate-400 ml-2">
            heri-fauzan@enterprise-mesh:~
          </span>
        </div>

        {/* Live Cluster Status Indicator */}
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>MULTI-CLOUD LIVE</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1 px-3 pt-2 bg-slate-900/60 border-b border-slate-800/80">
        <button
          onClick={() => setActiveTab('cli')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-t-lg text-2xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'cli'
              ? 'bg-slate-950 text-cyan-400 border-t-2 border-cyan-400'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>architecture.sh</span>
        </button>

        <button
          onClick={() => setActiveTab('finops')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-t-lg text-2xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'finops'
              ? 'bg-slate-950 text-emerald-400 border-t-2 border-emerald-400'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <TrendingDown className="w-3.5 h-3.5" />
          <span>finops-audit.json</span>
        </button>

        <button
          onClick={() => setActiveTab('certs')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-t-lg text-2xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'certs'
              ? 'bg-slate-950 text-sky-400 border-t-2 border-sky-400'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>13-certs.lock</span>
        </button>
      </div>

      {/* Terminal Body */}
      <div className="p-4 sm:p-5 min-h-[300px] bg-slate-950 text-slate-300 leading-relaxed overflow-x-auto">
        {activeTab === 'cli' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-cyan-400 font-semibold">$ kubectl get mesh -n enterprise-system</span>
              <button
                onClick={() => handleCopySnippet("kubectl get mesh -n enterprise-system")}
                className="text-slate-500 hover:text-slate-300 transition-colors"
                title="Copy command"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="text-slate-400 space-y-1 bg-slate-900/50 p-2.5 rounded-lg border border-slate-800">
              <div className="text-slate-500 flex justify-between">
                <span>CLUSTER (ANONYMIZED)</span>
                <span>PROVIDER</span>
                <span>TOPOLOGY</span>
                <span>SLA</span>
              </div>
              <div className="text-slate-200 flex justify-between">
                <span className="text-cyan-300 font-bold">tier1-bank-superapp</span>
                <span>Azure AKS</span>
                <span>Multi-Region HA</span>
                <span className="text-emerald-400 font-bold">99.99%</span>
              </div>
              <div className="text-slate-200 flex justify-between">
                <span className="text-cyan-300 font-bold">islamic-banking-mesh</span>
                <span>Hybrid Mesh</span>
                <span>Core Banking</span>
                <span className="text-emerald-400 font-bold">99.99%</span>
              </div>
              <div className="text-slate-200 flex justify-between">
                <span className="text-cyan-300 font-bold">telecom-analytics-dqm</span>
                <span>K8s Cluster</span>
                <span>Prometheus/Grafana</span>
                <span className="text-emerald-400 font-bold">99.99%</span>
              </div>
            </div>

            <div className="pt-1">
              <span className="text-cyan-400 font-semibold">$ az account show --output tsv</span>
              <p className="text-slate-400 mt-1">
                Role: <span className="text-cyan-300 font-semibold">Lead Solutions Architect (Expert)</span> | TOGAF 9.2 Certified
              </p>
              <p className="text-slate-400">
                Alumni: <span className="text-indigo-300 font-semibold">Institut Teknologi Bandung (ITB)</span> & <span className="text-indigo-300 font-semibold">Binus Business School (M.M.)</span>
              </p>
            </div>

            <div className="pt-2 flex items-center gap-2 text-2xs text-slate-400">
              <span className="animate-pulse text-cyan-400">●</span>
              <span>DevSecOps, GitOps CI/CD & Multi-Cloud Governance verified.</span>
            </div>
          </div>
        )}

        {activeTab === 'finops' && (
          <div className="space-y-2">
            <span className="text-emerald-400 font-semibold">// FinOps Cost Engineering Real Impact</span>
            <pre className="text-2xs text-slate-300 leading-normal bg-slate-900/60 p-3 rounded-lg border border-slate-800 overflow-x-auto">
{`{
  "client_portfolio_evaluated": "Rp 35+ Billion",
  "average_monthly_savings": "15% - 28%",
  "annual_cost_avoidance": "$36,000 - $120,000 / enterprise",
  "strategies_applied": [
    "Kubernetes Pod Bin-Packing & Autoscaling",
    "Reserved Instance (RI) & Savings Plans",
    "Spot Node Pools for Batch Workloads",
    "Automated Infracost Gates in GitOps CI/CD"
  ],
  "sla_compromised": false,
  "consultant": "Ir. Heri Fauzan, S.T., M.M."
}`}
            </pre>
          </div>
        )}

        {activeTab === 'certs' && (
          <div className="space-y-2">
            <span className="text-sky-400 font-semibold"># 13 Official Global Certifications (Verified)</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-2xs">
              <div className="flex items-center gap-1.5 text-slate-300 bg-slate-900/60 p-2 rounded border border-slate-800">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Azure DevOps Expert (AZ-400)</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300 bg-slate-900/60 p-2 rounded border border-slate-800">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Azure Solutions Architect (AZ-305)</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300 bg-slate-900/60 p-2 rounded border border-slate-800">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Certified Kubernetes Admin (CKA)</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300 bg-slate-900/60 p-2 rounded border border-slate-800">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>GCP Professional Cloud Architect</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300 bg-slate-900/60 p-2 rounded border border-slate-800">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>AWS Solutions Architect (SAA)</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300 bg-slate-900/60 p-2 rounded border border-slate-800">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>TOGAF 9.2 Enterprise Architect</span>
              </div>
            </div>
            <p className="text-2xs text-slate-500 pt-1">
              + 7 more credentials in Security (AZ-500, SC-100), Terraform, and GitHub Advanced Security.
            </p>
          </div>
        )}
      </div>

      {/* Terminal Footer */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-t border-slate-800 text-2xs text-slate-400">
        <span>Click tabs above to inspect architecture telemetry</span>
        <span className="text-cyan-400 font-semibold">Ir. Heri Fauzan, S.T., M.M.</span>
      </div>
    </div>
  );
};
