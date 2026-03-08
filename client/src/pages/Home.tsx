import React from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Play, Code, Palette, Zap } from 'lucide-react';
import { LESSONS } from '@/data/lessons';
import { useI18n, UI, t } from '@/lib/i18n';
import { Achievements } from '@/components/Achievements';

export default function Home() {
  const { lang } = useI18n();
  const firstLessonId = LESSONS[0]?.id;

  const htmlCount = LESSONS.filter(l => l.category === 'HTML').length;
  const cssCount = LESSONS.filter(l => l.category === 'CSS').length;
  const jsCount = LESSONS.filter(l => l.category === 'JavaScript').length;

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] max-w-2xl mx-auto text-center px-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-16 h-16 bg-[#e44d26] rounded-2xl flex items-center justify-center shadow-lg mb-7"
      >
        <Zap className="w-8 h-8 text-white" fill="currentColor" />
      </motion.div>

      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-3"
        data-testid="text-hero-title"
      >
        {UI.heroTitle[lang]}<br />
        <span className="text-muted-foreground">{UI.heroSubtitle[lang]}</span>
      </motion.h1>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-lg text-muted-foreground mb-10 max-w-xl"
      >
        {UI.heroDesc[lang]}
      </motion.p>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-3 gap-3 w-full mb-10"
      >
        <div className="p-4 rounded-xl bg-secondary/60 border border-border flex flex-col items-center text-center gap-2">
          <Code className="w-5 h-5 text-[#e44d26]" />
          <div>
            <div className="font-semibold text-sm">{UI.structureLabel[lang]}</div>
            <div className="text-xs text-muted-foreground">{UI.structureDesc[lang]}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{htmlCount} {lang === 'id' ? 'pelajaran' : 'lessons'}</div>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-secondary/60 border border-border flex flex-col items-center text-center gap-2">
          <Palette className="w-5 h-5 text-[#264de4]" />
          <div>
            <div className="font-semibold text-sm">{UI.stylingLabel[lang]}</div>
            <div className="text-xs text-muted-foreground">{UI.stylingDesc[lang]}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{cssCount} {lang === 'id' ? 'pelajaran' : 'lessons'}</div>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-secondary/60 border border-border flex flex-col items-center text-center gap-2">
          <Zap className="w-5 h-5 text-[#c9a000]" />
          <div>
            <div className="font-semibold text-sm">{UI.interactivityLabel[lang]}</div>
            <div className="text-xs text-muted-foreground">{UI.interactivityDesc[lang]}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{jsCount} {lang === 'id' ? 'pelajaran' : 'lessons'}</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="w-full mb-10"
      >
        <Achievements />
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Link
          href={firstLessonId ? `/lesson/${firstLessonId}` : '/'}
          data-testid="link-start-learning"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-bold text-base hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:translate-y-0"
        >
          <Play className="w-4 h-4" fill="currentColor" />
          {UI.startLearning[lang]}
        </Link>
      </motion.div>
    </div>
  );
}
