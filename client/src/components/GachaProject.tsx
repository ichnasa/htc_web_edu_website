import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, ChevronDown, ChevronUp, Lock, Dices, ListChecks, Eye, Code2 } from 'lucide-react';
import { useI18n, t } from '@/lib/i18n';
import {
  pullProject,
  getSavedProject,
  saveProject,
  getRerollsUsed,
  incrementRerolls,
  MAX_REROLLS,
  PROJECTS_BY_CATEGORY,
  RARITY_CONFIG,
  type ProjectIdea,
} from '@/data/projects';
import { FinalProjectEditor } from '@/components/FinalProjectEditor';

const rarityOrder: import('@/data/projects').Rarity[] = ['common', 'uncommon', 'rare', 'epic', 'legendary'];

function Stars({ count, color }: { count: number; color: string }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="w-4 h-4"
          fill={i < count ? color : 'transparent'}
          stroke={i < count ? color : '#9ca3af'}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

function ExamplePreview({ html }: { html: string }) {
  return (
    <div className="rounded-xl overflow-hidden border border-border" data-testid="example-preview">
      <div className="flex items-center gap-2 px-3 py-2 bg-secondary border-b border-border">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <span className="text-xs text-muted-foreground font-mono">result-example.html</span>
      </div>
      <iframe
        srcDoc={html}
        className="w-full border-0 bg-white"
        style={{ height: '340px' }}
        title="Project example preview"
        sandbox="allow-scripts"
      />
    </div>
  );
}

function ProjectCard({ project, revealed, isLocked }: { project: ProjectIdea; revealed: boolean; isLocked: boolean }) {
  const { lang } = useI18n();
  const [activeTab, setActiveTab] = useState<'requirements' | 'example'>('requirements');
  const [open, setOpen] = useState(false);
  const cfg = RARITY_CONFIG[project.rarity];

  return (
    <motion.div
      initial={revealed ? { scale: 0.88, opacity: 0, rotateY: 90 } : false}
      animate={{ scale: 1, opacity: 1, rotateY: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`rounded-2xl border-2 overflow-hidden ${cfg.bg} ${cfg.border} ${cfg.glow}`}
      data-testid="project-card"
    >
      <div className="p-6">
        {/* Title row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs font-bold uppercase tracking-widest ${cfg.textColor}`}>
                {t(cfg.label, lang)}
              </span>
              <Stars count={cfg.stars} color={cfg.color} />
            </div>
            <h3 className="text-xl font-bold text-foreground">{t(project.title, lang)}</h3>
          </div>
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${cfg.color}22`, border: `2px solid ${cfg.color}44` }}
          >
            <Sparkles className="w-6 h-6" style={{ color: cfg.color }} />
          </div>
        </div>

        {/* Tagline */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-5">
          {t(project.tagline, lang)}
        </p>

        {/* Expand toggle */}
        <button
          onClick={() => setOpen(o => !o)}
          data-testid="button-toggle-steps"
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg bg-background/60 hover:bg-background transition-colors border border-border text-sm font-medium"
        >
          <span className="text-foreground">
            {open
              ? (lang === 'id' ? 'Sembunyikan detail' : 'Hide details')
              : (lang === 'id' ? 'Lihat detail proyek' : 'View project details')}
          </span>
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {/* Expanded panel */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              {/* Tabs */}
              <div className="flex gap-2 mt-4 mb-4">
                <button
                  onClick={() => setActiveTab('requirements')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    activeTab === 'requirements'
                      ? 'text-white'
                      : 'text-muted-foreground bg-background/40 hover:bg-background/60'
                  }`}
                  style={activeTab === 'requirements' ? { backgroundColor: cfg.color } : {}}
                >
                  <ListChecks className="w-3.5 h-3.5" />
                  {lang === 'id' ? 'Yang Harus Dibuat' : 'What to Build'}
                </button>
                <button
                  onClick={() => setActiveTab('example')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    activeTab === 'example'
                      ? 'text-white'
                      : 'text-muted-foreground bg-background/40 hover:bg-background/60'
                  }`}
                  style={activeTab === 'example' ? { backgroundColor: cfg.color } : {}}
                >
                  <Eye className="w-3.5 h-3.5" />
                  {lang === 'id' ? 'Contoh Hasil' : 'Result Example'}
                </button>
              </div>

              {activeTab === 'requirements' && (
                <ol className="space-y-3">
                  {project.requirements.map((req, i) => (
                    <li key={i} className="flex gap-3 text-sm">
                      <span
                        className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                        style={{ backgroundColor: cfg.color }}
                      >
                        {i + 1}
                      </span>
                      <span className="text-muted-foreground leading-relaxed pt-0.5">{t(req, lang)}</span>
                    </li>
                  ))}
                </ol>
              )}

              {activeTab === 'example' && (
                <div>
                  <p className="text-xs text-muted-foreground mb-3">
                    {lang === 'id'
                      ? 'Ini adalah contoh tampilan akhir proyekmu. Milikmu tidak harus terlihat persis sama — jadikan sebagai milikmu sendiri!'
                      : "This is an example of what your finished project could look like. Yours doesn't have to match exactly — make it your own!"}
                  </p>
                  <ExamplePreview html={project.exampleHtml} />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Locked footer — only shown when locked */}
      {isLocked && (
        <div
          className="px-6 py-3 border-t flex items-center gap-2"
          style={{ borderColor: `${cfg.color}33`, backgroundColor: `${cfg.color}11` }}
        >
          <Lock className="w-3.5 h-3.5 shrink-0" style={{ color: cfg.color }} />
          <span className="text-xs font-medium" style={{ color: cfg.color }}>
            {lang === 'id' ? 'Proyek terkunci — ini proyek akhirmu!' : 'Project locked — this is your final project!'}
          </span>
        </div>
      )}
    </motion.div>
  );
}

function PullRateTable({ category }: { category: 'HTML' | 'CSS' | 'JavaScript' }) {
  const { lang } = useI18n();
  const pool = PROJECTS_BY_CATEGORY[category];
  const sorted = [...pool].sort((a, b) => rarityOrder.indexOf(a.rarity) - rarityOrder.indexOf(b.rarity));

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <div className="px-4 py-2.5 bg-secondary border-b border-border">
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
          {lang === 'id' ? 'Tabel Gacha' : 'Drop Rate Table'}
        </span>
      </div>
      <div className="divide-y divide-border">
        {sorted.map(project => {
          const cfg = RARITY_CONFIG[project.rarity];
          return (
            <div key={project.id} className="flex items-center gap-3 px-4 py-3">
              <Stars count={cfg.stars} color={cfg.color} />
              <span className={`text-xs font-bold w-20 shrink-0 ${cfg.textColor}`}>
                {t(cfg.label, lang)}
              </span>
              <span className="text-sm text-foreground flex-1">{t(project.title, lang)}</span>
              <span className="text-xs font-mono text-muted-foreground">{project.pullRate}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function GachaProject({ category }: { category: 'HTML' | 'CSS' | 'JavaScript' }) {
  const { lang } = useI18n();
  const [phase, setPhase] = useState<'idle' | 'pulling' | 'revealed'>('idle');
  const [assignedProject, setAssignedProject] = useState<ProjectIdea | null>(null);
  const [rerollsUsed, setRerollsUsed] = useState(0);

  useEffect(() => {
    const saved = getSavedProject(category);
    if (saved) {
      setAssignedProject(saved);
      setPhase('revealed');
      setRerollsUsed(getRerollsUsed(category));
    }
  }, [category]);

  const rerollsRemaining = MAX_REROLLS - rerollsUsed;
  const isLocked = rerollsUsed >= MAX_REROLLS;

  const doPull = (isReroll: boolean) => {
    if (isReroll) {
      const used = incrementRerolls(category);
      setRerollsUsed(used);
    }
    setPhase('pulling');
    setTimeout(() => {
      const result = pullProject(category);
      saveProject(category, result);
      setAssignedProject(result);
      setPhase('revealed');
    }, 1800);
  };

  const handlePull = () => doPull(false);
  const handleReroll = () => doPull(true);

  return (
    <div className="space-y-6" data-testid="gacha-section">
      {phase !== 'revealed' && (
        <PullRateTable category={category} />
      )}

      <AnimatePresence mode="wait">
        {phase === 'idle' && (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-6 py-8"
          >
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-400 via-purple-500 to-blue-500 flex items-center justify-center shadow-xl">
                <Dices className="w-12 h-12 text-white" />
              </div>
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-400 via-purple-500 to-blue-500 opacity-40"
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
            <div className="text-center">
              <p className="text-muted-foreground text-sm mb-1">
                {lang === 'id'
                  ? 'Kamu sudah menyelesaikan semua pelajaran. Saatnya membangun sesuatu!'
                  : "You've finished all lessons. Time to build something real!"}
              </p>
              <p className="text-xs text-muted-foreground/60">
                {lang === 'id' ? `1x pull · ${MAX_REROLLS}x reroll tersedia` : `1x pull · ${MAX_REROLLS}x rerolls available`}
              </p>
            </div>
            <button
              onClick={handlePull}
              data-testid="button-pull-project"
              className="px-8 py-4 rounded-2xl font-bold text-white text-base bg-gradient-to-r from-amber-500 via-purple-600 to-blue-600 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                {lang === 'id' ? 'Tarik Proyekmu!' : 'Pull Your Project!'}
              </span>
            </button>
          </motion.div>
        )}

        {phase === 'pulling' && (
          <motion.div
            key="pulling"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-4 py-12"
          >
            <motion.div
              className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 via-purple-500 to-blue-500"
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{ rotate: { duration: 1, repeat: Infinity, ease: 'linear' }, scale: { duration: 0.5, repeat: Infinity } }}
            />
            <p className="text-muted-foreground text-sm font-medium animate-pulse">
              {lang === 'id' ? 'Sedang menarik...' : 'Drawing your project...'}
            </p>
          </motion.div>
        )}

        {phase === 'revealed' && assignedProject && (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <ProjectCard project={assignedProject} revealed={true} isLocked={isLocked} />

            {/* Reroll section */}
            {!isLocked ? (
              <div className="flex flex-col items-center gap-3 py-2">
                <p className="text-xs text-muted-foreground text-center">
                  {lang === 'id'
                    ? `Tidak suka proyeknya? Kamu masih punya ${rerollsRemaining}x reroll tersisa.`
                    : `Don't like this project? You have ${rerollsRemaining} reroll${rerollsRemaining !== 1 ? 's' : ''} left.`}
                </p>
                <button
                  onClick={handleReroll}
                  data-testid="button-reroll-project"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-border bg-secondary text-secondary-foreground hover:bg-accent transition-all duration-200"
                >
                  <Dices className="w-4 h-4" />
                  {lang === 'id'
                    ? `Reroll (${rerollsRemaining} tersisa)`
                    : `Reroll (${rerollsRemaining} left)`}
                </button>
              </div>
            ) : null}

            {/* Workspace section */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${RARITY_CONFIG[assignedProject.rarity].color}22`, border: `2px solid ${RARITY_CONFIG[assignedProject.rarity].color}44` }}
                >
                  <Code2 className="w-4 h-4" style={{ color: RARITY_CONFIG[assignedProject.rarity].color }} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">
                    {lang === 'id' ? 'Ruang Kerja' : 'My Workspace'}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {lang === 'id'
                      ? 'Kode kamu tersimpan otomatis di browser. Tekan Ctrl+S atau tombol Simpan.'
                      : 'Your code is saved in this browser. Press Ctrl+S or click Save.'}
                  </p>
                </div>
              </div>
              <FinalProjectEditor
                category={category}
                accentColor={RARITY_CONFIG[assignedProject.rarity].color}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
