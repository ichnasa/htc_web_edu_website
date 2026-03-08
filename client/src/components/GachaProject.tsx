import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, ChevronDown, ChevronUp, Lock, Dices } from 'lucide-react';
import { useI18n, t } from '@/lib/i18n';
import {
  pullProject,
  getSavedProject,
  saveProject,
  PROJECTS_BY_CATEGORY,
  RARITY_CONFIG,
  type ProjectIdea,
} from '@/data/projects';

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

function ProjectCard({ project, revealed }: { project: ProjectIdea; revealed: boolean }) {
  const { lang } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const cfg = RARITY_CONFIG[project.rarity];

  return (
    <motion.div
      initial={revealed ? { scale: 0.85, opacity: 0, rotateY: 90 } : false}
      animate={{ scale: 1, opacity: 1, rotateY: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`rounded-2xl border-2 overflow-hidden ${cfg.bg} ${cfg.border} ${cfg.glow}`}
      data-testid="project-card"
    >
      <div className="p-6">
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

        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {t(project.tagline, lang)}
        </p>

        <button
          onClick={() => setExpanded(e => !e)}
          data-testid="button-toggle-steps"
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg bg-background/60 hover:bg-background transition-colors border border-border text-sm font-medium"
        >
          <span>{lang === 'id' ? 'Lihat Instruksi Tingkat Tinggi' : 'View High-Level Instructions'}</span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.ol
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden mt-4 space-y-3"
            >
              {project.steps.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span
                    className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ backgroundColor: cfg.color }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-muted-foreground leading-relaxed pt-0.5">{t(step, lang)}</span>
                </li>
              ))}
            </motion.ol>
          )}
        </AnimatePresence>
      </div>

      <div
        className="px-6 py-3 border-t flex items-center gap-2"
        style={{ borderColor: `${cfg.color}33`, backgroundColor: `${cfg.color}11` }}
      >
        <Lock className="w-3.5 h-3.5" style={{ color: cfg.color }} />
        <span className="text-xs font-medium" style={{ color: cfg.color }}>
          {lang === 'id' ? 'Proyekmu sudah terkunci — tidak ada reroll!' : 'Your project is locked — no rerolls!'}
        </span>
      </div>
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

  useEffect(() => {
    const saved = getSavedProject(category);
    if (saved) {
      setAssignedProject(saved);
      setPhase('revealed');
    }
  }, [category]);

  const handlePull = () => {
    setPhase('pulling');
    setTimeout(() => {
      const result = pullProject(category);
      saveProject(category, result);
      setAssignedProject(result);
      setPhase('revealed');
    }, 1800);
  };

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
                {lang === 'id' ? '1x pull · Tidak ada reroll' : '1x pull · No rerolls'}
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
          >
            <ProjectCard project={assignedProject} revealed={true} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
