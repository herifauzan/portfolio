import { useEffect } from 'react';
import { Language } from '../types';

interface SectionMetaInfo {
  titleId: string;
  titleEn: string;
  descriptionId: string;
  descriptionEn: string;
}

const sectionMetaMap: Record<string, SectionMetaInfo> = {
  tentang: {
    titleId: 'Ir. Heri Fauzan, S.T., M.M. | IT Consultant & Multi-Cloud Architect',
    titleEn: 'Ir. Heri Fauzan, S.T., M.M. | IT Consultant & Multi-Cloud Architect',
    descriptionId: 'Portofolio profesional Ir. Heri Fauzan, S.T., M.M. - Trainer & Information Technology Consultant, spesialis solusi multi-cloud, Kubernetes, DevOps & FinOps.',
    descriptionEn: 'Professional portfolio of Ir. Heri Fauzan, S.T., M.M. - Trainer & IT Consultant, expert in multi-cloud solutions, Kubernetes, DevOps & FinOps.'
  },
  proyek: {
    titleId: 'Proyek & Studi Kasus Arsitektur | Ir. Heri Fauzan, S.T., M.M.',
    titleEn: 'Projects & Architecture Case Studies | Ir. Heri Fauzan, S.T., M.M.',
    descriptionId: 'Showcase proyek enterprise: Arsitektur Multi-Cloud & K8s, DevOps Perbankan, Modernisasi Core Banking, dan FinOps Cost Engineering.',
    descriptionEn: 'Enterprise project showcase: Multi-Cloud & K8s Architecture, Banking DevOps, Core Banking Modernization, and FinOps Cost Engineering.'
  },
  pengalaman: {
    titleId: 'Pengalaman & Rekam Jejak Karir | Ir. Heri Fauzan, S.T., M.M.',
    titleEn: 'Work Experience & Career History | Ir. Heri Fauzan, S.T., M.M.',
    descriptionId: 'Rekam jejak profesional dari software engineering hingga konsultan arsitektur cloud enterprise di Accenture dan eComindo.',
    descriptionEn: 'Professional career track from software engineering to enterprise cloud architecture consulting at Accenture and eComindo.'
  },
  keahlian: {
    titleId: 'Keahlian Teknis & Domain | Ir. Heri Fauzan, S.T., M.M.',
    titleEn: 'Technical & Domain Skills | Ir. Heri Fauzan, S.T., M.M.',
    descriptionId: 'Kompetensi mendalam pada Microsoft Azure, AWS, Kubernetes cluster orchestration, CI/CD pipelines, dan arsitektur backend.',
    descriptionEn: 'Deep technical competencies across Microsoft Azure, AWS, Kubernetes cluster orchestration, CI/CD pipelines, and backend architecture.'
  },
  'finops-calculator': {
    titleId: 'Kalkulator Optimasi Biaya Cloud (FinOps) | Ir. Heri Fauzan, S.T., M.M.',
    titleEn: 'Cloud Cost Optimization Estimator (FinOps) | Ir. Heri Fauzan, S.T., M.M.',
    descriptionId: 'Simulasikan potensi penghematan 15% - 28% biaya cloud enterprise melalui arsitektur Kubernetes dan resource right-sizing.',
    descriptionEn: 'Simulate 15% - 28% enterprise cloud cost savings through Kubernetes architecture and resource right-sizing.'
  },
  sertifikasi: {
    titleId: 'Sertifikasi Microsoft & Publikasi Buku | Ir. Heri Fauzan, S.T., M.M.',
    titleEn: 'Microsoft Certifications & Authored Books | Ir. Heri Fauzan, S.T., M.M.',
    descriptionId: 'Sertifikasi Microsoft Expert Level (Azure Solutions Architect, DevOps Engineer), buku panduan CKA, dan latar belakang pendidikan.',
    descriptionEn: 'Microsoft Expert-level certifications (Azure Solutions Architect, DevOps Engineer), authored CKA guidebook, and education background.'
  },
  kontak: {
    titleId: 'Hubungi & Konsultasi TI | Ir. Heri Fauzan, S.T., M.M.',
    titleEn: 'Contact & IT Consultation | Ir. Heri Fauzan, S.T., M.M.',
    descriptionId: 'Hubungi Ir. Heri Fauzan untuk konsultasi arsitektur cloud, asesmen teknologi perbankan, FinOps cost audit, atau corporate training.',
    descriptionEn: 'Get in touch with Ir. Heri Fauzan for cloud architecture consulting, banking tech assessment, FinOps cost audit, or corporate training.'
  }
};

/**
 * Custom React Hook to dynamically update document metadata (title and meta tags)
 * based on the active section and language for improved SEO and screen reader accessibility.
 */
export function useDocumentMetadata(activeSection: string, lang: Language) {
  useEffect(() => {
    const metaInfo = sectionMetaMap[activeSection] || sectionMetaMap['tentang'];
    const title = lang === 'id' ? metaInfo.titleId : metaInfo.titleEn;
    const description = lang === 'id' ? metaInfo.descriptionId : metaInfo.descriptionEn;

    // 1. Update Document Title
    document.title = title;

    // 2. Helper to set or create a <meta> tag
    const updateMetaTag = (attributeName: 'name' | 'property', attributeValue: string, content: string) => {
      let element = document.querySelector(`meta[${attributeName}="${attributeValue}"]`) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, attributeValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 3. Update Standard Meta Description
    updateMetaTag('name', 'description', description);

    // 4. Update OpenGraph Tags
    updateMetaTag('property', 'og:title', title);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:type', 'profile');

    // 5. Update Twitter Card Tags
    updateMetaTag('name', 'twitter:title', title);
    updateMetaTag('name', 'twitter:description', description);

    // 6. Update HTML Lang Attribute
    document.documentElement.lang = lang;

    // 7. Update ARIA landmark / live region announcement for screen readers
    let liveRegion = document.getElementById('a11y-section-announcer');
    if (!liveRegion) {
      liveRegion = document.createElement('div');
      liveRegion.id = 'a11y-section-announcer';
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.className = 'sr-only';
      // Inline styles ensuring it is visually hidden but accessible
      liveRegion.style.position = 'absolute';
      liveRegion.style.width = '1px';
      liveRegion.style.height = '1px';
      liveRegion.style.padding = '0';
      liveRegion.style.margin = '-1px';
      liveRegion.style.overflow = 'hidden';
      liveRegion.style.clip = 'rect(0, 0, 0, 0)';
      liveRegion.style.whiteSpace = 'nowrap';
      liveRegion.style.border = '0';
      document.body.appendChild(liveRegion);
    }
    liveRegion.textContent = lang === 'id' ? `Navigasi ke bagian: ${title}` : `Navigated to section: ${title}`;

  }, [activeSection, lang]);
}
