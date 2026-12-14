import { Award, Calendar, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  CERTIFICATES_DATA,
  type CertificateCategory,
  type CertificateItem,
} from '../data/portfolioData';

const CERT_FILTERS: { id: CertificateCategory; label: string }[] = [
  { id: 'all', label: `All (${CERTIFICATES_DATA.length})` },
  { id: 'oracle', label: 'Oracle Cloud & DB' },
  { id: 'ml-analytics', label: 'Analytics & ML' },
  { id: 'cloud-itsm', label: 'ServiceNow & AWS' },
];

function getIssuerStyle(issuer: string): { badge: string; dot: string } {
  if (issuer.includes('ServiceNow')) {
    return {
      badge: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300',
      dot: 'bg-emerald-400',
    };
  }
  if (issuer.includes('AWS')) {
    return {
      badge: 'border-amber-400/35 bg-amber-500/10 text-amber-300',
      dot: 'bg-amber-400',
    };
  }
  if (issuer.includes('NPTEL')) {
    return {
      badge: 'border-violet-400/35 bg-violet-500/10 text-violet-300',
      dot: 'bg-violet-400',
    };
  }
  return {
    badge: 'border-sky-400/35 bg-sky-500/10 text-sky-300',
    dot: 'bg-sky-400',
  };
}

function filterCertificates(
  items: CertificateItem[],
  category: CertificateCategory,
): CertificateItem[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

export function CertificatesSection() {
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('all');
  const visibleCerts = filterCertificates(CERTIFICATES_DATA, activeCategory);

  return (
    <section id="certificates" className="section-cv relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-[1440px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs text-emerald-300">Verified Credentials</p>
            <h2 className="font-hero mt-2 text-[1.85rem] font-bold leading-[1.2] text-white text-balance sm:text-4xl">
              Industry{' '}
              <span className="font-editorial shimmer-text text-[2.2rem] font-normal italic sm:text-[2.95rem]">
                certifications
              </span>{' '}
              across Cloud, Data &amp; ITIL.
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-400">
              {CERTIFICATES_DATA.length} verified certifications from ServiceNow, Oracle University, AWS Academy, and NPTEL.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Certifications"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-slate-950/80 p-1 self-start md:self-auto"
          >
            {CERT_FILTERS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-slate-950' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="certTabPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-emerald-400 to-sky-400 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleCerts.map((cert) => {
            const style = getIssuerStyle(cert.issuer);
            return (
              <article
                key={cert.id}
                className="glass-surface glass-surface-hover sheen-card flex flex-col justify-between rounded-2xl p-5 transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold ${style.badge}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
                      {cert.issuer}
                    </span>

                    <Award className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                  </div>

                  <h3 className="font-display mt-3.5 text-base font-bold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{cert.focus}</p>
                </div>

                <div className="mt-4 space-y-2 border-t border-white/10 pt-3.5 text-[11px] text-slate-400">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                      {cert.issuedDate}
                      {cert.validUntil ? ` · Valid till ${cert.validUntil}` : ''}
                    </span>

                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-emerald-300 hover:text-emerald-200"
                      >
                        Verify
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-medium text-emerald-300/90">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Verified
                      </span>
                    )}
                  </div>

                  {cert.credentialId && (
                    <p className="flex items-center gap-1.5 truncate font-mono text-[10.5px] text-slate-400">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                      <span className="truncate">ID: {cert.credentialId}</span>
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
