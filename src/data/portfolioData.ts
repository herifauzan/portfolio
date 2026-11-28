import { Project, Experience, Certification, Publication, Education, HonorAward, SkillGroup } from '../types';

export const personalInfo = {
  name: "Ir. Heri Fauzan, S.T., M.M.",
  shortName: "Heri Fauzan",
  role: {
    id: "Trainer & Information Technology Consultant",
    en: "Trainer & Information Technology Consultant"
  },
  tagline: {
    id: "Spesialis Solusi Multi-Cloud, Kubernetes, DevOps & Arsitektur Biaya TI",
    en: "Expert in Multi-Cloud Solutions, Kubernetes, DevOps & Cloud Cost Engineering"
  },
  location: "DKI Jakarta, Indonesia",
  email: "heri_fauzan@outlook.com",
  secondaryEmail: "herryfauzan@gmail.com",
  linkedin: "https://www.linkedin.com/in/herifauzan",
  linkedinHandle: "herifauzan",
  website: "https://herryfauzan.com",
  bio: {
    id: "Sebagai Cloud Infrastructure & Solutions Architect dengan pengalaman panjang di berbagai perusahaan konsultan global (termasuk Accenture Indonesia), spesialisasi saya berfokus pada Cloud Architecture, Infrastruktur, dan Desain Aplikasi. Saya telah terlibat dalam berbagai proyek transformasi IT skala enterprise di industri seperti layanan finansial, supply chain, energi, dan telekomunikasi. Keahlian dalam cloud native, DevOps, dan cost engineering memastikan proyek tidak hanya memenuhi spesifikasi teknis tinggi, namun juga efisien secara finansial.",
    en: "As a Cloud Infrastructure & Solutions Architect with extensive experience across consulting companies globally (including Accenture Indonesia), I specialize in Cloud Architecture, Infrastructure, and Application Design. I have successfully delivered multiple enterprise IT transformation projects across industries such as financial services, supply chain, energy, and telecommunications. My expertise in cloud-native solutions, DevOps, and cost engineering ensures robust, highly efficient architectures."
  },
  stats: [
    {
      value: "8+",
      label: { id: "Tahun Pengalaman", en: "Years Experience" }
    },
    {
      value: "13",
      label: { id: "Sertifikasi Cloud & Teknologi", en: "Cloud & Technology Certifications" }
    },
    {
      value: "15-20%",
      label: { id: "Efisiensi Biaya Operasional", en: "Cloud Cost Optimization" }
    },
    {
      value: "99.99%",
      label: { id: "High-Availability Uptime", en: "High-Availability Uptime" }
    }
  ]
};

export const projectsData: Project[] = [
  {
    id: "enterprise-multi-cloud-k8s",
    title: "Arsitektur Multi-Cloud & Kubernetes Enterprise",
    subtitle: "Infrastruktur Cloud-Native Hybrid Berkinerja Tinggi & FinOps Optimization",
    titleEn: "Enterprise Multi-Cloud & Kubernetes Architecture",
    subtitleEn: "High-Performance Hybrid Cloud-Native Infrastructure & FinOps Optimization",
    category: "cloud",
    categoryLabel: { id: "Multi-Cloud & K8s", en: "Multi-Cloud & K8s" },
    period: "2023 - Sekarang",
    clientOrOrg: "eComindo Enterprise Clients",
    role: { id: "Lead Cloud Architect & Consultant", en: "Lead Cloud Architect & Consultant" },
    overview: {
      id: "Merancang dan mengimplementasikan arsitektur cloud native multi-cloud (Microsoft Azure, AWS, dan Hybrid On-Premise) untuk sistem transaksi berkapasitas tinggi. Menerapkan Kubernetes cluster orchestration dan praktik FinOps terukur.",
      en: "Architected and delivered multi-cloud native architecture across Microsoft Azure, AWS, and Hybrid On-Premise environments for high-throughput enterprise systems, utilizing Kubernetes orchestration and rigorous FinOps governance."
    },
    problemStatement: {
      id: "Klien menghadapi lonjakan biaya infrastruktur cloud yang tidak terkontrol, downtime saat pemeliharaan, serta kompleksitas deployment antar beberapa penyedia cloud yang berbeda.",
      en: "The client suffered from escalating cloud infrastructure expenses, maintenance downtime, and deployment friction across fragmented cloud providers without centralized governance."
    },
    solution: {
      id: "Membangun klaster Kubernetes multi-region dengan zero-downtime rolling updates, otomatisasi CI/CD terintegrasi, autoscaling dinamis berbasis metrik antrean, serta re-arsitektur resource yang memangkas biaya operasional secara signifikan.",
      en: "Built a multi-region Kubernetes cluster with zero-downtime rolling updates, automated GitOps CI/CD pipelines, metric-driven auto-scaling, and tailored resource right-sizing to drastically curtail operational costs."
    },
    architectureDetails: {
      components: [
        "Azure AKS & AWS EKS Hybrid Mesh",
        "Terraform & ARM Templates (IaC)",
        "ArgoCD & GitLab CI/CD GitOps Pipeline",
        "Prometheus, Grafana & Datadog Monitoring",
        "Azure Cost Management & Infracost"
      ],
      highlights: [
        {
          id: "Zero-Downtime Deployment melalui blue/green dan canary release.",
          en: "Zero-Downtime Deployments via blue/green and canary strategies."
        },
        {
          id: "Optimasi alokasi CPU & Memory cluster menghasilkan penghematan biaya rutin 20%.",
          en: "Optimized cluster CPU/memory bin-packing yielding 20% ongoing cost savings."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Penghematan Biaya Cloud", en: "Cost Reduction" },
        value: "20%",
        description: { id: "Penurunan biaya bulanan melalui audit FinOps", en: "Monthly cloud bill reduction via FinOps audit" }
      },
      {
        label: { id: "Ketersediaan Layanan", en: "Service SLA" },
        value: "99.99%",
        description: { id: "Target SLA tercapai pada multi-zone failover", en: "Achieved SLA on multi-zone active failover" }
      },
      {
        label: { id: "Kecepatan Deployment", en: "Deployment Speed" },
        value: "4x Lebih Cepat",
        description: { id: "Dari rilis mingguan manual menjadi rilis harian otomatis", en: "From manual weekly to automated daily releases" }
      }
    ],
    techStack: ["Microsoft Azure", "AWS", "Kubernetes", "Docker", "Terraform", "GitLab CI", "FinOps", "Helm", "Prometheus"],
    featured: true
  },
  {
    id: "banking-devops-modernization",
    title: "DevOps & Cloud Architecture untuk Banking & Finance",
    subtitle: "Modernisasi Sistem Kritis Perbankan dengan Keamanan Ketat & Otomasi CI/CD",
    titleEn: "DevOps & Cloud Architecture for Banking & Financial Services",
    subtitleEn: "Mission-Critical Banking System Modernization with High Security & CI/CD",
    category: "devops",
    categoryLabel: { id: "Banking & DevOps", en: "Banking & DevOps" },
    period: "2021 - 2023",
    clientOrOrg: "Accenture (Tier-1 Banking Clients)",
    role: { id: "Cloud Solutions Architect & Infrastructure", en: "Cloud Solutions Architect & Infrastructure" },
    overview: {
      id: "Memimpin perancangan solusi DevOps tingkat lanjut dan Technology Architecture Assessment untuk aplikasi bisnis dengan tingkat kritikalitas tinggi di sektor perbankan dan jasa keuangan Indonesia.",
      en: "Led advanced DevOps solutions engineering and enterprise Technology Architecture Assessments for mission-critical banking and financial services systems in Indonesia."
    },
    problemStatement: {
      id: "Siklus rilis perbankan membutuhkan compliance audit manual yang sangat panjang, rentan human-error, serta integrasi antar sistem legacy mainframe dan modern microservices yang lambat.",
      en: "Banking release cycles were constrained by lengthy manual compliance workflows, human-error risks during deployment, and brittle integration between legacy cores and modern microservices."
    },
    solution: {
      id: "Mengimplementasikan Best Practice DevOps Architecture dengan automated security gate checking (SAST/DAST), pipeline governance sesuai standar regulasi OJK & BI, serta infrastruktur cloud yang terisolasi aman.",
      en: "Implemented enterprise DevOps best practices with automated security compliance gates (SAST/DAST), regulatory audit-ready CI/CD pipelines, and network-isolated resilient cloud landing zones."
    },
    architectureDetails: {
      components: [
        "Azure DevOps Server & GitHub Enterprise",
        "SonarQube Quality & Security Gates",
        "HashiCorp Vault Secrets Management",
        "Private Azure Landing Zones & Hub-Spoke VNet",
        "Automated Compliance & Audit Logging"
      ],
      highlights: [
        {
          id: "Penurunan insiden release error hingga 85% dengan automated regression & deployment gates.",
          en: "85% reduction in release errors using automated deployment gates."
        },
        {
          id: "Standar arsitektur diadopsi sebagai blueprint resmi tim IT internal klien.",
          en: "Architecture blueprints adopted as the official institutional IT benchmark."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Penurunan Insiden Rilis", en: "Release Incident Drop" },
        value: "85%",
        description: { id: "Error deployment tereliminasi dengan automated checks", en: "Deployment errors eliminated via automated checks" }
      },
      {
        label: { id: "Lead Time to Production", en: "Lead Time" },
        value: "-65%",
        description: { id: "Waktu pengujian dan persetujuan berkurang drastis", en: "Testing and governance approval cycle shortened" }
      },
      {
        label: { id: "Compliance Audit", en: "Compliance Rate" },
        value: "100%",
        description: { id: "Lolos audit regulasi standar industri perbankan", en: "Passed all regulatory industry audit reviews" }
      }
    ],
    techStack: ["Azure DevOps", "Git", "C#", "ASP.NET Core", "SonarQube", "HashiCorp Vault", "Docker", "PowerShell", "Security Gates"],
    featured: true
  },
  {
    id: "core-banking-modernization-anabatic",
    title: "Modernisasi Core Banking & Database Migration",
    subtitle: "Riset, Arsitektur, & Migrasi Database MySQL ke PostgreSQL pada Sistem Finansial",
    titleEn: "Core Banking Modernization & Database Migration",
    subtitleEn: "Research, Architecture & MySQL to PostgreSQL Migration for Financial Core",
    category: "banking",
    categoryLabel: { id: "Core Banking & DB", en: "Core Banking & DB" },
    period: "2016",
    clientOrOrg: "Penyedia Solusi Teknologi Perbankan & Core Banking",
    role: { id: "Backend Software Engineer & Researcher", en: "Backend Software Engineer & Researcher" },
    overview: {
      id: "Melakukan riset dan pengembangan sistem core banking berbasis Mifos Open Source, melakukan migrasi database skala besar dari MySQL ke PostgreSQL, dan menyusun layer backend modular menggunakan Java Spring Framework.",
      en: "Conducted core research and engineering for an open-source core banking platform (Mifos), migrating large relational datasets from MySQL to PostgreSQL and crafting resilient backend microservices in Java Spring."
    },
    problemStatement: {
      id: "Sistem core banking awal membutuhkan skalabilitas data transaksi yang lebih tinggi, integritas data ACID yang ketat untuk pencatatan buku besar (general ledger), dan decoupling modularitas kode.",
      en: "The initial banking core required robust ACID transactional integrity for complex general ledger calculations and modular decoupling for high-volume banking transactions."
    },
    solution: {
      id: "Merancang skema database baru di PostgreSQL dengan indexing yang optimal, menulis migration script otomatis tanpa data loss, serta mengimplementasikan modul akuntansi dan transaksi finansial menggunakan Spring Boot.",
      en: "Designed optimized PostgreSQL schemas with fine-tuned indexing, wrote zero-data-loss automated migration scripts, and developed modular financial accounting workflows in Spring Framework."
    },
    architectureDetails: {
      components: [
        "Java Spring Framework / Spring Boot",
        "PostgreSQL High-Performance Transactional DB",
        "MySQL Data Migration Engine",
        "Mifos Open Source Platform Integration",
        "RESTful Financial APIs"
      ],
      highlights: [
        {
          id: "Migrasi ratusan tabel transaksi tanpa integritas data yang terganggu.",
          en: "Migrated complex schema tables preserving 100% relational integrity."
        },
        {
          id: "Peningkatan kecepatan query pelaporan keuangan hingga 3x lipat.",
          en: "Financial report query execution accelerated by 3x."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Integritas Data", en: "Data Integrity" },
        value: "100%",
        description: { id: "Zero discrepancy pada migrasi saldo rekening", en: "Zero ledger discrepancies during migration" }
      },
      {
        label: { id: "Performa Query Laporan", en: "Query Speed" },
        value: "3x Lebih Cepat",
        description: { id: "Optimasi indexing pada PostgreSQL engine", en: "Index optimization in PostgreSQL engine" }
      }
    ],
    techStack: ["Java", "Spring Boot", "PostgreSQL", "MySQL", "Hibernate", "REST APIs", "Git", "Liquibase"],
    featured: false
  },
  {
    id: "cloud-ml-data-analytics-platform",
    title: "Platform Cloud Machine Learning & Data Analytics",
    subtitle: "Solusi Cerdas Berbasis Data & Deep Learning untuk Optimasi Bisnis Klien",
    titleEn: "Cloud Machine Learning & Data Analytics Platform",
    subtitleEn: "Data-Driven Smart Intelligence & Deep Learning for Business Optimization",
    category: "ml",
    categoryLabel: { id: "Cloud ML & Analytics", en: "Cloud ML & Analytics" },
    period: "2019 - 2021",
    clientOrOrg: "eComindo",
    role: { id: "Associate Programmer & Cloud Architect Expert", en: "Associate Programmer & Cloud Architect Expert" },
    overview: {
      id: "Menghadirkan solusi analitik data, pipeline machine learning terdistribusi di cloud, dan optimasi arsitektur yang meningkatkan kepuasan klien sebesar 20% dan menekan biaya operasional 15%.",
      en: "Delivered scalable data analytics, distributed cloud machine learning pipelines, and architectural tuning that yielded a 20% client satisfaction increase and 15% operational cost reduction."
    },
    problemStatement: {
      id: "Klien memiliki tumpukan data masif namun kesulitan mengekstrak insight operasional secara real-time karena beban query lambat dan biaya compute cloud yang boros.",
      en: "Clients had immense data stores but struggled to extract real-time operational insights due to sluggish queries and inefficient compute clusters."
    },
    solution: {
      id: "Membangun data pipeline otomatis dengan model predictive analytics, pemisahan beban OLTP dan OLAP, serta implementasi autoscaling compute nodes yang hanya aktif saat model training berjalan.",
      en: "Constructed automated data ingestion pipelines with predictive models, partitioned OLTP and OLAP workloads, and scheduled compute auto-provisioning to minimize idle cloud spend."
    },
    architectureDetails: {
      components: [
        "Cloud Data Lake & Warehouse Architecture",
        "Python / Deep Learning Inference Pipelines",
        "Managed Kubernetes Compute Nodes",
        "Interactive Executive BI Dashboards"
      ],
      highlights: [
        {
          id: "Penghematan 15% biaya operasional cloud dengan resource auto-termination.",
          en: "15% cloud operational cost savings via scheduled auto-termination."
        },
        {
          id: "20% peningkatan kepuasan klien (CSAT) berkat response time analytics yang cepat.",
          en: "20% CSAT improvement driven by sub-second analytics responses."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Kepuasan Klien (CSAT)", en: "CSAT Improvement" },
        value: "+20%",
        description: { id: "Kenaikan skor kepuasan implementasi proyek", en: "Overall project implementation satisfaction gain" }
      },
      {
        label: { id: "Penurunan Biaya Operasional", en: "OpEx Reduction" },
        value: "15%",
        description: { id: "Efisiensi pengeluaran komputasi cloud", en: "Cloud compute cost optimization achieved" }
      }
    ],
    techStack: ["Python", "Azure ML", "Docker", "PostgreSQL", "Data Analytics", "Deep Learning", "Power BI"],
    featured: true
  },
  {
    id: "enterprise-cms-web-apps",
    title: "Aplikasi Web Enterprise & Multi-CMS Platform",
    subtitle: "Pembangunan Web Skala Besar dengan Sitecore, Sitefinity, Adobe CQ & ASP.NET",
    titleEn: "Enterprise Web Applications & Multi-CMS Platforms",
    subtitleEn: "High-Traffic Web Systems using Sitecore, Sitefinity, Adobe CQ & ASP.NET",
    category: "fullstack",
    categoryLabel: { id: "Enterprise Web", en: "Enterprise Web" },
    period: "2017 - 2019",
    clientOrOrg: "Xtremax",
    role: { id: "Back End Developer", en: "Back End Developer" },
    overview: {
      id: "Mengembangkan aplikasi web berskala besar menggunakan ekosistem teknologi Microsoft (C#, ASP.NET) dan CMS enterprise terkemuka (Sitecore, Sitefinity, Adobe CQ) dengan metodologi Agile.",
      en: "Engineered robust enterprise web applications using Microsoft technologies (C#, ASP.NET) and industry-leading enterprise CMS platforms (Sitefinity, Sitecore, Adobe CQ) within an Agile framework."
    },
    problemStatement: {
      id: "Pengelolaan konten web institusi multinasional membutuhkan sistem kustomisasi dinamis, multi-language support, keamanan tingkat korporat, dan performa loading super cepat.",
      en: "Multinational corporate web portals required deep customization, localization workflows, enterprise-grade access control, and low latency caching."
    },
    solution: {
      id: "Merancang arsitektur backend modular dengan caching layer berlapis, integrasi API pihak ketiga yang aman, serta implementasi continuous integration untuk percepatan rilis fitur.",
      en: "Architected modular backend services with multi-tier caching, hardened third-party API integrations, and continuous delivery pipelines for expedited release cycles."
    },
    architectureDetails: {
      components: [
        "C# & ASP.NET MVC / Web API",
        "Sitefinity, Sitecore & Adobe CQ CMS",
        "Microsoft SQL Server & Redis Cache",
        "Agile Scrum Life Cycle & Git Workflows"
      ],
      highlights: [
        {
          id: "Berhasil meluncurkan portal web korporat dengan ribuan page views harian.",
          en: "Successfully launched high-traffic corporate portals with zero downtime."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Kecepatan Respons Halaman", en: "Page Load Improvement" },
        value: "2.5x",
        description: { id: "Peningkatan performa melalui caching & code optimization", en: "Faster load times through optimized query and caching" }
      },
      {
        label: { id: "Agile Sprint Delivery", en: "Sprint On-Time" },
        value: "98%",
        description: { id: "Konsistensi pengiriman fitur sesuai jadwal rilis", en: "Consistent on-time sprint feature delivery" }
      }
    ],
    techStack: ["C#", "ASP.NET", "Sitefinity", "Sitecore", "Adobe CQ", "SQL Server", "Git", "Agile/Scrum"],
    featured: false
  },
  {
    id: "itb-soi-network-telepresence",
    title: "School on Internet (SOI Asia) & Network Infrastructure",
    subtitle: "Riset Multicast, Telekonferensi Internasional, Server Streaming & IPv6",
    titleEn: "School on Internet (SOI Asia) & Network Infrastructure",
    subtitleEn: "Multicast Research, International Telepresence, Streaming Servers & IPv6",
    category: "cloud",
    categoryLabel: { id: "Network & Infrastructure", en: "Network & Infrastructure" },
    period: "2015",
    clientOrOrg: "ITB & SOI Asia Consortium (Keio University Japan)",
    role: { id: "ITB SOI Partner & Infrastructure Researcher", en: "ITB SOI Partner & Infrastructure Researcher" },
    overview: {
      id: "Kolaborasi riset antar universitas terkemuka di Asia di bawah koordinasi Jepang (Keio University). Mengelola server streaming, teknologi multicast video, telekonferensi, VoIP, dan implementasi jaringan IPv6.",
      en: "Cross-university collaboration across Asia under Keio University Japan. Maintained streaming clusters, explored multicast video protocols, teleconferencing systems, VoIP, and early IPv6 deployments."
    },
    problemStatement: {
      id: "Kebutuhan transmisi audio-video kuliah real-time lintas negara dengan bandwidth terbatas di kawasan Asia-Pasifik.",
      en: "Need for real-time, low-latency distance lecture transmission across Asia-Pacific under constrained satellite and terrestrial bandwidth."
    },
    solution: {
      id: "Mengkonfigurasi multicast routing, redundansi streaming server, dan optimalisasi codec untuk menjaga transmisi siaran tetap jernih dan stabil.",
      en: "Configured resilient multicast routing, automated server failovers, and streaming codec optimizations to ensure seamless international lecture broadcasting."
    },
    architectureDetails: {
      components: [
        "Linux Server Clusters (Debian/Ubuntu)",
        "Multicast IP Routing & IPv6 Network Stack",
        "VoIP & Real-Time Video Streaming Daemons",
        "Cross-Country Satellite & Internet Uplinks"
      ],
      highlights: [
        {
          id: "Mendukung puluhan sesi kuliah interaktif internasional tanpa interupsi.",
          en: "Supported dozens of international live interactive lecture broadcasts."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Jangkauan Universitas", en: "Universities Connected" },
        value: "20+",
        description: { id: "Kampus terhubung di kawasan Asia Tenggara & Pasifik", en: "Partner campuses across Southeast Asia & Pacific" }
      },
      {
        label: { id: "Uptime Siaran", en: "Broadcast Uptime" },
        value: "99.8%",
        description: { id: "Kestabilan transmisi selama kuliah berlangsung", en: "Reliable stream stability during international lectures" }
      }
    ],
    techStack: ["Linux", "IPv6", "Multicast Protocols", "VoIP", "Video Streaming Servers", "Bash Scripting", "Networking"],
    featured: false
  },
  {
    id: "tier1-banking-superapp-assessment",
    title: "Enterprise Architecture Assessment Super App Digital Banking (Bank BUMN Tier-1)",
    subtitle: "Evaluasi Arsitektur Digital Banking, Kesiapan Cloud Adoption, & Skalabilitas Transaksi Tinggi",
    titleEn: "Enterprise Architecture Assessment for Tier-1 National Digital Banking Super App",
    subtitleEn: "Digital Banking Architecture Evaluation, Cloud Adoption Readiness & High-Throughput Scalability",
    category: "assessment",
    categoryLabel: { id: "Architecture Assessment", en: "Architecture Assessment" },
    period: "05/2023 - 07/2023",
    clientOrOrg: "Bank BUMN Tier-1 Terbesar di Indonesia",
    role: { id: "Cloud & Infrastructure Subject Matter Expert (Accenture)", en: "Cloud & Infrastructure Subject Matter Expert (Accenture)" },
    projectValue: "IDR 10.000.000.000",
    responsibilityValue: "IDR 2.000.000.000",
    evidenceNumber: "3.4",
    difficulty: "Sangat Tinggi",
    scale: "Sangat Tinggi",
    overview: {
      id: "Melaksanakan evaluasi arsitektur enterprise menyeluruh terhadap aplikasi super app digital banking perbankan nasional. Menganalisis kesiapan sistem terhadap adopsi cloud, mengevaluasi performa, keamanan, dan skalabilitas beban puncak.",
      en: "Conducted comprehensive enterprise application architecture assessment for national-scale digital banking super app. Analyzed system readiness for cloud adoption, evaluating peak-load performance, banking-grade security, and scalability."
    },
    problemStatement: {
      id: "Aplikasi super app digital banking melayani jutaan transaksi perbankan harian dengan lonjakan ekstrem pada periode gajian dan hari raya, membutuhkan audit arsitektur komprehensif untuk memastikan kesiapan transisi cloud dan ketahanan zero-failure.",
      en: "The national banking super app processes millions of daily transactions with intense traffic surges during peak periods, requiring rigorous architecture auditing to ensure seamless cloud transition and zero-failure resilience."
    },
    solution: {
      id: "Menyusun evaluasi komprehensif berbasis TOGAF dan Cloud Architecture Best Practice, mengidentifikasi bottleneck performa, merumuskan rekomendasi re-arsitektur microservices, dan menyusun peta jalan (roadmap) transformasi digital.",
      en: "Formulated an enterprise architecture evaluation based on Cloud Best Practices, identified performance bottlenecks, delivered microservice re-architecture recommendations, and established a phased cloud modernization roadmap."
    },
    architectureDetails: {
      components: [
        "High-Throughput Mobile Banking Core",
        "Microservices & API Gateway Mesh",
        "Multi-Tier Security & Compliance Gates",
        "High-Availability Relational & In-Memory Data Tier",
        "Cloud Migration & Hybrid Integration Architecture"
      ],
      highlights: [
        {
          id: "Menghasilkan dokumen blueprint rekomendasi arsitektur resmi yang diadopsi direksi IT perbankan nasional.",
          en: "Delivered formal architecture blueprint and modernization roadmap approved by IT leadership."
        },
        {
          id: "Analisis kapasitas infrastruktur untuk menangani puluhan juta pengguna aktif tanpa latensi.",
          en: "Capacity modeling designed to sustain tens of millions of active accounts with ultra-low latency."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Kesiapan Cloud Blueprint", en: "Cloud Readiness Score" },
        value: "100%",
        description: { id: "Roadmap arsitektur terpetakan secara end-to-end", en: "End-to-end architectural roadmap formulated" }
      },
      {
        label: { id: "Kritikalitas Sistem", en: "System Criticality" },
        value: "Tier-1",
        description: { id: "Super app perbankan nasional berkapasitas masif", en: "National-scale mission-critical banking super app" }
      },
      {
        label: { id: "Nilai Assessment Proyek", en: "Project Value" },
        value: "Rp 10 Miliar",
        description: { id: "Skala tanggung jawab teknis enterprise", en: "High-impact enterprise advisory scope" }
      }
    ],
    techStack: ["Enterprise Architecture", "Cloud Migration Strategy", "Microservices", "Security Audit", "Well-Architected", "High-Throughput Core", "K3 Internasional"],
    featured: true
  },
  {
    id: "islamic-bank-postmerger-assessment",
    title: "Enterprise Architecture Assessment Restrukturisasi Paska Merger Bank Syariah Terbesar",
    subtitle: "Konsolidasi Arsitektur Sistem 3 Bank Syariah, Tata Kelola IT, & Kesiapan Cloud Adoption",
    titleEn: "Enterprise Architecture Assessment for Post-Merger IT Restructuring of Largest Islamic Bank",
    subtitleEn: "System Architecture Consolidation of 3 Major Islamic Banks, IT Governance & Cloud Readiness",
    category: "assessment",
    categoryLabel: { id: "Architecture Assessment", en: "Architecture Assessment" },
    period: "10/2023 - 11/2023",
    clientOrOrg: "Bank Syariah Terbesar di Indonesia",
    role: { id: "Cloud & Infrastructure Subject Matter Expert (Accenture)", en: "Cloud & Infrastructure Subject Matter Expert (Accenture)" },
    projectValue: "IDR 10.000.000.000",
    responsibilityValue: "IDR 2.000.000.000",
    evidenceNumber: "3.4",
    difficulty: "Sangat Tinggi",
    scale: "Sangat Tinggi",
    overview: {
      id: "Melakukan assessment arsitektur aplikasi enterprise paska merger 3 bank syariah BUMN terbesar di Indonesia. Menilai integrasi sistem legacy, kepatuhan keamanan perbankan, dan menyusun rekomendasi arsitektur cloud masa depan.",
      en: "Conducted post-merger enterprise application architecture assessment for the consolidation of Indonesia's 3 largest state Islamic banks, evaluating legacy integration, security compliance, and long-term cloud readiness."
    },
    problemStatement: {
      id: "Penggabungan tiga institusi perbankan menghasilkan redundansi sistem, heterogenitas infrastruktur, dan kebutuhan mendesak untuk standarisasi arsitektur yang aman dan berkinerja tinggi.",
      en: "The merger of three large banking entities resulted in overlapping application silos, fragmented infrastructure, and an urgent requirement for a unified, resilient IT architecture."
    },
    solution: {
      id: "Mengevaluasi kesiapan cloud adoption, performa, keamanan, dan skalabilitas seluruh modul aplikasi perbankan, serta menyusun rekomendasi blueprint integrasi dan roadmap transformasi digital terpadu.",
      en: "Assessed cloud readiness, performance, security posture, and scalability across banking application stacks, providing actionable integration blueprints and a consolidated digital transformation roadmap."
    },
    architectureDetails: {
      components: [
        "Core Banking Integration & Middle Layer",
        "Consolidated Data Tier & Analytics",
        "Regulatory Compliance & Security Hardening",
        "Enterprise Integration Bus (ESB) & Microservices",
        "Cloud-Ready Target Operating Model"
      ],
      highlights: [
        {
          id: "Konsolidasi menyeluruh atas heterogenitas sistem 3 bank menjadi target architecture tunggal.",
          en: "Harmonized fragmented architectures across 3 merged banks into a unified target model."
        },
        {
          id: "Memastikan kepatuhan ketat terhadap regulasi OJK, BI, dan standar keamanan perbankan syariah.",
          en: "Ensured rigorous alignment with financial regulatory authorities and banking standards."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Cakupan Sistem Merger", en: "Consolidated Systems" },
        value: "3 Bank",
        description: { id: "Konsolidasi sistem perbankan skala nasional", en: "National-scale 3-bank system integration" }
      },
      {
        label: { id: "Kepatuhan Regulasi", en: "Compliance Rate" },
        value: "100%",
        description: { id: "Sesuai standar OJK, BI, & audit perbankan", en: "Compliant with regulatory bodies and security frameworks" }
      },
      {
        label: { id: "Nilai Proyek", en: "Project Engagement" },
        value: "Rp 10 Miliar",
        description: { id: "Assessment arsitektur skala enterprise nasional", en: "National enterprise architecture advisory engagement" }
      }
    ],
    techStack: ["Enterprise Architecture", "Banking System Consolidation", "Cloud Readiness", "IT Security Governance", "TOGAF", "K3 Internasional"],
    featured: true
  },
  {
    id: "national-energy-subsidy-assessment",
    title: "Enterprise Architecture Assessment Platform Penyaluran Energi & Subsidi Nasional",
    subtitle: "Evaluasi Arsitektur Platform Distribusi Energi Nasional & Ketahanan Beban Skala Tinggi",
    titleEn: "Enterprise Architecture Assessment for National Energy Distribution & Subsidy Platform",
    subtitleEn: "Architecture Evaluation for National Energy Distribution & High-Concurrency Resilience",
    category: "assessment",
    categoryLabel: { id: "Architecture Assessment", en: "Architecture Assessment" },
    period: "08/2023 - 09/2023",
    clientOrOrg: "Badan Usaha Milik Negara (BUMN) Sektor Energi",
    role: { id: "Cloud & Infrastructure Subject Matter Expert (Accenture)", en: "Cloud & Infrastructure Subject Matter Expert (Accenture)" },
    projectValue: "IDR 3.000.000.000",
    responsibilityValue: "IDR 500.000.000",
    evidenceNumber: "3.4",
    difficulty: "Tinggi",
    scale: "Sedang",
    overview: {
      id: "Melakukan audit dan evaluasi arsitektur enterprise platform penyaluran subsidi energi nasional untuk mendukung penyaluran subsidi energi nasional dengan volume transaksi masif di seluruh SPBU Indonesia.",
      en: "Conducted enterprise architecture evaluation for the national energy distribution & subsidy platform, ensuring robust scalability for high-throughput energy distribution and subsidy transactions across Indonesia."
    },
    problemStatement: {
      id: "Platform menghadapi lonjakan trafik bersamaan (high concurrency) dari jutaan kendaraan dan SPBU di seluruh Indonesia, memerlukan optimasi arsitektur untuk mencegah latency dan kegagalan transaksi.",
      en: "The platform experienced massive concurrent transaction spikes from millions of fuel consumers nationwide, requiring architecture optimizations to prevent query lag and transaction dropouts."
    },
    solution: {
      id: "Menganalisis kesiapan arsitektur terhadap adopsi cloud, mengevaluasi bottleneck pada API gateway, backend microservices, dan database caching, serta merumuskan rekomendasi optimasi kapasitas.",
      en: "Evaluated cloud modernization readiness, identified critical bottlenecks across API gateways and caching tiers, and provided architectural remediation blueprints for high concurrency."
    },
    architectureDetails: {
      components: [
        "High-Traffic Distributed API Gateway",
        "Transactional Backend Microservices",
        "Distributed Redis / In-Memory Cache Tier",
        "Cloud Auto-Scaling Infrastructure",
        "Real-Time Monitoring & Telemetry Mesh"
      ],
      highlights: [
        {
          id: "Rekomendasi peningkatan daya tampung konkurensi transaksi nasional.",
          en: "Architecture recommendations enabled resilient nationwide concurrent transaction loads."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Skalabilitas Trafik", en: "Traffic Scalability" },
        value: "Skala Nasional",
        description: { id: "Didesain untuk melayani jutaan transaksi SPBU", en: "Engineered for nationwide retail fuel transactions" }
      },
      {
        label: { id: "Evaluasi Arsitektur", en: "Architecture Audit" },
        value: "Komprehensif",
        description: { id: "Mencakup API, database, security, dan infra", en: "End-to-end audit across API, data, and cloud tiers" }
      },
      {
        label: { id: "Nilai Proyek", en: "Project Value" },
        value: "Rp 3 Miliar",
        description: { id: "Engagement konsultasi arsitektur strategis BUMN", en: "Strategic state-owned enterprise advisory" }
      }
    ],
    techStack: ["Cloud Architecture", "High Concurrency", "API Gateway", "Microservices", "Performance Engineering", "K3 Internasional"],
    featured: false
  },
  {
    id: "telecom-dqm-kubernetes-devops",
    title: "Infrastruktur Kubernetes & CI/CD Data Quality Management (DQM) Telekomunikasi",
    subtitle: "Pengelolaan, Assessment & Otomasi DevOps untuk Platform Data Quality Telco",
    titleEn: "Kubernetes Infrastructure & CI/CD for Telecom Data Quality Management (DQM)",
    subtitleEn: "Kubernetes Operations, Infrastructure Assessment & CI/CD Automation for Telco DQM",
    category: "devops",
    categoryLabel: { id: "DevOps & K8s", en: "DevOps & K8s" },
    period: "10/2022 - 04/2023",
    clientOrOrg: "Operator Telekomunikasi Selular Tier-1 Indonesia",
    role: { id: "DevOps Engineer (Accenture)", en: "DevOps Engineer (Accenture)" },
    projectValue: "IDR 2.000.000.000",
    responsibilityValue: "IDR 500.000.000",
    evidenceNumber: "3.4",
    difficulty: "Sedang",
    scale: "Tinggi",
    overview: {
      id: "Mengelola, melakukan assessment, dan mengoptimalkan infrastruktur klaster Kubernetes untuk sistem Data Quality Management (DQM) operator telekomunikasi selular nasional serta membangun automasi deployment pipeline CI/CD.",
      en: "Managed, assessed, and optimized Kubernetes infrastructure for the telecom operator's Data Quality Management (DQM) platform, establishing automated CI/CD deployment pipelines."
    },
    problemStatement: {
      id: "Pemrosesan data kualitas telekomunikasi bervolume terabyte memerlukan klaster Kubernetes yang stabil dengan deployment pipeline yang cepat, aman, dan minim intervensi manual.",
      en: "Processing terabytes of telecommunication telemetry data demanded robust Kubernetes stability coupled with rapid, automated, zero-error CI/CD delivery pipelines."
    },
    solution: {
      id: "Membangun automasi CI/CD, mengimplementasikan monitoring performa klaster dengan Prometheus/Grafana, melakukan troubleshooting isu infrastruktur, dan mengoptimalkan resource allocation pada pod Kubernetes.",
      en: "Built automated CI/CD pipelines, integrated Prometheus/Grafana cluster observability, resolved deep infrastructure issues, and optimized pod resource allocations."
    },
    architectureDetails: {
      components: [
        "Production Kubernetes (K8s) Cluster",
        "Automated CI/CD Delivery Pipeline",
        "Docker Containerization & Registry",
        "Prometheus & Grafana Telemetry",
        "Infrastructure as Code (IaC) Automation"
      ],
      highlights: [
        {
          id: "Peningkatan stabilitas klaster Kubernetes untuk pemrosesan data non-stop.",
          en: "Achieved continuous uptime for heavy streaming data quality processing workloads."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Uptime Klaster K8s", en: "K8s Uptime" },
        value: "99.95%",
        description: { id: "Kestabilan pemrosesan data analitik Telco", en: "High availability for mission-critical telco data" }
      },
      {
        label: { id: "Otomasi Deployment", en: "Deployment Automation" },
        value: "100% CI/CD",
        description: { id: "Eliminasi deployment manual ke cluster", en: "Fully automated pipeline into Kubernetes nodes" }
      },
      {
        label: { id: "Nilai Proyek", en: "Project Value" },
        value: "Rp 2 Miliar",
        description: { id: "Infrastruktur data skala telekomunikasi nasional", en: "National telco data infrastructure project" }
      }
    ],
    techStack: ["Kubernetes", "Docker", "DevOps", "CI/CD", "Prometheus", "Grafana", "Linux", "K3 Nasional"],
    featured: false
  },
  {
    id: "energy-logistics-aks-microservices",
    title: "Modernisasi Microservices AKS & Hybrid Connectivity On-Premise ke Cloud",
    subtitle: "Desain Arsitektur Microservices di Azure Kubernetes Service, Konektivitas Hybrid, & Tenant Migration",
    titleEn: "AKS Microservices Modernization & On-Premise to Cloud Hybrid Connectivity",
    subtitleEn: "Microservices Architecture on Azure AKS, Hybrid VPN/ExpressRoute & Tenant Migration",
    category: "cloud",
    categoryLabel: { id: "Cloud & Kubernetes", en: "Cloud & Kubernetes" },
    period: "01/2020 - Sekarang",
    clientOrOrg: "Grup Perusahaan Energi & Logistik Maritim Terintegrasi",
    role: { id: "Cloud Infrastructure & Solutions Architect (eComindo)", en: "Cloud Infrastructure & Solutions Architect (eComindo)" },
    projectValue: "IDR 1.200.000.000",
    responsibilityValue: "IDR 600.000.000",
    evidenceNumber: "3.3 / 3.22",
    difficulty: "Sedang",
    scale: "Sedang",
    overview: {
      id: "Merancang dan mengeksekusi modernisasi aplikasi logistik dari On-Premise ke arsitektur Microservices berbasis Azure Kubernetes Service (AKS), membangun jaringan hybrid secure, serta memimpin migrasi tenant Azure Cloud.",
      en: "Architected and delivered legacy-to-cloud application modernization using Azure Kubernetes Service (AKS), configured secure hybrid site-to-site connectivity, and led multi-phase Azure tenant migrations."
    },
    problemStatement: {
      id: "Aplikasi monolitik on-premise mengalami keterbatasan skalabilitas, biaya server fisik tinggi, dan ketergantungan pada koneksi jaringan lokal untuk operasional logistik pelabuhan.",
      en: "On-premise monolithic applications faced scaling constraints, high physical server maintenance costs, and lacked resilient hybrid cloud connectivity for supply chain operations."
    },
    solution: {
      id: "Membangun containerized microservices di Azure AKS, mengonfigurasi VPN hybrid secure dengan on-premise datacenter, serta melakukan maintenance berkala berbasis Azure Well-Architected Framework dan migrasi tenant minim downtime.",
      en: "Designed containerized microservices in Azure AKS, deployed hardened hybrid VPN tunnels, performed Well-Architected maintenance reviews, and executed zero-data-loss tenant migration."
    },
    architectureDetails: {
      components: [
        "Azure Kubernetes Service (AKS) Managed Cluster",
        "Site-to-Site IPsec VPN / Hybrid Networking",
        "Azure Container Registry & Key Vault",
        "Terraform Infrastructure as Code",
        "Azure Well-Architected Governance Framework"
      ],
      highlights: [
        {
          id: "Migrasi tenant Azure dan modernisasi microservices selesai tanpa interupsi operasional logistik.",
          en: "Completed tenant migration and AKS rollout with zero logistics operational interruption."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Latensi Jaringan Hybrid", en: "Hybrid Latency" },
        value: "<15ms",
        description: { id: "Konektivitas stabil antara on-premise & Azure", en: "High-speed hybrid tunnel throughput" }
      },
      {
        label: { id: "Availability Aplikasi", en: "Application SLA" },
        value: "99.9%",
        description: { id: "Uptime containerized services di Azure AKS", en: "Containerized service availability in Azure AKS" }
      },
      {
        label: { id: "Nilai Proyek", en: "Project Value" },
        value: "Rp 1.2 Miliar",
        description: { id: "Infrastruktur cloud hybrid logistik & pelabuhan", en: "Supply chain & logistics cloud modernization" }
      }
    ],
    techStack: ["Microsoft Azure", "Azure AKS", "Kubernetes", "Hybrid Cloud", "VPN Gateway", "Terraform", "FinOps", "K3 Nasional"],
    featured: false
  },
  {
    id: "life-insurance-aws-migration",
    title: "Migrasi Sistem Inti Asuransi Jiwa ke AWS Cloud Multi-AZ",
    subtitle: "Re-Arsitektur & Pemindahan Sistem Asuransi dari On-Premise ke AWS Cloud Architecture",
    titleEn: "Mission-Critical Life Insurance Core Platform Migration to AWS Cloud",
    subtitleEn: "System Re-Architecting & On-Premise to AWS Cloud Infrastructure Migration",
    category: "cloud",
    categoryLabel: { id: "AWS Cloud Migration", en: "AWS Cloud Migration" },
    period: "11/2023 - 02/2024",
    clientOrOrg: "Perusahaan Asuransi Jiwa Multinasional Global",
    role: { id: "Cloud Infrastructure & Solutions Architect (eComindo)", en: "Cloud Infrastructure & Solutions Architect (eComindo)" },
    projectValue: "IDR 900.000.000",
    responsibilityValue: "IDR 300.000.000",
    evidenceNumber: "3.5",
    difficulty: "Sedang",
    scale: "Sedang",
    overview: {
      id: "Merancang arsitektur cloud di Amazon Web Services (AWS) dan memimpin migrasi aplikasi sistem inti asuransi kritis dari infrastruktur On-Premise ke AWS Cloud sesuai standar keamanan data finansial.",
      en: "Architected AWS cloud infrastructure and led the end-to-end migration of the critical mission-critical life insurance core platform from on-premise servers to AWS adhering to strict financial data security standards."
    },
    problemStatement: {
      id: "Aplikasi asuransi pada server on-premise membutuhkan skalabilitas elastis, kepatuhan disaster recovery teruji, dan efisiensi biaya infrastruktur komputasi.",
      en: "The on-premise insurance application required automated elastic scaling, tested disaster recovery compliance, and compute infrastructure cost optimizations."
    },
    solution: {
      id: "Merancang arsitektur AWS cloud-native, melakukan re-arsitektur komponen aplikasi, menyiapkan pipeline deployment IaC, dan melaksanakan cutover migrasi dengan zero data loss.",
      en: "Designed AWS cloud architecture, restructured key components for cloud-readiness, deployed Terraform IaC templates, and executed successful cutover with zero data loss."
    },
    architectureDetails: {
      components: [
        "AWS VPC Multi-AZ High Availability Architecture",
        "Amazon EC2 / Containerized Workloads",
        "Amazon RDS Multi-AZ Database Cluster",
        "AWS IAM & KMS Security Governance",
        "CloudWatch Telemetry & Automated Backups"
      ],
      highlights: [
        {
          id: "Migrasi sistem asuransi sukses diselesaikan tepat waktu dan compliant terhadap standar asuransi global.",
          en: "Delivered on-time cutover compliant with global enterprise insurance security standards."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Integritas Migrasi Data", en: "Data Migration" },
        value: "100%",
        description: { id: "Zero data loss selama proses cutover ke AWS", en: "Zero data discrepancy during AWS cutover" }
      },
      {
        label: { id: "Efisiensi Infrastruktur", en: "Cost Efficiency" },
        value: "25%",
        description: { id: "Optimasi alokasi compute AWS dibanding server fisik", en: "Compute optimization over legacy bare-metal" }
      },
      {
        label: { id: "Nilai Proyek", en: "Project Value" },
        value: "Rp 900 Juta",
        description: { id: "Migrasi asuransi finansial tier-1", en: "Tier-1 insurance cloud transformation" }
      }
    ],
    techStack: ["AWS", "Amazon EC2", "Amazon RDS", "AWS VPC", "Cloud Migration", "Terraform", "Security Hardening", "K3 Nasional"],
    featured: false
  },
  {
    id: "capital-market-bond-platform",
    title: "Pengelolaan & Optimasi Sistem Transaksi Obligasi Pasar Modal Nasional",
    subtitle: "Pengembangan Backend, Pemeliharaan API, & Manajemen Database Obligasi Pasar Modal",
    titleEn: "Capital Market Bond Trading & Query Optimization Platform",
    subtitleEn: "Backend Development, API Maintenance & Capital Market Bond Database Management",
    category: "banking",
    categoryLabel: { id: "Capital Market & Finance", en: "Capital Market & Finance" },
    period: "09/2019 - 12/2019",
    clientOrOrg: "Otoritas Pasar Modal & Bursa Efek Nasional",
    role: { id: "Backend Programmer (eComindo)", en: "Backend Programmer (eComindo)" },
    projectValue: "IDR 900.000.000",
    responsibilityValue: "IDR 300.000.000",
    evidenceNumber: "3.3",
    difficulty: "Sedang",
    scale: "Sedang",
    overview: {
      id: "Mengelola, mengembangkan, dan memperbaiki sistem backend platform obligasi pasar modal nasional. Merancang API backend, mengelola database sekuritas, dan mengoptimalkan performa respons aplikasi pasar modal.",
      en: "Engineered and maintained backend systems for the national capital market bond trading platform, optimizing financial data queries, APIs, and securities market integrations."
    },
    problemStatement: {
      id: "Sistem obligasi pasar modal memerlukan ketepatan data finansial 100%, kueri data berkecepatan tinggi saat jam perdagangan bursa, dan stabilitas API yang andal.",
      en: "Capital market bond data required 100% financial accuracy, high-speed query performance during trading hours, and robust API reliability."
    },
    solution: {
      id: "Mengoptimalkan struktur database, melakukan perbaikan kode backend, memperbaiki bug transaksi data, dan meningkatkan kecepatan query pelaporan data obligasi.",
      en: "Optimized database structures, refactored backend logic, resolved critical data mapping bugs, and enhanced bond reporting query speeds."
    },
    architectureDetails: {
      components: [
        "Python / Adobe Flask Backend Services",
        "Financial Database Tier & Indexing",
        "Securities & Bond Transaction Feeds",
        "Secure Public & Member API Gateway"
      ],
      highlights: [
        {
          id: "Waktu muat portal obligasi turun drastis bagi pelaku dan pemangku kepentingan pasar modal Indonesia.",
          en: "Reduced query latency on the capital market bond portal for institutional stakeholders."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Akurasi Data Finansial", en: "Data Accuracy" },
        value: "100%",
        description: { id: "Integritas data obligasi dan surat utang negara", en: "Guaranteed data fidelity for capital market listings" }
      },
      {
        label: { id: "Peningkatan Query", en: "Query Boost" },
        value: "+40%",
        description: { id: "Optimasi indexing pada database sekuritas", en: "Indexing optimizations across high-volume tables" }
      },
      {
        label: { id: "Nilai Proyek", en: "Project Value" },
        value: "Rp 900 Juta",
        description: { id: "Infrastruktur pasar modal Indonesia", en: "National capital market infrastructure" }
      }
    ],
    techStack: ["Python", "Flask", "PostgreSQL", "REST APIs", "Database Optimization", "Securities Market", "K3 Nasional"],
    featured: false
  },
  {
    id: "express-logistics-ai-sdlc-github",
    title: "Enablement AI-SDLC & Otomasi CI/CD GitHub Enterprise pada Ekspedisi Nasional",
    subtitle: "Penerapan AI Developer Tools, CI/CD Pipeline Automation, & Secure Coding Framework",
    titleEn: "AI-SDLC Enablement & GitHub Enterprise CI/CD Automation for National Express Logistics",
    subtitleEn: "AI Developer Tooling, Automated CI/CD Pipelines & Secure Coding Framework Adoption",
    category: "training",
    categoryLabel: { id: "AI-SDLC & Enablement", en: "AI-SDLC & Enablement" },
    period: "03/2026 - 05/2026",
    clientOrOrg: "Perusahaan Layanan Logistik & Ekspedisi Last-Mile Nasional",
    role: { id: "Cloud Infrastructure & Solutions Architect (eComindo)", en: "Cloud Infrastructure & Solutions Architect (eComindo)" },
    projectValue: "IDR 107.200.000",
    responsibilityValue: "IDR 100.000.000",
    evidenceNumber: "3.31",
    difficulty: "Sedang",
    scale: "Rendah",
    overview: {
      id: "Memimpin implementasi program enablement AI dalam Software Development Lifecycle (AI-SDLC) menggunakan GitHub Enterprise. Menyusun panduan secure coding berbantuan AI, integrasi CI/CD, dan automasi proses development.",
      en: "Led the AI-SDLC enablement program using GitHub Enterprise at a leading national express logistics enterprise, developing AI-assisted secure coding guidelines, CI/CD automation, and developer productivity workflows."
    },
    problemStatement: {
      id: "Tim engineering logistik membutuhkan percepatan siklus rilis fitur perangkat lunak dengan tetap menjaga standar keamanan kode, konsistensi review, dan efisiensi waktu testing.",
      en: "Logistics engineering teams needed accelerated software delivery cycles while maintaining rigorous code quality, consistent reviews, and automated testing velocity."
    },
    solution: {
      id: "Mengintegrasikan AI coding assistant dalam alur kerja GitHub Enterprise, membangun automation testing di GitHub Actions, menyusun standar review kode AI, dan mendampingi adopsi tim.",
      en: "Integrated AI developer tools into GitHub Enterprise workflows, built automated GitHub Actions CI/CD pipelines, and established AI-assisted code governance standards."
    },
    architectureDetails: {
      components: [
        "GitHub Enterprise Cloud & Server Architecture",
        "GitHub Actions CI/CD Workflows",
        "AI-Assisted Coding & Code Review Policies",
        "Security Scanning (Secret Scanning & CodeQL)",
        "Developer Productivity Metrics Dashboard"
      ],
      highlights: [
        {
          id: "Peningkatan produktivitas developer dan standardisasi pipeline rilis otomatis.",
          en: "Elevated engineering velocity with automated governance and AI coding standards."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Efisiensi Waktu Coding", en: "Coding Velocity" },
        value: "+35%",
        description: { id: "Peningkatan kecepatan penulisan dan review kode", en: "Faster boilerplate and review cycle turnaround" }
      },
      {
        label: { id: "Otomasi Pipeline", en: "CI/CD Automation" },
        value: "100%",
        description: { id: "Deployment otomatis melalui GitHub Actions", en: "Automated build and test via GitHub Actions" }
      },
      {
        label: { id: "Nilai Proyek", en: "Project Value" },
        value: "Rp 107 Juta",
        description: { id: "Program transformasi AI-SDLC enterprise", en: "Enterprise AI-SDLC enablement initiative" }
      }
    ],
    techStack: ["GitHub Enterprise", "GitHub Actions", "AI-SDLC", "DevSecOps", "CodeQL", "CI/CD", "K3 Nasional"],
    featured: false
  },
  {
    id: "tier1-bank-ai-sdlc-workshop",
    title: "Workshop & Pelatihan AI-SDLC GitHub Enterprise untuk Bank Swasta Tier-1 Terkemuka",
    subtitle: "Penyusunan Materi, Praktik Hands-On, & Integrasi AI dalam Siklus Pengembangan Perangkat Lunak",
    titleEn: "AI-SDLC & GitHub Enterprise Corporate Workshop for Tier-1 Private Bank",
    subtitleEn: "Curriculum Design, Hands-On Labs & AI Integration in Banking Software Lifecycle",
    category: "training",
    categoryLabel: { id: "AI-SDLC & Training", en: "AI-SDLC & Training" },
    period: "03/2026",
    clientOrOrg: "Bank Komersial Swasta Tier-1 Terbesar di Indonesia",
    role: { id: "Enterprise Trainer & Solutions Architect (eComindo)", en: "Enterprise Trainer & Solutions Architect (eComindo)" },
    projectValue: "IDR 200.000.000",
    responsibilityValue: "IDR 100.000.000",
    evidenceNumber: "3.3",
    difficulty: "Sedang",
    scale: "Rendah",
    overview: {
      id: "Menyelenggarakan pelatihan dan workshop intensif AI-SDLC untuk engineering team bank swasta tier-1, menyusun silabus materi integrasi AI dalam coding, automasi CI/CD, dan best practice secure coding perbankan.",
      en: "Delivered an intensive enterprise AI-SDLC workshop for tier-1 private commercial bank engineering teams, crafting specialized curricula covering AI-driven development, CI/CD automation, and secure coding."
    },
    problemStatement: {
      id: "Tim pengembang perbankan memerlukan pemahaman mendalam tentang cara memanfaatkan AI secara aman dan efektif tanpa melanggar regulasi kerahasiaan dan kepatuhan perbankan.",
      en: "Banking software engineers required deep practical training on leveraging AI tools securely while maintaining strict banking data compliance and governance."
    },
    solution: {
      id: "Menyusun kurikulum workshop berbasis studi kasus perbankan, memfasilitasi hands-on lab pipeline CI/CD GitHub Enterprise, dan mendemonstrasikan teknik refactoring serta unit testing berbasis AI.",
      en: "Designed a case-study based banking curriculum, guided hands-on GitHub Enterprise CI/CD labs, and demonstrated AI-driven testing and refactoring techniques."
    },
    architectureDetails: {
      components: [
        "GitHub Enterprise Banking Workflows",
        "Automated CI/CD Pipeline Architectures",
        "Secure AI Prompting & Coding Guidelines",
        "Automated Testing & Security Gates"
      ],
      highlights: [
        {
          id: "Mendapat penilaian kepuasan peserta yang tinggi dari tim engineering perbankan terkemuka.",
          en: "Achieved top participant ratings from tier-1 enterprise banking engineers."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Tingkat Kepuasan", en: "Satisfaction Rate" },
        value: "98%",
        description: { id: "Feedback positif dari peserta workshop perbankan swasta tier-1", en: "Positive evaluation score from tier-1 banking engineering attendees" }
      },
      {
        label: { id: "Penyampaian Silabus", en: "Curriculum Delivery" },
        value: "100%",
        description: { id: "Seluruh modul hands-on lab berhasil diselesaikan", en: "100% lab exercise and module completion rate" }
      },
      {
        label: { id: "Nilai Proyek", en: "Project Value" },
        value: "Rp 200 Juta",
        description: { id: "Pelatihan teknis enterprise perbankan", en: "Tier-1 banking corporate training program" }
      }
    ],
    techStack: ["GitHub Enterprise", "AI-SDLC", "Banking CI/CD", "Secure Coding", "Unit Testing Automation", "K3 Nasional"],
    featured: false
  },
  {
    id: "sg-gov-cms-migration-tools",
    title: "Automated Migration Engine & Content ETL: Sitecore ke Sitefinity CMS",
    subtitle: "Pembangunan Tools Otomasi Migrasi Konten Pemerintah Singapura (Multi-Ministry Statutory Boards)",
    titleEn: "Automated Migration Engine & Content ETL: Sitecore to Sitefinity CMS",
    subtitleEn: "Content Migration Automation Tools for Singapore Government (Multi-Ministry Statutory Boards)",
    category: "fullstack",
    categoryLabel: { id: "Enterprise CMS & ETL", en: "Enterprise CMS & ETL" },
    period: "2017 - 2019",
    clientOrOrg: "Kementerian & Badan Otoritas Pemerintah Singapura (GovTech / Statutory Boards)",
    role: { id: "Backend Software Engineer (Xtremax)", en: "Backend Software Engineer (Xtremax)" },
    projectValue: "IDR 900.000.000",
    responsibilityValue: "IDR 300.000.000",
    evidenceNumber: "3.2",
    difficulty: "Sedang",
    scale: "Sedang",
    overview: {
      id: "Merancang dan mengembangkan tools otomasi ekstraksi, transformasi, dan loading (ETL) untuk memigrasikan ratusan ribu halaman konten, aset media, dan user data dari Sitecore CMS ke Sitefinity CMS untuk berbagai kementerian Singapura.",
      en: "Architected automated ETL data pipelines to migrate hundreds of thousands of public content pages, media libraries, and structured schemas from Sitecore to Sitefinity CMS for Singapore Government ministries."
    },
    problemStatement: {
      id: "Migrasi manual ratusan ribu halaman konten pemerintah membutuhkan waktu berbulan-bulan, risiko human error tinggi, dan potensi broken link yang merusak layanan publik digital.",
      en: "Manual content migration across government portals would take months, carried severe data inconsistency risks, and could disrupt mission-critical public services."
    },
    solution: {
      id: "Membangun migration script dan API automation tools berbasis C#/.NET untuk mengekstrak struktur halaman, memetakan taksonomi, memvalidasi integritas data, dan mengeksekusi migrasi massal otomatis.",
      en: "Constructed C#/.NET ETL scripts and API migration runners that parsed complex layout trees, mapped taxonomies, validated URL structures, and executed batch imports with zero downtime."
    },
    architectureDetails: {
      components: [
        "Custom C# / .NET Batch ETL Engine",
        "Sitecore & Sitefinity REST API Connectors",
        "Automated Schema & Media Taxonomy Mapping",
        "Data Validation & Integrity Verifier"
      ],
      highlights: [
        {
          id: "Memangkas estimasi waktu migrasi dari 6 bulan manual menjadi beberapa hari eksekusi otomatis.",
          en: "Slashed migration timeline from 6 months of manual effort to days of automated execution."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Integritas Konten", en: "Content Fidelity" },
        value: "100%",
        description: { id: "Seluruh media dan struktur URL termigrasi utuh", en: "100% media and URL taxonomy preserved" }
      },
      {
        label: { id: "Efisiensi Waktu Migrasi", en: "Time Reduction" },
        value: "10x Lebih Cepat",
        description: { id: "Otomasi dibanding proses entry manual", en: "Accelerated compared to manual page recreations" }
      },
      {
        label: { id: "Nilai Proyek", en: "Project Value" },
        value: "Rp 900 Juta",
        description: { id: "Proyek sistem CMS sektor publik Singapura", en: "Singapore public sector CMS modernization" }
      }
    ],
    techStack: ["C#", ".NET Framework", "Sitecore CMS", "Sitefinity CMS", "ETL Automation", "SQL Server", "REST APIs", "K3 Internasional"],
    featured: false
  },
  {
    id: "well-architected-assessment-enterprise",
    title: "Cloud Infrastructure Assessment Berbasis Well-Architected Framework (BUMN Konstruksi, Energi Tambang & SaaS)",
    subtitle: "Audit 5 Pilar Cloud Architecture (Reliability, Security, Performance, Cost, & Operations)",
    titleEn: "Well-Architected Framework Cloud Infrastructure Assessment (BUMN Konstruksi, Energi Tambang & SaaS)",
    subtitleEn: "5-Pillar Cloud Architecture Audit (Reliability, Security, Performance, Cost & Operations)",
    category: "assessment",
    categoryLabel: { id: "Well-Architected Assessment", en: "Well-Architected Assessment" },
    period: "2024 - 2026",
    clientOrOrg: "Konsorsium Enterprise Nasional (BUMN Karya, Energi Tambang & SaaS)",
    role: { id: "Cloud Infrastructure & Solutions Architect (eComindo)", en: "Cloud Infrastructure & Solutions Architect (eComindo)" },
    projectValue: "IDR 1.100.000.000",
    responsibilityValue: "IDR 500.000.000",
    evidenceNumber: "3.5",
    difficulty: "Sedang",
    scale: "Sedang",
    overview: {
      id: "Melakukan assessment dan audit infrastruktur cloud berkala berdasarkan 5 pilar Well-Architected Framework untuk perusahaan konstruksi BUMN, pertambangan, dan platform e-commerce POS.",
      en: "Conducted periodic cloud infrastructure audits across the 5 pillars of the Well-Architected Framework for major state-owned construction, mining, and e-commerce POS enterprises."
    },
    problemStatement: {
      id: "Perusahaan memerlukan audit independen untuk mendeteksi celah keamanan cloud, pemborosan biaya komputasi yang tidak terpakai, dan potensi risiko single point of failure pada infrastruktur produksi.",
      en: "Enterprises required independent cloud audits to identify security vulnerabilities, unoptimized cloud spending, and single-point-of-failure risks in production environments."
    },
    solution: {
      id: "Melakukan evaluasi konfigurasi cloud mendalam, analisis network topology dan IAM role, menyusun scorecard rekomendasi improvement, serta mendampingi eksekusi remediasi teknis.",
      en: "Performed deep infrastructure configuration reviews, network topology & IAM analyses, authored prioritized remediation scorecards, and guided engineering teams in technical fixes."
    },
    architectureDetails: {
      components: [
        "Azure & AWS Well-Architected Review Methodology",
        "Security & Compliance Audit Scoring",
        "Cost & Resource Utilization Analytics",
        "High Availability & Disaster Recovery Blueprint"
      ],
      highlights: [
        {
          id: "Menghasilkan rekomendasi efisiensi biaya dan mitigasi risiko keamanan kritis.",
          en: "Delivered actionable cost-saving blueprints and closed critical security findings."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Rekomendasi Efisiensi Biaya", en: "Identified Savings" },
        value: "20-30%",
        description: { id: "Potensi penghematan biaya bulanan cloud", en: "Monthly cloud spending reduction potential" }
      },
      {
        label: { id: "Audit Kepatuhan 5 Pilar", en: "5-Pillar Coverage" },
        value: "100%",
        description: { id: "Mencakup Reliability, Security, Cost, Perf, Ops", en: "Comprehensive Well-Architected compliance" }
      },
      {
        label: { id: "Klien Institusional", en: "Enterprises Audited" },
        value: "3 Klien",
        description: { id: "BUMN Konstruksi, kontraktor tambang, dan SaaS", en: "Infrastructure SOE, mining contractor, and SaaS" }
      }
    ],
    techStack: ["Well-Architected Framework", "Microsoft Azure", "AWS", "Security Auditing", "FinOps", "Cost Optimization", "K3 Nasional"],
    featured: false
  },
  {
    id: "enterprise-workshops-cloud-k8s-docker",
    title: "Pelatihan Teknis Korporat: Microservices, Cloud Native & Docker (BUMN Keuangan, Energi & Lembaga Negara)",
    subtitle: "Penyusunan Kurikulum, Hands-On Labs, & Transfer Knowledge Arsitektur Modern untuk BUMN & Instansi Pemerintah",
    titleEn: "Corporate Technical Workshops: Microservices, Cloud Native & Docker (BUMN Keuangan, Energi & Lembaga Negara)",
    subtitleEn: "Curriculum Design, Hands-On Labs & Modern Architecture Enablement for SOEs & Government",
    category: "training",
    categoryLabel: { id: "Technical Workshops", en: "Technical Workshops" },
    period: "2021 - 2025",
    clientOrOrg: "Lembaga Keuangan BUMN, BUMN Energi & Lembaga Intelijen Keuangan Negara",
    role: { id: "Enterprise Technical Trainer & Cloud Specialist", en: "Enterprise Technical Trainer & Cloud Specialist" },
    projectValue: "IDR 68.400.000",
    responsibilityValue: "IDR 68.400.000",
    evidenceNumber: "3.5 / 3.6 / 3.7",
    difficulty: "Sedang",
    scale: "Rendah",
    overview: {
      id: "Menyelenggarakan serangkaian workshop dan pelatihan teknis intensif bagi staf dan engineer di BUMN Jasa Keuangan (Microservices), BUMN Energi Nasional (Cloud Native & K8s), dan Lembaga Intelijen Keuangan Negara (Docker Containerization).",
      en: "Delivered a series of specialized technical workshops and hands-on training sessions for engineers at State Financial Services SOE (Microservices), National Energy SOE (Cloud Native & K8s), and Financial Intelligence Agency (Docker Containerization)."
    },
    problemStatement: {
      id: "Kebutuhan akselerasi kompetensi internal staf teknis institusi dalam mengadopsi arsitektur container dan cloud-native guna mendukung modernisasi sistem perusahaan.",
      en: "Institutions needed rapid internal capability uplift in modern containerization and cloud-native architecture to support digital transformation mandates."
    },
    solution: {
      id: "Merancang silabus aplikatif berbasis kasus nyata, memfasilitasi live lab deployment container dan microservices, serta membimbing praktik troubleshooting dan best practice industri.",
      en: "Designed practical, case-study-driven curricula, led interactive container deployment labs, and mentored teams on enterprise-grade troubleshooting and security."
    },
    architectureDetails: {
      components: [
        "Microservices Design Principles & API Patterns",
        "Docker Containerization & Multi-Stage Builds",
        "Kubernetes Orchestration & Pod Networking",
        "Cloud Native Architecture & Scaling"
      ],
      highlights: [
        {
          id: "Mencetak puluhan engineer bersertifikasi pemahaman container dan microservices.",
          en: "Trained dozens of enterprise engineers in container workflows and microservice patterns."
        }
      ]
    },
    metrics: [
      {
        label: { id: "Instansi Terlatih", en: "Institutions Trained" },
        value: "3 Lembaga",
        description: { id: "BUMN Keuangan, Energi, dan Lembaga Intelijen Keuangan", en: "Financial SOE, Energy SOE, and Financial Intelligence Agency" }
      },
      {
        label: { id: "Materi Praktik", en: "Hands-On Labs" },
        value: "100%",
        description: { id: "Praktik langsung deployment container & K8s", en: "Live interactive coding & container deployment labs" }
      },
      {
        label: { id: "Dukungan K3L", en: "Standard K3" },
        value: "Sesuai Standar",
        description: { id: "Memenuhi aspek K3 Nasional & best practice", en: "Compliant with national safety and training norms" }
      }
    ],
    techStack: ["Microservices", "Docker", "Kubernetes", "Cloud Native", "Container Security", "Linux", "K3 Nasional"],
    featured: false
  }
];

export const experiencesData: Experience[] = [
  {
    id: "exp-ecomindo-current",
    role: "Information Technology Consultant",
    roleEn: "Information Technology Consultant",
    company: "eComindo",
    location: "Jakarta, Indonesia",
    period: "Oktober 2023 - Sekarang",
    periodEn: "October 2023 - Present",
    duration: "2 tahun 11 bulan",
    durationEn: "2 yrs 11 mos",
    isCurrent: true,
    summary: {
      id: "Memimpin perancangan solusi cloud kritis menggunakan Azure, AWS, dan Hybrid. Menerapkan best practices cost engineering, arsitektur Cloud Native berbasis Kubernetes, dan metodologi Agile DevOps.",
      en: "Leading high-critical cloud solutions across Azure, AWS, and Hybrid environments. Driving IT cost engineering best practices, Cloud Native Kubernetes architectures, and Agile DevOps methodologies."
    },
    achievements: [
      {
        id: "Mengembangkan solusi cloud untuk proses bisnis kritikal menggunakan arsitektur Azure, AWS, dan Hybrid.",
        en: "Developed robust cloud solutions for critical business processes utilizing Azure, AWS, and Hybrid technologies."
      },
      {
        id: "Menerapkan best practices arsitektur teknologi untuk efisiensi biaya operasional (FinOps) dan skalabilitas.",
        en: "Implemented technology architecture best practices to improve operational cost efficiency and scalability."
      },
      {
        id: "Membangun Cloud Native Architecture berbasis Kubernetes cluster, otomasi CI/CD, dan metodologi Agile.",
        en: "Built Cloud Native Architecture using Kubernetes orchestration, CI/CD automation, and Agile delivery."
      }
    ],
    technologies: ["Microsoft Azure", "AWS", "Kubernetes", "DevOps", "Docker", "Terraform", "FinOps", "Cost Engineering"]
  },
  {
    id: "exp-accenture",
    role: "Cloud Solutions Architect Specialist",
    roleEn: "Cloud Solutions Architect Specialist",
    company: "Accenture",
    location: "Jakarta, Indonesia",
    period: "Oktober 2021 - November 2023",
    periodEn: "October 2021 - November 2023",
    duration: "2 tahun 2 bulan",
    durationEn: "2 yrs 2 mos",
    isCurrent: false,
    summary: {
      id: "Berperan sebagai Cloud Solutions Architect Specialist dalam mendeliver solusi Kubernetes ter-containerize dan melakukan migrasi/transformasi cloud untuk klien berskala internasional pada berbagai industri, termasuk Supply Chain, Energi & Pertambangan, Asuransi, Telekomunikasi, dan Perbankan Pemerintahan.",
      en: "Served as a Cloud Solutions Architect Specialist delivering containerized Kubernetes solutions and leading cloud migration/transformation projects across global consulting clients in Supply Chain, Energy & Mining, Insurance, Telco, and Government Banking industries."
    },
    achievements: [
      {
        id: "Public Cloud Solutions Architect (Supply Chain Internasional): Bekerja sama dengan tim global mendeliver solusi container Azure Kubernetes Service (AKS) dan Hybrid Cloud Infrastructure yang terintegrasi.",
        en: "Public Cloud Solutions Architect (International Supply Chain): Collaborated globally to deliver containerized Azure Kubernetes Service (AKS) and integrated Hybrid Cloud Infrastructure."
      },
      {
        id: "Cloud Migration & Transformation (Energi & Asuransi): Melakukan transformasi digital memanfaatkan Azure Cloud & Kubernetes sebagai infrastruktur hybrid dan sinkronisasi Hybrid Active Directory lintas organisasi holding.",
        en: "Cloud Migration & Transformation (Energy & Insurance): Enabled digital transformation using Azure Cloud and Kubernetes as hybrid infrastructure alongside on-premise solutions, incorporating Hybrid Active Directory."
      },
      {
        id: "DevOps Engineer (Telco): Melakukan pemeliharaan infrastruktur dan pembaruan Kubernetes untuk sistem Data Quality Management.",
        en: "DevOps Engineer (Telco): Executed infrastructure maintenance and updates for Data Quality Management using Kubernetes and on-premise environments."
      },
      {
        id: "Infra & Network Engineer (Gov's Bank): Melakukan assessment arsitektur komprehensif pada aplikasi, database, dan infrastruktur untuk meningkatkan performa, resiliensi, dan kepatuhan.",
        en: "Infra & Network Engineer (Gov's Bank): Conducted comprehensive application, database, and infrastructure assessments to improve performance, resiliency, and compliance."
      }
    ],
    technologies: ["Cloud Architecture", "DevOps Engineering", "Kubernetes", "Azure Cloud", "Azure Migrate", "Hybrid Cloud", "Active Directory", "Security Assessment"]
  },
  {
    id: "exp-ecomindo-assoc",
    role: "Associate Programmer / Cloud Architect Expert",
    roleEn: "Associate Programmer / Cloud Architect Expert",
    company: "eComindo",
    location: "Greater Jakarta Area, Indonesia",
    period: "September 2019 - September 2021",
    periodEn: "September 2019 - September 2021",
    duration: "2 tahun 1 bulan",
    durationEn: "2 yrs 1 mo",
    isCurrent: false,
    summary: {
      id: "Menyediakan solusi inovatif dalam Cloud Infrastructure, Machine Learning, dan Data Analytics. Berkolaborasi dengan tim lintas fungsi untuk mengoptimalkan operasional bisnis klien.",
      en: "Delivered cutting-edge solutions in Cloud Infrastructure, Machine Learning, and Data Analytics, driving digital transformation and operational performance."
    },
    achievements: [
      {
        id: "Meraih peningkatan kepuasan klien sebesar 20% dan pengurangan biaya operasional sebesar 15% melalui implementasi proyek yang terstruktur.",
        en: "Achieved a 20% increase in client satisfaction and a 15% reduction in operational expenses through successful implementations."
      },
      {
        id: "Mengimplementasikan strategi arsitektur cloud untuk meningkatkan skalabilitas dan performa aplikasi klien.",
        en: "Implemented cloud architecture strategies enhancing scalability and throughput for enterprise clients."
      },
      {
        id: "Membangun modul machine learning dan analitik data untuk pengambilan keputusan berbasis data.",
        en: "Developed machine learning modules and predictive data analytics for data-driven strategic decisions."
      }
    ],
    technologies: ["Machine Learning", "Data Analytics", "Cloud Infrastructure", "Python", "PostgreSQL", "Docker"]
  },
  {
    id: "exp-xtremax",
    role: "Back End Developer",
    roleEn: "Back End Developer",
    company: "Xtremax",
    location: "Bandung Area, West Java, Indonesia",
    period: "Agustus 2017 - Februari 2019",
    periodEn: "August 2017 - February 2019",
    duration: "1 tahun 7 bulan",
    durationEn: "1 yr 7 mos",
    isCurrent: false,
    summary: {
      id: "Mengembangkan aplikasi web skala enterprise menggunakan teknologi Microsoft (C#, ASP.NET) dan CMS enterprise kelas dunia (Sitecore, Sitefinity, Adobe CQ).",
      en: "Developed scalable web applications utilizing Microsoft technologies (C#, ASP.NET) and enterprise CMS suites (Sitecore, Sitefinity, Adobe CQ)."
    },
    achievements: [
      {
        id: "Mengembangkan aplikasi web backend handal dengan arsitektur microservices dan RESTful endpoints.",
        en: "Engineered resilient backend services and high-throughput REST APIs."
      },
      {
        id: "Mengintegrasikan berbagai platform CMS enterprise untuk menyajikan web portal yang dinamis dan engaging.",
        en: "Integrated enterprise CMS platforms to deliver engaging, high-performance web portals."
      },
      {
        id: "Menerapkan siklus Agile Software Development (Scrum) bersama tim lintas fungsi.",
        en: "Collaborated in multi-functional Agile sprints to accelerate time-to-market."
      }
    ],
    technologies: ["C#", "ASP.NET", "Sitefinity", "Sitecore", "Adobe CQ", "Microsoft SQL Server", "Agile Scrum"]
  },
  {
    id: "exp-kara-catra",
    role: "Chief Technology Officer (CTO)",
    roleEn: "Chief Technology Officer (CTO)",
    company: "PT Kara Catra Ganesha",
    location: "Bandung Area, West Java, Indonesia",
    period: "Januari 2017 - Juni 2017",
    periodEn: "January 2017 - June 2017",
    duration: "6 bulan",
    durationEn: "6 mos",
    isCurrent: false,
    summary: {
      id: "Membangun platform teknologi dan infrastruktur IT terdepan untuk memecahkan permasalahan akses dan efisiensi pendidikan.",
      en: "Built a modern technology platform and scalable IT infrastructure to resolve educational access and delivery challenges."
    },
    achievements: [
      {
        id: "Memimpin strategi arsitektur teknologi, pemilihan stack, dan manajemen infrastruktur platform.",
        en: "Led technology architecture strategy, stack evaluation, and platform infrastructure provisioning."
      }
    ],
    technologies: ["Tech Leadership", "Infrastructure Architecture", "System Design", "DevOps"]
  },
  {
    id: "exp-anabatic",
    role: "Programmer",
    roleEn: "Programmer",
    company: "PT Anabatic Technologies Tbk / PT Aristi Jasadata",
    location: "Summarecon Serpong, Indonesia",
    period: "Mei 2016 - Agustus 2016",
    periodEn: "May 2016 - August 2016",
    duration: "4 bulan",
    durationEn: "4 mos",
    isCurrent: false,
    summary: {
      id: "Riset dan pengembangan sistem core banking dari Mifos Open Source, migrasi database MySQL ke PostgreSQL, dan backend Java Spring Framework.",
      en: "R&D for open-source core banking (Mifos), large scale database migration from MySQL to PostgreSQL, and Java Spring backend services."
    },
    achievements: [
      {
        id: "Melakukan migrasi skema database dari MySQL ke PostgreSQL beserta views dan fungsi pendukung perbankan.",
        en: "Migrated complex database schemas from MySQL to PostgreSQL including transactional financial views."
      },
      {
        id: "Mengimplementasikan fitur backend menggunakan Java Spring Framework.",
        en: "Implemented secure backend financial logic using Java Spring framework."
      }
    ],
    technologies: ["Java", "Spring Framework", "PostgreSQL", "MySQL", "Core Banking", "Mifos"]
  }
];

export const certificationsData: Certification[] = [
  {
    id: "cert-azure-arch",
    name: "Microsoft Certified: Azure Solutions Architect Expert",
    officialTitle: "Sertifikat Ahli Microsoft Certified: Azure Solutions Architect Expert",
    issuer: "Microsoft",
    level: "Expert",
    category: "microsoft",
    period: "07/2020 - 07/2027",
    durationHours: "Lama pendidikan 100-240 Jam",
    location: "Jakarta, DKI Jakarta, Indonesia",
    learningTopics: [
      "Design identity, governance, and monitoring solutions",
      "Design data storage solutions",
      "Design business continuity solutions",
      "Design infrastructure solutions"
    ],
    evidence: "ADA",
    evidenceNumber: "1.6.7",
    badgeColor: "from-blue-600 to-cyan-500",
    code: "AZ-305 / Solutions Architect Expert"
  },
  {
    id: "cert-devops-expert",
    name: "Microsoft Certified: Azure DevOps Engineer Expert",
    officialTitle: "Sertifikat Ahli Microsoft Certified: Azure DevOps Engineer Expert",
    issuer: "Microsoft",
    level: "Expert",
    category: "microsoft",
    period: "01/2026 - 01/2027",
    durationHours: "Lama pendidikan 100-240 Jam",
    location: "Jakarta, DKI Jakarta, Indonesia",
    learningTopics: [
      "Design and implement processes and communications",
      "Design and implement a source control strategy",
      "Design and implement build and release pipelines",
      "Develop a security and compliance plan",
      "Implement an instrumentation and telemetry strategy"
    ],
    evidence: "ADA",
    evidenceNumber: "1.6.13",
    badgeColor: "from-indigo-600 to-blue-500",
    code: "AZ-400 / DevOps Engineer Expert"
  },
  {
    id: "cert-cncf-cka",
    name: "CNCF Certified Kubernetes Administrator (CKA)",
    officialTitle: "Sertifikat Ahli CNCF Certified Kubernetes Administrator",
    issuer: "Linux Foundation / CNCF",
    level: "Expert",
    category: "cncf",
    period: "07/2021 - 07/2024",
    durationHours: "Lama pendidikan 100-240 Jam",
    location: "Jakarta, DKI Jakarta, Indonesia",
    learningTopics: [
      "Cluster Architecture, Installation & Configuration",
      "Workloads & Scheduling (Deployments, DaemonSets, Resource limits)",
      "Services & Networking (Ingress, CoreDNS, CNI plugins)",
      "Storage (Persistent Volumes, StorageClasses, Dynamic provisioning)",
      "Troubleshooting (Cluster components, worker nodes, netpol, app logs)"
    ],
    evidence: "ADA",
    evidenceNumber: "1.6.12",
    badgeColor: "from-blue-600 to-indigo-700",
    code: "CKA / Kubernetes Administrator"
  },
  {
    id: "cert-gcp-pca",
    name: "Google Cloud Certified: Professional Cloud Architect",
    officialTitle: "Sertifikat Ahli Google Cloud Certified: Professional Cloud Architect",
    issuer: "Google",
    level: "Professional",
    category: "google",
    period: "10/2022 - 10/2024",
    durationHours: "Lama pendidikan 100-240 Jam",
    location: "Jakarta, DKI Jakarta, Indonesia",
    learningTopics: [
      "Designing and planning a cloud solution architecture",
      "Managing and provisioning solution infrastructure",
      "Designing for security and compliance",
      "Analyzing and optimizing technical and business processes",
      "Managing implementation of cloud architecture",
      "Ensuring solution and operations reliability"
    ],
    evidence: "ADA",
    evidenceNumber: "1.6.11",
    badgeColor: "from-emerald-600 to-teal-500",
    code: "GCP-PCA / Professional Cloud Architect"
  },
  {
    id: "cert-azure-admin",
    name: "Microsoft Certified: Azure Administrator Associate",
    officialTitle: "Sertifikat Ahli Microsoft Certified: Azure Administrator Associate",
    issuer: "Microsoft",
    level: "Associate",
    category: "microsoft",
    period: "10/2025 - 10/2027",
    durationHours: "Lama pendidikan 36-100 Jam",
    location: "Jakarta, DKI Jakarta, Indonesia",
    learningTopics: [
      "Manage Azure identities and governance",
      "Implement and manage storage",
      "Deploy and manage Azure compute resources",
      "Implement and manage virtual networking",
      "Monitor and maintain Azure resources"
    ],
    evidence: "ADA",
    evidenceNumber: "1.6.1",
    badgeColor: "from-blue-600 to-cyan-600",
    code: "AZ-104 / Azure Administrator"
  },
  {
    id: "cert-aws-saa",
    name: "AWS Certified Solutions Architect - Associate",
    officialTitle: "Sertifikat Ahli AWS Certified Solutions Architect - Associate",
    issuer: "Amazon (AWS)",
    level: "Associate",
    category: "aws",
    period: "01/2022 - 01/2025",
    durationHours: "Lama pendidikan 36-100 Jam",
    location: "Jakarta, DKI Jakarta, Indonesia",
    learningTopics: [
      "Compute: Amazon EC2 (instances, pricing, auto-scaling), AWS Lambda (serverless), and ECS/EKS (containers)",
      "Storage: Amazon S3 (storage classes, lifecycle policies), EBS (volume types), EFS, and FSx",
      "Networking: Amazon VPC (subnets, route tables, IGW/NAT), Route 53 (DNS), CloudFront (CDN), and Global Accelerator",
      "Databases: Amazon RDS (relational), DynamoDB (NoSQL), Aurora, and ElastiCache",
      "Security: Identity and Access Management (IAM), AWS KMS (encryption), AWS Shield (DDoS), and WAF",
      "Integration: Amazon SQS (queuing), SNS (notifications), and EventBridge (event-driven)",
      "Management: CloudWatch (monitoring), CloudTrail (auditing), and CloudFormation (IaC)"
    ],
    evidence: "ADA",
    evidenceNumber: "1.6.9",
    badgeColor: "from-amber-500 to-orange-600",
    code: "SAA-C03 / AWS Solutions Architect"
  },
  {
    id: "cert-alibaba-cn",
    name: "Alibaba Cloud Associate: Cloud Native",
    officialTitle: "Sertifikat Ahli Alibaba Cloud Associate Cloud Native",
    issuer: "Alibaba Cloud",
    level: "Associate",
    category: "alibaba",
    period: "01/2023 - 01/2025",
    durationHours: "Lama pendidikan 36-100 Jam",
    location: "Jakarta, DKI Jakarta, Indonesia",
    learningTopics: [
      "Alibaba Cloud Container Service (ACK) & Container Registry Service (ACR)",
      "Designing and developing architectures related to cloud native applications",
      "Microservices and container security solutions",
      "High availability and orchestration on Alibaba Cloud"
    ],
    evidence: "ADA",
    evidenceNumber: "1.6.10",
    badgeColor: "from-orange-500 to-amber-600",
    code: "ACA-CN / Cloud Native Associate"
  },
  {
    id: "cert-accenture-mta",
    name: "MTA Program: Technology Architect Associate",
    officialTitle: "Sertifikat Kompetensi MTA Program: Technology Architect Associate",
    issuer: "Accenture",
    level: "Associate",
    category: "accenture",
    period: "03/2022",
    durationHours: "Lama pendidikan 36-100 Jam",
    location: "Jakarta, DKI Jakarta, Indonesia",
    learningTopics: [
      "Cloud architecture, enterprise systems, software integration, and AI-driven solutions",
      "Scalable, secure, and modern IT system delivery",
      "Hands-on training with expert mentorship across microservices, DevOps, and CI/CD",
      "Specialized multi-cloud platforms (AWS, Azure, SAP BTP)"
    ],
    evidence: "TIDAK ADA",
    badgeColor: "from-purple-600 to-indigo-600",
    code: "Accenture MTA / Tech Architect"
  },
  {
    id: "cert-azure-ai",
    name: "Microsoft Certified: Azure AI Fundamentals",
    officialTitle: "Sertifikat Ahli Microsoft Certified: Azure AI Fundamentals",
    issuer: "Microsoft",
    level: "Fundamentals",
    category: "microsoft",
    period: "02/2022",
    durationHours: "Lama pendidikan s/d 36 Jam",
    location: "Jakarta, DKI Jakarta, Indonesia",
    learningTopics: [
      "Describe Artificial Intelligence workloads and considerations",
      "Describe fundamental principles of machine learning on Azure",
      "Describe features of computer vision workloads on Azure",
      "Describe features of Natural Language Processing (NLP) workloads on Azure",
      "Describe features of generative AI workloads on Azure"
    ],
    evidence: "ADA",
    evidenceNumber: "1.6.3",
    badgeColor: "from-sky-500 to-blue-600",
    code: "AI-900 / Azure AI Fundamentals"
  },
  {
    id: "cert-azure-data",
    name: "Microsoft Certified: Azure Data Fundamentals",
    officialTitle: "Sertifikat Ahli Microsoft Certified: Azure Data Fundamentals",
    issuer: "Microsoft",
    level: "Fundamentals",
    category: "microsoft",
    period: "02/2022",
    durationHours: "Lama pendidikan s/d 36 Jam",
    location: "Jakarta, DKI Jakarta, Indonesia",
    learningTopics: [
      "Describe core data concepts",
      "Identify considerations for relational data on Azure",
      "Describe considerations for working with non-relational data on Azure",
      "Describe an analytics workload on Azure"
    ],
    evidence: "ADA",
    evidenceNumber: "1.6.4",
    badgeColor: "from-cyan-600 to-teal-500",
    code: "DP-900 / Azure Data Fundamentals"
  },
  {
    id: "cert-azure-fundamentals",
    name: "Microsoft Certified: Azure Fundamentals",
    officialTitle: "Sertifikat Ahli Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    level: "Fundamentals",
    category: "microsoft",
    period: "02/2022",
    durationHours: "Lama pendidikan s/d 36 Jam",
    location: "Jakarta, DKI Jakarta, Indonesia",
    learningTopics: [
      "Describe cloud concepts",
      "Describe Azure architecture and services",
      "Describe Azure management and governance"
    ],
    evidence: "ADA",
    evidenceNumber: "1.6.5",
    badgeColor: "from-blue-500 to-indigo-600",
    code: "AZ-900 / Azure Fundamentals"
  },
  {
    id: "cert-azure-security",
    name: "Microsoft Certified: Security, Compliance, and Identity Fundamentals",
    officialTitle: "Sertifikat Ahli Microsoft Certified: Security, Compliance, and Identity Fundamentals",
    issuer: "Microsoft",
    level: "Fundamentals",
    category: "microsoft",
    period: "02/2022",
    durationHours: "Lama pendidikan s/d 36 Jam",
    location: "Jakarta, DKI Jakarta, Indonesia",
    learningTopics: [
      "Describe the concepts of security, compliance, and identity",
      "Describe the capabilities of Microsoft Entra",
      "Describe the capabilities of Microsoft security solutions",
      "Describe the capabilities of Microsoft compliance solutions"
    ],
    evidence: "ADA",
    evidenceNumber: "1.6.6",
    badgeColor: "from-rose-500 to-indigo-600",
    code: "SC-900 / Security & Identity"
  },
  {
    id: "cert-gcp-cdl",
    name: "Google Cloud Certified: Cloud Digital Leader",
    officialTitle: "Sertifikat Ahli Google Cloud Certified: Cloud Digital Leader",
    issuer: "Google",
    level: "Fundamentals",
    category: "google",
    period: "06/2022 - 06/2025",
    durationHours: "Lama pendidikan s/d 36 Jam",
    location: "Jakarta, DKI Jakarta, Indonesia",
    learningTopics: [
      "Digital transformation with Google Cloud",
      "Exploring data transformation with Google Cloud",
      "Innovating with Google Cloud artificial intelligence",
      "Modernizing infrastructure and applications with Google Cloud",
      "Trust and security with Google Cloud",
      "Scaling with Google Cloud operations"
    ],
    evidence: "ADA",
    evidenceNumber: "1.6.8",
    badgeColor: "from-emerald-500 to-teal-600",
    code: "GCP-CDL / Cloud Digital Leader"
  }
];

export const publicationsData: Publication[] = [
  {
    id: "pub-cka-contekan",
    title: "Buku Contekan: Certified Kubernetes Administrator",
    type: "Buku Panduan Teknis IT",
    typeEn: "Technical IT Guidebook",
    description: {
      id: "Buku panduan praktis dan cheatsheet komprehensif untuk penguasaan arsitektur Kubernetes cluster, troubleshooting jaringan k8s, manajemen pod, etcd backup, dan persiapan ujian sertifikasi CKA.",
      en: "A comprehensive practical handbook and cheatsheet covering Kubernetes architecture, cluster troubleshooting, pod networking, etcd backups, and CKA exam mastery."
    },
    topics: ["Kubernetes", "CKA Exam", "DevOps", "Cluster Administration", "Container Orchestration"]
  },
  {
    id: "pub-terapi-jiwa",
    title: "Terapi Jiwa: Usia-usia Dewasa",
    type: "Buku Pengembangan Diri & Refleksi",
    typeEn: "Personal Growth & Self-Reflection Book",
    description: {
      id: "Karya tulis reflektif mengenai kesehatan mental, adaptasi fase kedewasaan, manajemen ekspektasi karir, dan keseimbangan spiritual di tengah dinamika kehidupan modern.",
      en: "A reflective work addressing emotional resilience, adult life transitions, career mindset balancing, and psychological well-being in modern fast-paced professional life."
    },
    topics: ["Mental Resilience", "Adult Life Transitions", "Personal Growth", "Mindfulness"]
  }
];

export const educationData: Education[] = [
  {
    id: "edu-ppi",
    degree: "Engineer's Degree (Ir.)",
    field: "Pendidikan Profesi Insinyur",
    institution: "Universitas Hasanuddin",
    period: "2026",
    notes: "Gelar Profesi Insinyur (Ir.) Resmi Terakreditasi"
  },
  {
    id: "edu-master",
    degree: "Master's Degree (M.M.)",
    field: "Business Administration and Management",
    institution: "Universitas Bakrie",
    period: "2023 - 2025",
    notes: "Fokus pada Strategic IT Management, Financial Engineering, and Business Leadership"
  },
  {
    id: "edu-bachelor",
    degree: "Bachelor's Degree (S.T.)",
    field: "Teknik Informatika / Computer Science",
    institution: "Institut Teknologi Bandung (ITB)",
    period: "2013 - 2017",
    notes: "Alumni Informatika ITB - Fokus pada Software Engineering, Networking & Distributed Systems"
  },
  {
    id: "edu-sma",
    degree: "High School Diploma",
    field: "Ilmu Pengetahuan Alam (IPA / Science)",
    institution: "SMAN 78 Jakarta",
    period: "2010 - 2013",
    notes: "Prestasi Olimpiade Fisika & Kompetisi Akademik"
  }
];

export const honorsData: HonorAward[] = [
  {
    id: "honor-1",
    title: "First Place Islamic Knowledge Quiz",
    event: "Jakarta School Islamic Festival",
    rank: "Juara 1 (1st Place)"
  },
  {
    id: "honor-2",
    title: "2nd Place Physics Olympiad Jakarta",
    event: "Olimpiade Sains Bidang Fisika DKI Jakarta",
    rank: "Juara 2 (2nd Place)"
  },
  {
    id: "honor-3",
    title: "Jakarta Contingent for National Physics Olympiad",
    event: "Kontingen DKI Jakarta untuk Olimpiade Fisika Tingkat Nasional",
    rank: "National Contingent"
  }
];

export const skillGroupsData: SkillGroup[] = [
  {
    id: "cloud-architecture",
    category: { id: "Cloud Architecture", en: "Cloud Architecture" },
    iconName: "Cloud",
    summary: {
      id: "Desain arsitektur cloud enterprise multi-cloud (Azure, AWS, GCP), hybrid networking berkinerja tinggi, governance landing zones, serta optimasi biaya FinOps.",
      en: "Enterprise multi-cloud architecture (Azure, AWS, GCP), high-performance hybrid networking, landing zone governance, and FinOps cost optimization."
    },
    skills: [
      {
        name: "Microsoft Azure (Expert)",
        level: 98,
        experienceYears: "6+ thn",
        description: {
          id: "AKS, Enterprise Landing Zones, ARM/Bicep Templates, Virtual WAN, Azure Monitor, Private Endpoints & Key Vault",
          en: "AKS, Enterprise Landing Zones, ARM/Bicep Templates, Virtual WAN, Azure Monitor, Private Endpoints & Key Vault"
        },
        tags: ["Azure AKS", "Landing Zones", "Bicep", "Virtual WAN", "Key Vault", "Cost Management"]
      },
      {
        name: "Amazon Web Services (AWS)",
        level: 92,
        experienceYears: "5+ thn",
        description: {
          id: "Amazon EKS, EC2 Multi-AZ, VPC Peering, RDS Multi-AZ, S3 Lifecycle, IAM Governance, CloudFront CDN",
          en: "Amazon EKS, EC2 Multi-AZ, VPC Peering, RDS Multi-AZ, S3 Lifecycle, IAM Governance, CloudFront CDN"
        },
        tags: ["AWS EKS", "EC2", "RDS Multi-AZ", "VPC", "IAM", "CloudWatch", "Terraform"]
      },
      {
        name: "Google Cloud Platform (GCP)",
        level: 88,
        experienceYears: "4+ thn",
        description: {
          id: "GCP Professional Cloud Architect, Google Kubernetes Engine (GKE), Cloud SQL, IAM, Cloud Operations",
          en: "GCP Professional Cloud Architect, Google Kubernetes Engine (GKE), Cloud SQL, IAM, Cloud Operations"
        },
        tags: ["GKE", "Cloud SQL", "GCP VPC", "IAM", "Cloud Operations"]
      },
      {
        name: "Hybrid Cloud & Networking",
        level: 94,
        experienceYears: "6+ thn",
        description: {
          id: "Azure ExpressRoute, AWS DirectConnect, Site-to-Site IPsec VPN, Transit Gateway, IPv6 & Multicast routing",
          en: "Azure ExpressRoute, AWS DirectConnect, Site-to-Site IPsec VPN, Transit Gateway, IPv6 & Multicast routing"
        },
        tags: ["ExpressRoute", "Site-to-Site VPN", "Transit Gateway", "IPv6", "BGP"]
      },
      {
        name: "Cloud Cost Engineering / FinOps",
        level: 95,
        experienceYears: "5+ thn",
        description: {
          id: "Resource right-sizing, Spot/Reserved Instance strategies, Infracost automated CI checks, Cloud FinOps audits",
          en: "Resource right-sizing, Spot/Reserved Instance strategies, Infracost automated CI checks, Cloud FinOps audits"
        },
        tags: ["FinOps", "Cost Right-Sizing", "Infracost", "Reserved Instances", "Tagging Policy"]
      },
      {
        name: "Well-Architected Framework Assessment",
        level: 96,
        experienceYears: "6+ thn",
        description: {
          id: "Audit 5 Pilar (Reliability, Security, Cost Optimization, Performance Efficiency, Operational Excellence)",
          en: "5-Pillar Audits (Reliability, Security, Cost Optimization, Performance Efficiency, Operational Excellence)"
        },
        tags: ["5 Pillars", "Reliability", "Security Hardening", "Operational Excellence"]
      }
    ]
  },
  {
    id: "devops-tools",
    category: { id: "DevOps Tools", en: "DevOps Tools" },
    iconName: "Terminal",
    summary: {
      id: "Otomasi pipeline CI/CD, cluster orchestration Kubernetes bersertifikasi CKA, Infrastructure as Code (IaC), dan observabilitas end-to-end.",
      en: "CI/CD pipeline automation, CKA-certified Kubernetes orchestration, Infrastructure as Code (IaC), and end-to-end observability."
    },
    skills: [
      {
        name: "Kubernetes (K8s / CKA Certified)",
        level: 96,
        experienceYears: "6+ thn",
        description: {
          id: "Cluster administration, Helm chart packaging, NGINX/Envoy Ingress, Calico network policies, ArgoCD GitOps",
          en: "Cluster administration, Helm chart packaging, NGINX/Envoy Ingress, Calico network policies, ArgoCD GitOps"
        },
        tags: ["CKA", "Kubernetes", "Helm", "Calico CNI", "ArgoCD", "Ingress Controller"]
      },
      {
        name: "Docker & Container Security",
        level: 98,
        experienceYears: "7+ thn",
        description: {
          id: "Multi-stage builds, rootless container runtimes, distroless base images, vulnerability scanning (Trivy), registry governance",
          en: "Multi-stage builds, rootless container runtimes, distroless base images, vulnerability scanning (Trivy), registry governance"
        },
        tags: ["Docker", "Multi-stage", "Distroless", "Trivy", "Container Security"]
      },
      {
        name: "CI/CD & GitOps Automation",
        level: 95,
        experienceYears: "7+ thn",
        description: {
          id: "GitHub Actions, Azure DevOps Server/Cloud Pipelines, GitLab CI/CD, automated testing & deployment gates",
          en: "GitHub Actions, Azure DevOps Server/Cloud Pipelines, GitLab CI/CD, automated testing & deployment gates"
        },
        tags: ["GitHub Actions", "Azure Pipelines", "GitLab CI", "GitOps", "Deployment Gates"]
      },
      {
        name: "Infrastructure as Code (IaC)",
        level: 94,
        experienceYears: "6+ thn",
        description: {
          id: "Terraform (HCL), Ansible automation playbooks, ARM & Bicep templates, Pulumi, modular state management",
          en: "Terraform (HCL), Ansible automation playbooks, ARM & Bicep templates, Pulumi, modular state management"
        },
        tags: ["Terraform", "Ansible", "Bicep", "ARM Templates", "Remote State"]
      },
      {
        name: "Monitoring & Observability",
        level: 92,
        experienceYears: "5+ thn",
        description: {
          id: "Prometheus metrics scrapers, Grafana dashboards, Datadog APM, OpenTelemetry, centralized logging with ELK",
          en: "Prometheus metrics scrapers, Grafana dashboards, Datadog APM, OpenTelemetry, centralized logging with ELK"
        },
        tags: ["Prometheus", "Grafana", "Datadog", "OpenTelemetry", "ELK Stack"]
      },
      {
        name: "DevSecOps & Code Governance",
        level: 92,
        experienceYears: "5+ thn",
        description: {
          id: "SonarQube quality gates, CodeQL static code analysis, HashiCorp Vault secrets orchestration, secret scanning",
          en: "SonarQube quality gates, CodeQL static code analysis, HashiCorp Vault secrets orchestration, secret scanning"
        },
        tags: ["SonarQube", "CodeQL", "HashiCorp Vault", "Secret Scanning", "SAST/DAST"]
      }
    ]
  },
  {
    id: "languages",
    category: { id: "Languages", en: "Languages" },
    iconName: "Code2",
    summary: {
      id: "Penguasaan bahasa pemrograman backend enterprise, scripting otomasi, perancangan database relasional, dan fullstack modern.",
      en: "Mastery of enterprise backend programming languages, automation scripting, relational databases, and modern fullstack tooling."
    },
    skills: [
      {
        name: "C# & .NET Core / ASP.NET",
        level: 94,
        experienceYears: "7+ thn",
        description: {
          id: "Enterprise microservices, high-throughput REST APIs, Entity Framework Core, LINQ, asynchronous concurrency",
          en: "Enterprise microservices, high-throughput REST APIs, Entity Framework Core, LINQ, asynchronous concurrency"
        },
        tags: ["C#", ".NET Core", "ASP.NET Web API", "Entity Framework", "Microservices"]
      },
      {
        name: "Python",
        level: 90,
        experienceYears: "6+ thn",
        description: {
          id: "FastAPI, Flask micro-frameworks, ETL batch data pipelines, automation scripts, ML model inference & data analysis",
          en: "FastAPI, Flask micro-frameworks, ETL batch data pipelines, automation scripts, ML model inference & data analysis"
        },
        tags: ["Python", "FastAPI", "Flask", "ETL Pipelines", "Pandas", "Scikit-Learn"]
      },
      {
        name: "Java & Spring Framework",
        level: 88,
        experienceYears: "5+ thn",
        description: {
          id: "Core banking platform (Mifos X), Spring Boot backend services, Hibernate ORM, Maven multi-module builds",
          en: "Core banking platform (Mifos X), Spring Boot backend services, Hibernate ORM, Maven multi-module builds"
        },
        tags: ["Java", "Spring Boot", "Hibernate", "Core Banking", "Maven"]
      },
      {
        name: "TypeScript & JavaScript / Node.js",
        level: 90,
        experienceYears: "6+ thn",
        description: {
          id: "Modern TypeScript, React 18+, Node.js runtime backend tooling, RESTful APIs, Tailwind CSS component design",
          en: "Modern TypeScript, React 18+, Node.js runtime backend tooling, RESTful APIs, Tailwind CSS component design"
        },
        tags: ["TypeScript", "React", "Node.js", "REST APIs", "Tailwind CSS"]
      },
      {
        name: "SQL & Relational Databases",
        level: 94,
        experienceYears: "8+ thn",
        description: {
          id: "PostgreSQL, Microsoft SQL Server, MySQL; skema migrasi kompleks, index tuning, partitioning, integritas ACID",
          en: "PostgreSQL, Microsoft SQL Server, MySQL; complex schema migrations, index tuning, partitioning, ACID integrity"
        },
        tags: ["PostgreSQL", "MS SQL Server", "MySQL", "Query Optimization", "Partitioning"]
      },
      {
        name: "Bash & Linux Shell Scripting",
        level: 92,
        experienceYears: "8+ thn",
        description: {
          id: "Linux system administration (RHEL, Ubuntu, Alpine), automation shell scripts, cron automation, systemd services",
          en: "Linux system administration (RHEL, Ubuntu, Alpine), automation shell scripts, cron automation, systemd services"
        },
        tags: ["Bash", "Linux (RHEL/Ubuntu)", "Systemd", "Cron", "SSH Hardening"]
      }
    ]
  },
  {
    id: "enterprise-consulting",
    category: { id: "Enterprise & Consulting", en: "Enterprise & Consulting" },
    iconName: "Compass",
    summary: {
      id: "Konsultasi arsitektur enterprise, program AI-SDLC enablement, implementasi CMS skala pemerintahan/korporasi, dan workshop korporat.",
      en: "Enterprise architecture consulting, AI-SDLC enablement programs, public-sector CMS implementations, and corporate technical training."
    },
    skills: [
      {
        name: "Enterprise Architecture Assessment",
        level: 96,
        experienceYears: "8+ thn",
        description: {
          id: "Technology architecture evaluation (TOGAF), digital modernization roadmap, bank post-merger IT consolidation",
          en: "Technology architecture evaluation (TOGAF), digital modernization roadmap, bank post-merger IT consolidation"
        },
        tags: ["TOGAF", "Architecture Audit", "IT Governance", "Banking Modernization"]
      },
      {
        name: "AI-SDLC & Developer Enablement",
        level: 94,
        experienceYears: "4+ thn",
        description: {
          id: "GitHub Enterprise AI enablement, AI-assisted code review standards, Copilot integration, unit testing automation",
          en: "GitHub Enterprise AI enablement, AI-assisted code review standards, Copilot integration, unit testing automation"
        },
        tags: ["GitHub Enterprise", "AI-SDLC", "Secure Prompting", "Dev Velocity"]
      },
      {
        name: "Enterprise CMS (Sitecore & Sitefinity)",
        level: 90,
        experienceYears: "5+ thn",
        description: {
          id: "Multi-tenant public sector portal architecture, automated batch ETL content migration tools, headless CMS",
          en: "Multi-tenant public sector portal architecture, automated batch ETL content migration tools, headless CMS"
        },
        tags: ["Sitecore", "Sitefinity", "Content ETL", "Government Portals"]
      },
      {
        name: "Corporate Technical Training & Labs",
        level: 96,
        experienceYears: "7+ thn",
        description: {
          id: "Hands-on corporate workshops for SOEs & Tier-1 banks (Docker, K8s, Microservices, AI-SDLC), syllabus design",
          en: "Hands-on corporate workshops for SOEs & Tier-1 banks (Docker, K8s, Microservices, AI-SDLC), syllabus design"
        },
        tags: ["Hands-On Labs", "Curriculum Design", "Corporate Workshops", "Mentorship"]
      }
    ]
  }
];

export const languagesSpoken = [
  { name: "Bahasa Indonesia", level: "Native / Bilingual", proficiency: 100 },
  { name: "English", level: "Professional Working Proficiency", proficiency: 90 }
];
