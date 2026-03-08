import React, { useEffect } from 'react';
import { useRoute, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Trophy, Dices } from 'lucide-react';
import { LESSONS } from '@/data/lessons';
import { useProgress } from '@/hooks/use-progress';
import { TextRenderer, HeadingRenderer, CalloutRenderer, QuizRenderer } from '@/components/Blocks';
import { LiveEditor } from '@/components/LiveEditor';
import { GachaProject } from '@/components/GachaProject';
import { useI18n, UI, t } from '@/lib/i18n';

export default function LessonPage() {
  const [, params] = useRoute('/lesson/:id');
  const [, setLocation] = useLocation();
  const { lang } = useI18n();
  const progressQuery = useProgress();

  const lessonIndex = LESSONS.findIndex(l => l.id === params?.id);
  const lesson = LESSONS[lessonIndex];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [params?.id]);

  if (!lesson) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-2xl font-bold mb-2">{UI.lessonNotFound[lang]}</h1>
        <button
          onClick={() => setLocation('/')}
          className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium"
        >
          {UI.returnHome[lang]}
        </button>
      </div>
    );
  }

  const prevLesson = lessonIndex > 0 ? LESSONS[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < LESSONS.length - 1 ? LESSONS[lessonIndex + 1] : null;
  const completedIds = new Set(progressQuery.data?.map(p => p.topicId) || []);
  const isCompleted = completedIds.has(lesson.topicId);

  const badgeColors = {
    HTML: { bg: 'bg-[#e44d26]/10', text: 'text-[#e44d26]' },
    CSS: { bg: 'bg-[#264de4]/10', text: 'text-[#264de4]' },
    JavaScript: { bg: 'bg-[#c9a000]/10', text: 'text-[#997a00]' },
  };
  const badge = badgeColors[lesson.category];

  const categoryLessons = LESSONS.filter(l => l.category === lesson.category);
  const lessonNumberInCategory = categoryLessons.findIndex(l => l.id === lesson.id) + 1;
  const totalInCategory = categoryLessons.length;

  return (
    <motion.div
      key={lesson.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="max-w-[720px] mx-auto pb-24"
    >
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${badge.bg} ${badge.text}`}>
            {lesson.category}
          </span>
          <span className="text-xs text-muted-foreground">{lessonNumberInCategory} / {totalInCategory}</span>
          {lesson.isProject && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-amber-50 text-amber-600 border border-amber-200">
              <Dices className="w-3 h-3" />
              {lang === 'id' ? 'Proyek Akhir' : 'Final Project'}
            </span>
          )}
          {isCompleted && !lesson.isProject && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-600">
              <Trophy className="w-3 h-3" /> {UI.completed[lang]}
            </span>
          )}
        </div>
        <h1 className="text-3xl font-bold text-foreground leading-tight mb-3" data-testid="text-lesson-title">
          {t(lesson.title, lang)}
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          {t(lesson.description, lang)}
        </p>
        <div className="mt-6 h-px bg-border" />
      </header>

      {/* Content */}
      <article>
        {lesson.isProject ? (
          <GachaProject category={lesson.category} />
        ) : (
          lesson.blocks.map(block => {
            switch (block.type) {
              case 'text': return <TextRenderer key={block.id} block={block} />;
              case 'heading': return <HeadingRenderer key={block.id} block={block} />;
              case 'callout': return <CalloutRenderer key={block.id} block={block} />;
              case 'editor': return <LiveEditor key={block.id} block={block} />;
              case 'quiz': return (
                <QuizRenderer
                  key={block.id}
                  block={block}
                  topicId={lesson.topicId}
                  isCompleted={isCompleted}
                />
              );
              default: return null;
            }
          })
        )}
      </article>

      {/* Navigation */}
      <div className="mt-14 pt-6 border-t border-border flex flex-col sm:flex-row gap-3 justify-between items-stretch">
        {prevLesson ? (
          <button
            onClick={() => setLocation(`/lesson/${prevLesson.id}`)}
            data-testid="button-prev-lesson"
            className="flex items-center gap-2 px-4 py-3 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors sm:w-auto border border-border"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <div className="text-left">
              <div className="text-xs uppercase tracking-wider text-muted-foreground/70 mb-0.5">{UI.previous[lang]}</div>
              <div className="font-medium text-sm">{t(prevLesson.title, lang)}</div>
            </div>
          </button>
        ) : <div />}

        {nextLesson ? (
          <button
            onClick={() => setLocation(`/lesson/${nextLesson.id}`)}
            data-testid="button-next-lesson"
            className="flex items-center gap-2 px-4 py-3 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors sm:w-auto border border-border ml-auto"
          >
            <div className="text-right">
              <div className="text-xs uppercase tracking-wider text-muted-foreground/70 mb-0.5">{UI.next[lang]}</div>
              <div className="font-medium text-sm">{t(nextLesson.title, lang)}</div>
            </div>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>
        ) : (
          <div className="flex items-center gap-2 px-4 py-3 text-sm font-semibold text-emerald-700 bg-emerald-50 rounded-lg border border-emerald-200 ml-auto">
            <Trophy className="w-4 h-4" />
            {UI.courseComplete[lang]}
          </div>
        )}
      </div>
    </motion.div>
  );
}
