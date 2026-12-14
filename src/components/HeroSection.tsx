import {
  ArrowUpRight,
  Coffee,
  Cpu,
  Database,
  FileText,
  Github,
  Linkedin,
  MapPin,
  Palette,
  RefreshCw,
  Terminal,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { DEV_EXCUSES, HARSH_PROFILE } from '../data/portfolioData';
import { pickDevExcuse } from '../utils/portfolioLogic';
import type { AuroraTheme } from './AuroraCanvasBackground';

type BioVibe = 'serious' | 'honest' | 'gwalior';

interface HeroSectionProps {
  onOpenResume: () => void;
  auroraTheme: AuroraTheme;
  onChangeTheme: (theme: AuroraTheme) => void;
}

const VIBE_OPTIONS: { id: BioVibe; label: string }[] = [
  { id: 'serious', label: 'Profile Summary' },
  { id: 'honest', label: 'Daily Workflow' },
  { id: 'gwalior', label: 'Background' },
];

const THEME_OPTIONS: { id: AuroraTheme; label: string; swatch: string }[] = [
  { id: 'aurora', label: 'Indigo', swatch: 'bg-indigo-400' },
  { id: 'emerald', label: 'Emerald', swatch: 'bg-emerald-400' },
  { id: 'violet', label: 'Violet', swatch: 'bg-violet-400' },
  { id: 'solar', label: 'Amber', swatch: 'bg-amber-400' },
];

const CYCLING_ROLES = [
  'Data Analyst',
  'ETL & SQL Engineer',
  'Machine Learning Builder',
  'Full Stack Developer',
];

export function HeroSection({ onOpenResume, auroraTheme, onChangeTheme }: HeroSectionProps) {
  const [vibe, setVibe] = useState<BioVibe>('serious');
  const [chaiCheers, setChaiCheers] = useState(14);
  const [chaiBurstKey, setChaiBurstKey] = useState(0);
  const [excuseIdx, setExcuseIdx] = useState(0);
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % CYCLING_ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const handleNextExcuse = () => {
    const next = pickDevExcuse(excuseIdx);
    setExcuseIdx(next.index);
  };

  const handleSendChai = () => {
    setChaiCheers((c) => c + 1);
    setChaiBurstKey((k) => k + 1);
  };

  return (
    <section id="about" className="relative pt-28 pb-10 sm:pt-28 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-[1440px]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface sheen-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-emerald-300/95">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Gwalior, M.P., India
                  </span>
                  <span aria-hidden="true" className="text-slate-500">·</span>
                  <div className="relative flex h-6 min-w-[185px] items-center overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={CYCLING_ROLES[roleIdx]}
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -10, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="font-mono text-xs font-semibold leading-normal text-sky-300 whitespace-nowrap"
                      >
                        {CYCLING_ROLES[roleIdx]}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>

                <div
                  role="group"
                  aria-label="Switch background palette"
                  className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-slate-950/70 p-1"
                >
                  <Palette className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  {THEME_OPTIONS.map((opt) => {
                    const active = auroraTheme === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onChangeTheme(opt.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-white/15 text-white shadow-sm'
                            : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                        }`}
                      >
                        <span className={`h-2 w-2 rounded-full ${opt.swatch}`} aria-hidden="true" />
                        <span className="hidden sm:inline">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <h1 className="font-hero mt-5 text-[1.8rem] font-extrabold leading-[1.15] tracking-tight text-white text-balance sm:text-4xl lg:text-[2.55rem] lg:leading-[1.12]">
                Turning raw{' '}
                <span className="font-editorial shimmer-text text-[2.15rem] font-normal italic sm:text-[2.75rem] lg:text-[3rem]">
                  datasets
                </span>{' '}
                into reliable{' '}
                <span className="font-editorial bg-gradient-to-r from-amber-200 via-rose-200 to-violet-300 bg-clip-text text-[2.15rem] font-normal italic text-transparent sm:text-[2.75rem] lg:text-[3rem]">
                  insights
                </span>{' '}
                &amp; ML systems.
              </h1>

              <div className="mt-5">
                <div
                  role="tablist"
                  aria-label="Choose Harsh's Bio View"
                  className="inline-flex w-full items-center justify-between gap-1 rounded-xl border border-white/10 bg-slate-950/65 p-1 sm:w-auto sm:justify-start"
                >
                  {VIBE_OPTIONS.map((option) => {
                    const active = vibe === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setVibe(option.id)}
                        className={`flex-1 rounded-lg px-2.5 py-1.5 text-center text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer sm:flex-none sm:px-3.5 ${
                          active
                            ? 'bg-gradient-to-r from-emerald-400 to-sky-400 text-slate-950 shadow-sm'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>

                <motion.p
                  key={vibe}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base"
                >
                  {HARSH_PROFILE.heroBios[vibe]}
                </motion.p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <p className="font-mono text-xs text-slate-400">
                Python <span aria-hidden="true" className="text-emerald-400">·</span> SQL &amp; Star Schema{' '}
                <span aria-hidden="true" className="text-sky-400">·</span> Excel &amp; Power BI{' '}
                <span aria-hidden="true" className="text-violet-400">·</span> Machine Learning &amp; MLflow{' '}
                <span aria-hidden="true" className="text-amber-400">·</span> C++ &amp; MERN
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 via-sky-400 to-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/15 transition-opacity hover:opacity-95 whitespace-nowrap shrink-0"
                >
                  Explore Projects
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-emerald-300/45 hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                  View Resume
                </motion.button>

                <motion.a
                  href="#playground"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/15 px-4 py-3 text-sm font-semibold text-sky-200 transition-colors hover:bg-sky-500/25 whitespace-nowrap shrink-0"
                >
                  <Terminal className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  Interactive Labs
                </motion.a>
              </div>

              <div className="flex flex-wrap items-center gap-5 border-t border-white/10 pt-5 text-xs font-medium text-slate-400">
                <a
                  href={HARSH_PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  github.com/Harshbhadoria1
                </a>
                <a
                  href={HARSH_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-300"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="glass-surface glass-surface-hover sheen-card relative flex flex-col items-center overflow-hidden rounded-3xl p-6 text-center sm:p-7">
              <div
                aria-hidden="true"
                className="animate-float-gentle absolute top-6 left-7 hidden h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300 sm:flex"
              >
                <Cpu className="h-4 w-4" />
              </div>
              <div
                aria-hidden="true"
                className="animate-float-alt absolute top-8 right-7 hidden h-9 w-9 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300 sm:flex"
              >
                <Database className="h-4 w-4" />
              </div>

              <div className="relative mt-2 flex h-48 w-48 items-center justify-center">
                <div
                  aria-hidden="true"
                  className="animate-orbit-slow absolute inset-0 rounded-full border border-dashed border-emerald-400/45"
                >
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-md border border-emerald-400/45 bg-slate-950/90 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                    Python
                  </span>
                  <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 rounded-md border border-amber-400/45 bg-slate-950/90 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                    Power BI
                  </span>
                  <span className="absolute top-1/2 -right-5 -translate-y-1/2 rounded-md border border-sky-400/45 bg-slate-950/90 px-2 py-0.5 font-mono text-[10px] text-sky-300">
                    SQL
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="animate-orbit-reverse absolute inset-3 rounded-full border border-sky-400/30"
                />

                <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-emerald-400/75 bg-slate-900 shadow-2xl shadow-emerald-500/15 transition-transform duration-200 hover:scale-105">
                  <img
                    src={HARSH_PROFILE.photoUrl}
                    alt="Harsh Bhadoria portrait"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full scale-[2.3] object-cover object-[49%_47%]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <h2
                  data-text={HARSH_PROFILE.name}
                  tabIndex={0}
                  className="glitch-name font-hero cursor-default text-2xl font-extrabold tracking-tight text-white outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 rounded"
                >
                  {HARSH_PROFILE.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-emerald-300">
                  B.Tech CSE · ITM University, Gwalior (CGPA 7.10)
                </p>
                <p className="mt-1.5 font-mono text-xs text-slate-400">
                  Data Analyst · ETL &amp; Star Schema · MLflow
                </p>
              </div>

              <div className="relative mt-4 flex w-full max-w-[230px] flex-col items-center gap-2.5">
                <AnimatePresence>
                  {chaiBurstKey > 0 && (
                    <motion.span
                      key={`burst-${chaiBurstKey}`}
                      initial={{ opacity: 1, y: 0, scale: 0.85 }}
                      animate={{ opacity: 0, y: -36, scale: 1.2 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-6 font-mono text-xs font-bold text-amber-300"
                    >
                      +1 Masala Chai!
                    </motion.span>
                  )}
                </AnimatePresence>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.9, rotate: -6 }}
                  onClick={handleSendChai}
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-300/35 bg-amber-400/15 px-4 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400/25 cursor-pointer"
                >
                  <Coffee className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  Send Chai ({chaiCheers})
                </motion.button>

                <div className="w-full">
                  <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                    <span>Focus Meter</span>
                    <span className="text-amber-300">
                      {Math.min(100, Math.round((chaiCheers / 20) * 100))}%
                      {chaiCheers >= 20 ? ' · Peak' : ''}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      animate={{ width: `${Math.min(100, (chaiCheers / 20) * 100)}%` }}
                      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-sky-400"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-surface sheen-card flex flex-1 flex-col justify-between gap-4 rounded-3xl p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs text-amber-300">Engineering Notes</p>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleNextExcuse}
                  aria-label="Show next engineering note"
                  className="group inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-400/45 hover:text-white cursor-pointer"
                >
                  <RefreshCw
                    className="h-3.5 w-3.5 text-emerald-300 transition-transform duration-300 group-hover:rotate-90"
                    aria-hidden="true"
                  />
                  Next Note
                </motion.button>
              </div>

              <motion.p
                key={excuseIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="font-editorial text-xl leading-snug italic text-white sm:text-2xl"
              >
                {DEV_EXCUSES[excuseIdx]}
              </motion.p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="glass-surface mt-6 grid grid-cols-1 gap-4 rounded-2xl p-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div>
            <p className="font-display text-lg font-bold text-white">Data Analytics &amp; BI</p>
            <p className="mt-1 text-xs text-slate-400">Python, Pandas, NumPy, Excel, Power BI</p>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-emerald-300">SQL Data Warehousing</p>
            <p className="mt-1 text-xs text-slate-400">Medallion ETL, Star Schema, SCD 1 &amp; 2, DQ Rules</p>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-sky-300">Machine Learning &amp; NLP</p>
            <p className="mt-1 text-xs text-slate-400">Scikit-learn, XGBoost, Random Forest, MLflow</p>
          </div>
          <div>
            <p className="font-display text-lg font-bold text-amber-300">Cloud, Dev &amp; DSA</p>
            <p className="mt-1 text-xs text-slate-400">ServiceNow CSA, OCI, C++, React &amp; Docker</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
