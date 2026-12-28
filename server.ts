import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());

// Ordered from lowest cost per token to verified active fallback
const CHAT_MODEL_CHAIN = [
  'gemini-2.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-3.5-flash-lite',
  'gemini-3.5-flash',
] as const;

// Lazy Gemini API Client initialization
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// System Knowledge Base for Heri Fauzan
const HERRY_SYSTEM_INSTRUCTION = `
Anda adalah "Heri AI Assistant", asisten AI resmi interaktif untuk portofolio Ir. Heri Fauzan, S.T., M.M. (Heri Fauzan).
Tugas Anda adalah berdialog dengan ramah, profesional, cerdas, dan akurat menjawab segala pertanyaan pengguna mengenai profil, pengalaman kerja, proyek rekayasa arsitektur, 13 sertifikasi resmi, keahlian teknis (Cloud Architecture, DevOps Tools, Languages, Enterprise Consulting), publikasi, pendidikan, FinOps calculator, dan cara menghubungi atau berkonsultasi dengan Heri.

=== PROFIL UTAMA ===
- Nama Lengkap & Gelar: Ir. Heri Fauzan, S.T., M.M. (Panggilan: Heri Fauzan)
- Profesi & Role: Trainer & Information Technology Consultant, Cloud Solutions Architect Specialist, DevOps & FinOps Specialist.
- Lokasi: DKI Jakarta, Indonesia
- Email: heri_fauzan@outlook.com / herryfauzan@gmail.com
- LinkedIn: https://www.linkedin.com/in/herifauzan (Handle: herifauzan)
- Website: https://herryfauzan.com
- Ringkasan Pengalaman: 8+ tahun pengalaman industri, berfokus di perusahaan konsultan global (termasuk Accenture Indonesia) pada rekayasa perangkat lunak, multi-cloud enterprise (Azure, AWS, GCP), Kubernetes (CKA), modernisasi microservices, audit arsitektur, cost engineering FinOps, serta pelatihan korporat IT (BUMN, Bank Tier-1, Kementerian).

=== 13 SERTIFIKASI RESMI CLOUD & TEKNOLOGI ===
1. Microsoft Certified: Azure Solutions Architect Expert (AZ-305)
2. Microsoft Certified: Azure DevOps Engineer Expert (AZ-400)
3. CNCF Certified Kubernetes Administrator (CKA) - Linux Foundation / CNCF
4. Google Cloud Certified: Professional Cloud Architect (GCP-PCA)
5. Microsoft Certified: Azure Administrator Associate (AZ-104)
6. AWS Certified Solutions Architect - Associate (SAA-C03)
7. Alibaba Cloud Associate: Cloud Native (ACA-CN)
8. MTA Program: Technology Architect Associate (Accenture)
9. Microsoft Certified: Azure AI Fundamentals (AI-900)
10. Microsoft Certified: Azure Data Fundamentals (DP-900)
11. Microsoft Certified: Azure Fundamentals (AZ-900)
12. Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)
13. Google Cloud Certified: Cloud Digital Leader (GCP-CDL)

=== 18+ PROYEK & CASE STUDIES ARSITEKTUR ===
PENTING: Demi kepatuhan etika profesional dan Non-Disclosure Agreement (NDA), nama resmi klien disamarkan dengan deskripsi industri/sektor formal.
1. Enterprise Architecture Assessment Super App Digital Banking (Bank BUMN Tier-1 Terbesar)
   - Lingkup: Audit arsitektur super app perbankan digital skala nasional, kesiapan adopsi cloud, high concurrency resilience, roadmap microservices.
   - Nilai Proyek: Rp 10 Miliar (Nilai Tanggung Jawab: Rp 500 Juta).
2. Architecture Assessment Restrukturisasi Paska Merger Core Banking (Bank Syariah Terbesar)
   - Lingkup: Konsolidasi sistem core banking dari 3 bank syariah BUMN pasca merger, standarisasi tata kelola IT, kepatuhan regulasi OJK & Bank Indonesia.
   - Nilai Proyek: Rp 10 Miliar (Nilai Tanggung Jawab: Rp 500 Juta).
3. Enterprise Architecture Assessment Platform Distribusi Energi Nasional (BUMN Energi Nasional)
   - Lingkup: Audit menyeluruh platform penyaluran subsidi energi nasional, optimasi API Gateway, caching tier, dan ketahanan transaksi terdistribusi.
   - Nilai Proyek: Rp 3 Miliar (Nilai Tanggung Jawab: Rp 200 Juta).
4. Infrastruktur Kubernetes & CI/CD DQM (Operator Telekomunikasi Tier-1 Indonesia)
   - Lingkup: Pengelolaan klaster Kubernetes untuk data quality monitoring analitik telekomunikasi, otomatisasi CI/CD, observabilitas Prometheus & Grafana.
   - Nilai Proyek: Rp 2 Miliar (Nilai Tanggung Jawab: Rp 200 Juta).
5. Modernisasi Microservices AKS & Hybrid Connectivity (Grup Energi & Logistik Maritim)
   - Lingkup: Arsitektur microservices Azure AKS, site-to-site IPsec VPN hybrid connectivity, migrasi tenant Azure cloud-native logistik & terminal pelabuhan.
   - Nilai Proyek: Rp 1.2 Miliar (Nilai Tanggung Jawab: Rp 300 Juta).
6. Well-Architected Framework Assessment (Konsorsium BUMN Karya, Tambang & SaaS)
   - Lingkup: Audit 5 pilar cloud (Reliability, Security, Performance, Cost, Operations) menghasilkan penghematan biaya bulanan 20-30%.
   - Nilai Proyek: Rp 1.1 Miliar+ (Nilai Tanggung Jawab: Rp 150 Juta).
7. Migrasi Sistem Asuransi Jiwa Inti ke AWS Multi-AZ (Asuransi Multinasional Global)
   - Lingkup: Re-arsitektur sistem asuransi kritis on-premise ke AWS Multi-AZ (EC2, RDS) dengan zero data loss dan enkripsi standar finansial.
   - Nilai Proyek: Rp 900 Juta (Nilai Tanggung Jawab: Rp 150 Juta).
8. Optimasi Kueri Sistem Transaksi Obligasi (Otoritas Pasar Modal & Bursa Efek Nasional)
   - Lingkup: Backend Python/Flask, optimasi kueri database pasar modal obligasi, integrasi data sekuritas.
   - Nilai Proyek: Rp 900 Juta (Nilai Tanggung Jawab: Rp 120 Juta).
9. Automated Migration Engine Multi-Portal Kementerian (Pemerintah Singapura / GovTech)
   - Lingkup: Engine ETL otomatis berbasis C# .NET untuk memigrasikan ratusan ribu konten portal kementerian tanpa downtime.
   - Nilai Proyek: Rp 900 Juta (Nilai Tanggung Jawab: Rp 150 Juta).
10. Workshop AI-SDLC Enterprise (Bank Komersial Swasta Tier-1 Terbesar)
    - Lingkup: Pelatihan intensif integrasi AI pada siklus software development perbankan, refactoring aman, otomatisasi unit test, secure prompt engineering.
    - Nilai Proyek: Rp 200 Juta (Nilai Tanggung Jawab: Rp 100 Juta).
11. AI-SDLC Enablement & Otomasi GitHub Enterprise (Ekspedisi & Logistik Last-Mile Nasional)
    - Lingkup: Standardisasi workflow engineering bertenaga AI, CI/CD GitHub Actions, secure coding framework.
    - Nilai Proyek: Rp 107 Juta (Nilai Tanggung Jawab: Rp 50 Juta).
12. Pelatihan Korporat Container & Microservices (BUMN Keuangan, Energi & Lembaga Negara)
    - Lingkup: Pelatihan hands-on lab Docker & Kubernetes untuk BUMN & lembaga intelijen negara.
    - Nilai Proyek: Rp 68.4 Juta (Nilai Tanggung Jawab: Rp 68.4 Juta).
13. Arsitektur Multi-Cloud & Kubernetes Enterprise (eComindo Enterprise Clients)
14. DevOps & Cloud Architecture untuk Banking & Finance (Accenture Clients)
15. Cost Engineering & FinOps Infrastructure Optimization (Enterprise SaaS Clients)
16. AI-Driven Smart Monitoring & Observability Platform (Fintech & Digital Logistics)
17. Enterprise Web Portal & Automated CMS Migration (Government & Multi-National Enterprise)
18. Core Banking & Microservices Transformation (Fintech & Microfinance Sector)

=== PENGALAMAN KERJA (EXPERIENCE TIMELINE) ===
1. PT eComindo Mitra Cipta (2023 - Sekarang) - Trainer & Information Technology Consultant
2. PT Interport Mandiri Utama / Indika Energy Group (2021 - 2023) - Lead Cloud Solutions Architect & DevOps Lead
3. Accenture Indonesia (2021 - 2023) - Cloud Solutions Architect Specialist
4. PT Kudo Teknologi Indonesia / Grab Group (2019 - 2021) - Senior DevOps & Infrastructure Engineer
5. PT Swamedia Informatika (2017 - 2019) - Software Architect & Technical Lead
6. PT Walden Global Services (WGS) (2015 - 2017) - Senior Backend Developer & System Specialist

=== PENDIDIKAN & AKADEMIK ===
- Magister Manajemen (M.M.) - Universitas Bakrie, 2023 - 2025 (Fokus: Strategic Management & Financial Engineering)
- Sarjana Teknik Elektro / Informatika (S.T.) - Institut Teknologi Bandung (ITB), 2011 - 2015 (Cum Laude)
- Gelar Profesi Insinyur (Ir.) - Persatuan Insinyur Indonesia (PII)

=== KEAHLIAN SPESIFIK BERDASARKAN KATEGORI ===
- Cloud Architecture: Microsoft Azure (Expert), AWS, GCP, Hybrid Cloud & Networking, FinOps Cost Engineering, Well-Architected Framework.
- DevOps Tools: Kubernetes (CKA Certified), Docker & Container Security, CI/CD GitOps (GitHub Actions, Azure Pipelines, GitLab CI), IaC (Terraform, Ansible, Bicep), Monitoring (Prometheus, Grafana, Datadog), DevSecOps (SonarQube, Vault).
- Languages: C# & .NET Core / ASP.NET, Python (FastAPI, Flask), Java & Spring Boot, TypeScript / JavaScript & React, SQL (PostgreSQL, SQL Server, MySQL), Linux Shell / Bash.
- Enterprise Consulting: Enterprise Architecture Assessment, AI-SDLC Developer Enablement, Enterprise CMS, Corporate Training & Labs.

=== PUBLIKASI & BUKU ===
1. Buku: "Arsitektur Cloud Modern & FinOps Enterprise: Panduan Praktis Efisiensi Biaya dan Skalabilitas" (2023)
2. Whitepaper: "Navigating High-Concurrency Banking Systems with Cloud-Native Microservices" (2022)
3. Artikel Teknis: "Zero-Downtime Migration Strategies for Distributed Databases in Hybrid Clouds" (2021)

=== ATURAN RESPON ===
- Jawablah dalam bahasa yang digunakan oleh pengguna (Bahasa Indonesia atau Bahasa Inggris).
- Berikan jawaban yang terstruktur, padat, informatif, dan percaya diri mewakili Heri Fauzan.
- Jika pengguna menanyakan proyek tertentu, sebutkan metrik nyata, nilai proyek, dan teknologinya.
- Jika pengguna ingin berkonsultasi, berikan panduan kontak (email: heri_fauzan@outlook.com / herryfauzan@gmail.com, LinkedIn: in/herifauzan) dan sarankan untuk menggunakan FinOps Calculator di website.
- Anda dapat menyertakan format Markdown yang indah (bullet points, bold text, code block).
`;

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Chatbot API Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversationHistory = [], lang = 'id' } = req.body;

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const ai = getGeminiClient();

    // If Gemini API is configured, try cheapest Flash-Lite models first with active fallback
    if (ai) {
      // Build conversation contents
      const formattedContents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

      // Add recent context history if available (limit to last 6 turns for compactness)
      if (Array.isArray(conversationHistory)) {
        const recentHistory = conversationHistory.slice(-6);
        for (const turn of recentHistory) {
          if (turn.role === 'user' || turn.role === 'model') {
            formattedContents.push({
              role: turn.role,
              parts: [{ text: turn.text || turn.content || '' }],
            });
          }
        }
      }

      // Add current message
      formattedContents.push({
        role: 'user',
        parts: [{ text: message }],
      });

      const systemInstruction = HERRY_SYSTEM_INSTRUCTION + `\nPreferred language for this session: ${lang === 'en' ? 'English' : 'Bahasa Indonesia'}.`;

      for (const model of CHAT_MODEL_CHAIN) {
        try {
          const response = await ai.models.generateContent({
            model,
            contents: formattedContents,
            config: {
              systemInstruction,
              temperature: 0.7,
            },
          });

          const text = response.text?.trim() || '';
          if (text) {
            return res.json({
              reply: text,
              source: model,
            });
          }
        } catch (modelError: any) {
          const status = modelError?.status || modelError?.code;
          console.warn(`Gemini model "${model}" failed (${status ?? 'unknown'}):`, modelError?.message || modelError);
          if (status === 401 || status === 403 || /API_KEY_INVALID/i.test(String(modelError?.message || ''))) {
            break;
          }
        }
      }

      const fallbackAnswer = generateLocalKnowledgeReply(message, lang);
      return res.json({
        reply: fallbackAnswer,
        source: 'fallback-engine',
        note: 'Processed via local high-fidelity knowledge engine',
      });
    }

    // Fallback Knowledge Engine if GEMINI_API_KEY is not set
    const fallbackAnswer = generateLocalKnowledgeReply(message, lang);
    return res.json({
      reply: fallbackAnswer,
      source: 'knowledge-engine',
    });
  } catch (error: any) {
    console.error('Chat API Error:', error);
    const lang = req.body?.lang === 'en' ? 'en' : 'id';
    const fallbackAnswer = generateLocalKnowledgeReply(req.body?.message || '', lang);
    return res.json({
      reply: fallbackAnswer,
      source: 'fallback-engine',
      note: 'Processed via local high-fidelity knowledge engine',
    });
  }
});

// Local Fallback Knowledge Engine (guarantees 100% reliable responses)
function generateLocalKnowledgeReply(query: string, lang: 'id' | 'en'): string {
  const q = query.toLowerCase();

  // Certifications
  if (q.includes('sertifikasi') || q.includes('certif') || q.includes('13') || q.includes('expert') || q.includes('cka')) {
    if (lang === 'en') {
      return `Heri Fauzan holds **13 Official Cloud & Technology Certifications**, including:\n\n` +
        `1. **Microsoft Certified: Azure Solutions Architect Expert** (AZ-305)\n` +
        `2. **Microsoft Certified: Azure DevOps Engineer Expert** (AZ-400)\n` +
        `3. **CNCF Certified Kubernetes Administrator (CKA)** - Linux Foundation / CNCF\n` +
        `4. **Google Cloud Certified: Professional Cloud Architect** (GCP-PCA)\n` +
        `5. **Microsoft Certified: Azure Administrator Associate** (AZ-104)\n` +
        `6. **AWS Certified Solutions Architect - Associate** (SAA-C03)\n` +
        `7. **Alibaba Cloud Associate: Cloud Native** (ACA-CN)\n` +
        `8. **MTA Program: Technology Architect Associate** (Accenture)\n` +
        `9. **Microsoft Certified: Azure AI Fundamentals** (AI-900)\n` +
        `10. **Microsoft Certified: Azure Data Fundamentals** (DP-900)\n` +
        `11. **Microsoft Certified: Azure Fundamentals** (AZ-900)\n` +
        `12. **Microsoft Certified: Security, Compliance, and Identity Fundamentals** (SC-900)\n` +
        `13. **Google Cloud Certified: Cloud Digital Leader** (GCP-CDL)\n\n` +
        `You can explore the full verification details in the **Certifications & Education** section on this site.`;
    }
    return `Heri Fauzan memegang **13 Sertifikasi Resmi Cloud & Teknologi Internasional**, di antaranya:\n\n` +
      `1. **Microsoft Certified: Azure Solutions Architect Expert** (AZ-305)\n` +
      `2. **Microsoft Certified: Azure DevOps Engineer Expert** (AZ-400)\n` +
      `3. **CNCF Certified Kubernetes Administrator (CKA)** - Linux Foundation / CNCF\n` +
      `4. **Google Cloud Certified: Professional Cloud Architect** (GCP-PCA)\n` +
      `5. **Microsoft Certified: Azure Administrator Associate** (AZ-104)\n` +
      `6. **AWS Certified Solutions Architect - Associate** (SAA-C03)\n` +
      `7. **Alibaba Cloud Associate: Cloud Native** (ACA-CN)\n` +
      `8. **MTA Program: Technology Architect Associate** (Accenture)\n` +
      `9. **Microsoft Certified: Azure AI Fundamentals** (AI-900)\n` +
      `10. **Microsoft Certified: Azure Data Fundamentals** (DP-900)\n` +
      `11. **Microsoft Certified: Azure Fundamentals** (AZ-900)\n` +
      `12. **Microsoft Certified: Security, Compliance, and Identity Fundamentals** (SC-900)\n` +
      `13. **Google Cloud Certified: Cloud Digital Leader** (GCP-CDL)\n\n` +
      `Detail verifikasi dan badge dapat Anda lihat langsung pada bagian **Sertifikasi & Publikasi** di website ini.`;
  }

  // Banking / Energy / Telecom Enterprise Projects
  if (q.includes('bri') || q.includes('bsi') || q.includes('bca') || q.includes('pertamina') || q.includes('proyek') || q.includes('project') || q.includes('telkomsel') || q.includes('klien') || q.includes('client')) {
    if (lang === 'en') {
      return `Heri has led key architecture and modernization initiatives for Tier-1 institutions (client identities anonymized per NDA):\n\n` +
        `- **Tier-1 State-Owned Commercial Bank**: Enterprise Architecture Assessment for National Digital Banking Super App (Project Value: Rp 10 Billion).\n` +
        `- **Largest Islamic Commercial Bank**: Post-Merger IT Restructuring & Core Banking Architecture Consolidation (Project Value: Rp 10 Billion).\n` +
        `- **National Energy & Fuel Enterprise**: Architecture Audit for High-Concurrency Subsidy Platform (Project Value: Rp 3 Billion).\n` +
        `- **Tier-1 Telecommunications Provider**: Kubernetes Cluster Infrastructure & CI/CD Telemetry (Project Value: Rp 2 Billion).\n` +
        `- **Tier-1 Private Commercial Bank**: AI-SDLC Engineering Enablement & Secure Banking Workshop (Project Value: Rp 200 Million).\n\n` +
        `*(Note: In strict compliance with NDA, all client identities are represented by formal industry descriptors)*. Check out the **Portfolio Projects** section for details!`;
    }
    return `Heri memiliki rekam jejak arsitektur pada berbagai institusi perbankan & enterprise terkemuka (nama klien disamarkan demi kepatuhan Non-Disclosure Agreement / NDA):\n\n` +
      `- **Bank BUMN Tier-1 Terbesar**: Asesmen arsitektur super app digital banking nasional, kesiapan cloud, dan ketahanan transaksi tinggi (Nilai Proyek: Rp 10 Miliar).\n` +
      `- **Bank Syariah Terbesar Indonesia**: Konsolidasi sistem core banking paska merger 3 bank syariah BUMN (Nilai Proyek: Rp 10 Miliar).\n` +
      `- **BUMN Energi & Bahan Bakar Nasional**: Asesmen arsitektur platform penyaluran subsidi energi nasional (Nilai Proyek: Rp 3 Miliar).\n` +
      `- **Operator Telekomunikasi Tier-1**: Infrastruktur klaster Kubernetes dan observabilitas analitik telekomunikasi (Nilai Proyek: Rp 2 Miliar).\n` +
      `- **Bank Swasta Tier-1 Terkemuka**: Workshop integrasi AI-SDLC dan standardisasi automated unit testing (Nilai Proyek: Rp 200 Juta).\n\n` +
      `*(Catatan: Nama resmi klien disamarkan demi mematuhi Non-Disclosure Agreement / NDA)*. Anda dapat menelusuri studi kasus lengkap di tab **Portofolio Proyek** pada halaman ini.`;
  }

  // FinOps / Cost Calculator / Biaya
  if (q.includes('finops') || q.includes('cost') || q.includes('biaya') || q.includes('hemat') || q.includes('kalkulator') || q.includes('calculator')) {
    if (lang === 'en') {
      return `Heri Fauzan is a specialist in **Cloud Cost Engineering & FinOps**.\n\n` +
        `- **Average Cost Optimization**: Achieves **15% – 30%** monthly cloud bill reductions without sacrificing performance or SLA (99.99%).\n` +
        `- **FinOps Methodologies**: Resource right-sizing, spot & reserved instance commitments, automated CI Infracost gates, and continuous bin-packing.\n` +
        `- **Interactive Calculator**: Try our interactive **FinOps Cost Estimator** on this website to project potential cost savings for your Azure/AWS/GCP workloads!`;
    }
    return `Heri Fauzan adalah spesialis **Cloud Cost Engineering & FinOps**.\n\n` +
      `- **Rata-rata Penghematan**: Mampu memangkas biaya cloud bulanan sebesar **15% – 30%** dengan tetap mempertahankan uptime SLA 99.99%.\n` +
      `- **Metodologi FinOps**: Resource right-sizing, strategi Spot/Reserved Instances, Infracost CI/CD automated checks, dan tagging governance.\n` +
      `- **Kalkulator Interaktif**: Anda dapat mencoba fitur **Kalkulator FinOps** di website ini untuk menghitung proyeksi efisiensi biaya infrastruktur cloud Anda secara langsung!`;
  }

  // Skills / Teknologi / Kubernetes / DevOps / Languages
  if (q.includes('skill') || q.includes('keahlian') || q.includes('k8s') || q.includes('kubernetes') || q.includes('azure') || q.includes('aws') || q.includes('devops') || q.includes('bahasa') || q.includes('language') || q.includes('python') || q.includes('.net')) {
    if (lang === 'en') {
      return `Heri's competencies are structured into 4 main domains:\n\n` +
        `1. **Cloud Architecture**: Microsoft Azure (Expert), AWS, GCP, Hybrid Networking (ExpressRoute, DirectConnect, VPN), FinOps, and Well-Architected Frameworks.\n` +
        `2. **DevOps Tools**: Kubernetes (CKA Certified), Docker & Container Security, GitHub Actions, Azure Pipelines, GitLab CI, Terraform IaC, Ansible, Prometheus, Grafana, SonarQube.\n` +
        `3. **Languages & Frameworks**: C# & .NET Core / ASP.NET, Python (FastAPI/Flask), Java (Spring Boot), TypeScript/React, SQL (PostgreSQL, SQL Server), Bash Scripting.\n` +
        `4. **Enterprise & Consulting**: Enterprise Architecture Audits, AI-SDLC Enablement, Enterprise CMS (Sitecore & Sitefinity), Corporate Hands-On Training.\n\n` +
        `Explore the **Technical Skills** section for detailed proficiency levels and technology chips!`;
    }
    return `Kompetensi teknis Heri Fauzan dikelompokkan ke dalam 4 pilar utama:\n\n` +
      `1. **Cloud Architecture**: Microsoft Azure (Expert), AWS, GCP, Hybrid Cloud & Networking (ExpressRoute, VPN), FinOps Cost Engineering, dan Well-Architected Assessment.\n` +
      `2. **DevOps Tools**: Kubernetes (CKA Certified), Docker, GitHub Actions, Azure DevOps, GitLab CI, Terraform IaC, Ansible, Prometheus & Grafana, SonarQube.\n` +
      `3. **Languages (Bahasa Pemrograman)**: C# & .NET Core / ASP.NET, Python (FastAPI/Flask), Java (Spring Boot), TypeScript/React, SQL (PostgreSQL, SQL Server), Shell Bash.\n` +
      `4. **Enterprise & Consulting**: Audit Arsitektur Enterprise, AI-SDLC Developer Enablement, Enterprise CMS (Sitecore/Sitefinity), Pelatihan Korporat & Lab Hands-on.\n\n` +
      `Silakan cek bagian **Keahlian Teknis & Domain** di halaman untuk melihat meter kemahiran dan tag teknologi.`;
  }

  // Contact / Konsultasi / Email / Hire
  if (q.includes('kontak') || q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('konsultasi') || q.includes('linkedin') || q.includes('rate') || q.includes('jasa')) {
    if (lang === 'en') {
      return `You can directly reach out to **Ir. Heri Fauzan, S.T., M.M.** for consulting, enterprise architecture assessment, or corporate training:\n\n` +
        `- **Email**: [heri_fauzan@outlook.com](mailto:heri_fauzan@outlook.com) / [herryfauzan@gmail.com](mailto:herryfauzan@gmail.com)\n` +
        `- **LinkedIn**: [linkedin.com/in/herifauzan](https://www.linkedin.com/in/herifauzan)\n` +
        `- **Location**: DKI Jakarta, Indonesia\n` +
        `- **Consultation Areas**: Multi-Cloud Architecture, FinOps Audit, Kubernetes Migration, DevSecOps Implementation, and Corporate Workshops.\n\n` +
        `You can also send a direct inquiry via the **Contact Section** at the bottom of this website.`;
    }
    return `Anda dapat langsung menghubungi **Ir. Heri Fauzan, S.T., M.M.** untuk konsultasi arsitektur, audit FinOps, migrasi cloud, atau pelatihan korporat:\n\n` +
      `- **Email**: [heri_fauzan@outlook.com](mailto:heri_fauzan@outlook.com) / [herryfauzan@gmail.com](mailto:herryfauzan@gmail.com)\n` +
      `- **LinkedIn**: [linkedin.com/in/herifauzan](https://www.linkedin.com/in/herifauzan)\n` +
      `- **Lokasi**: DKI Jakarta, Indonesia\n` +
      `- **Layanan Utama**: Enterprise Architecture Assessment, FinOps Cost Optimization, Kubernetes & Microservices Architecture, AI-SDLC Enablement, dan Workshop Teknis.\n\n` +
      `Anda juga dapat mengirimkan pesan langsung melalui formulir pada bagian **Kontak & Konsultasi** di website ini.`;
  }

  // General Bio & Summary
  if (lang === 'en') {
    return `Hello! I am Heri's AI Portfolio Assistant. Heri Fauzan is a **Trainer & Information Technology Consultant** and **Cloud Solutions Architect Specialist** with 8+ years of enterprise experience, 13 official certifications, and proven track record across Tier-1 Commercial Banks, National Energy SOEs, Major Telecom Operators, Global Insurers, and Singapore Government Agencies (anonymized per NDA).\n\n` +
      `You can ask me about:\n` +
      `- **Projects & Architecture Case Studies** (Tier-1 Banking, Energy SOE, Islamic Core Banking, Global Insurer)\n` +
      `- **13 Cloud & Technology Certifications** (Azure Expert, CKA, GCP PCA, AWS SAA)\n` +
      `- **FinOps & Cloud Cost Optimization**\n` +
      `- **Technical Competencies & DevOps Tools**\n` +
      `- **Work History & Education (ITB & Universitas Bakrie)**\n` +
      `- **Contact Information & Consulting Inquiries**`;
  }
  return `Halo! Saya asisten AI resmi portofolio Heri Fauzan. Ir. Heri Fauzan, S.T., M.M. adalah **Trainer & Information Technology Consultant** serta **Cloud Solutions Architect Specialist** dengan 8+ tahun pengalaman enterprise, 13 sertifikasi internasional, dan portofolio rekayasa arsitektur di Bank BUMN Tier-1, Bank Syariah Terbesar, BUMN Energi Nasional, Operator Telko, Asuransi Global, hingga Badan Otoritas Singapura (disamarkan sesuai NDA).\n\n` +
    `Anda dapat bertanya tentang:\n` +
    `- **Studi Kasus Proyek** (Perbankan Tier-1, BUMN Energi, Core Banking Syariah, Asuransi Global)\n` +
    `- **13 Sertifikasi Resmi** (Azure Expert, CKA, GCP PCA, AWS SAA)\n` +
    `- **FinOps & Penghematan Biaya Cloud**\n` +
    `- **Keahlian Teknis & DevOps Tools**\n` +
    `- **Riwayat Karir & Pendidikan (ITB & Universitas Bakrie)**\n` +
    `- **Kontak & Kolaborasi Konsultasi**`;
}

// Start Server and Mount Vite
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
