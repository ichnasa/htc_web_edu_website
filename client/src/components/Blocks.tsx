import React, { useState } from 'react';
import { Lightbulb, AlertTriangle, Info, ShieldCheck, CheckCircle2, XCircle, ListChecks, Code, Eye, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { CalloutBlock, TextBlock, HeadingBlock, QuizBlock, KeyConceptsBlock, ChallengeBlock } from '@/data/lessons';
import { useMarkComplete } from '@/hooks/use-progress';
import { useI18n, UI, t } from '@/lib/i18n';
import { LiveEditor } from './LiveEditor';
import CodeMirror from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { githubLight } from '@uiw/codemirror-theme-github';
import { claudeDarkTheme } from '@/lib/editor-theme';
import { useTheme } from '@/lib/theme';

const langExtensions = {
  html: [html()],
  css: [css()],
  javascript: [javascript({ jsx: true })]
};

export function KeyConceptsRenderer({ block }: { block: KeyConceptsBlock }) {
  const { lang } = useI18n();
  return (
    <div className="my-8 p-6 rounded-xl border bg-accent/5 border-accent/20" data-testid="key-concepts-block">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-1.5 rounded-lg bg-accent/10 text-accent">
          <ListChecks className="w-5 h-5" />
        </div>
        <h3 className="font-semibold text-lg text-foreground">
          {lang === 'id' ? 'Konsep Kunci' : 'Key Concepts'}
        </h3>
      </div>
      <ul className="space-y-3">
        {block.concepts.map((concept, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-accent" />
            <span>{t(concept, lang)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ChallengeRenderer({ block }: { block: ChallengeBlock }) {
  const { lang } = useI18n();
  const { theme } = useTheme();
  const [showSolution, setShowSolution] = useState(false);
  const [showHint, setShowHint] = useState(false);

  return (
    <div className="my-8 space-y-4" data-testid="challenge-block">
      <div className="p-5 rounded-xl border bg-secondary/30 border-border">
        <div className="flex items-center gap-2 mb-3">
          <Code className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-foreground">
            {lang === 'id' ? 'Tantangan Coding' : 'Coding Challenge'}
          </h3>
        </div>
        <p className="text-[0.9375rem] text-muted-foreground leading-relaxed mb-4">
          {t(block.instruction, lang)}
        </p>

        <LiveEditor 
          block={{
            id: block.id + '-editor',
            type: 'editor',
            language: block.language,
            initialCode: block.starterCode
          }} 
        />

        <div className="flex flex-wrap gap-3 mt-4">
          <button
            onClick={() => setShowSolution(!showSolution)}
            data-testid="button-show-solution"
            className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover-elevate active-elevate-2 transition-all flex items-center gap-2"
          >
            <Eye className="w-4 h-4" />
            {showSolution 
              ? (lang === 'id' ? 'Sembunyikan Solusi' : 'Hide Solution')
              : (lang === 'id' ? 'Lihat Solusi' : 'Show Solution')}
          </button>

          {block.hint && (
            <button
              onClick={() => setShowHint(!showHint)}
              data-testid="button-toggle-hint"
              className="px-4 py-2 text-sm font-medium variant-outline border border-border rounded-lg hover-elevate active-elevate-2 transition-all flex items-center gap-2"
            >
              <HelpCircle className="w-4 h-4" />
              {lang === 'id' ? 'Petunjuk' : 'Hint'}
            </button>
          )}
        </div>

        <AnimatePresence>
          {showHint && block.hint && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-4 p-4 rounded-lg bg-amber-50 border border-amber-100 text-amber-900 text-sm dark:bg-amber-950/20 dark:border-amber-900/30 dark:text-amber-200">
                <span className="font-semibold">{lang === 'id' ? 'Petunjuk:' : 'Hint:'}</span> {t(block.hint, lang)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showSolution && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-6 space-y-2">
                <h4 className="text-sm font-semibold text-foreground">
                  {lang === 'id' ? 'Solusi' : 'Solution'}
                </h4>
                <div className="rounded-lg border overflow-hidden">
                  <CodeMirror
                    value={block.solutionCode}
                    height="auto"
                    theme={theme === 'slate' ? claudeDarkTheme : githubLight}
                    extensions={langExtensions[block.language]}
                    readOnly={true}
                    basicSetup={{
                      lineNumbers: true,
                      foldGutter: false,
                      highlightActiveLineGutter: false,
                      dropCursor: false,
                    }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function TextRenderer({ block }: { block: TextBlock }) {
  const { lang } = useI18n();
  return (
    <p className="text-[0.9375rem] leading-relaxed text-muted-foreground mb-4">
      {t(block.content, lang)}
    </p>
  );
}

export function HeadingRenderer({ block }: { block: HeadingBlock }) {
  const { lang } = useI18n();
  const Tag = `h${block.level}` as keyof JSX.IntrinsicElements;
  return (
    <Tag className={`font-semibold text-foreground ${block.level === 2 ? 'text-xl mt-8 mb-3' : 'text-lg mt-6 mb-2'}`}>
      {t(block.content, lang)}
    </Tag>
  );
}

export function CalloutRenderer({ block }: { block: CalloutBlock }) {
  const { lang } = useI18n();
  const configs = {
    tip: {
      icon: Lightbulb,
      className: 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-950/30 dark:border-emerald-900 dark:text-emerald-200',
      label: { en: 'Tip', id: 'Tips' }
    },
    warning: {
      icon: AlertTriangle,
      className: 'bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950/30 dark:border-amber-900 dark:text-amber-200',
      label: { en: 'Warning', id: 'Peringatan' }
    },
    note: {
      icon: Info,
      className: 'bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-950/30 dark:border-blue-900 dark:text-blue-200',
      label: { en: 'Note', id: 'Catatan' }
    },
    'best-practice': {
      icon: ShieldCheck,
      className: 'bg-purple-50 border-purple-200 text-purple-900 dark:bg-purple-950/30 dark:border-purple-900 dark:text-purple-200',
      label: { en: 'Best Practice', id: 'Praktik Terbaik' }
    },
    'mistake': {
      icon: XCircle,
      className: 'bg-destructive/10 border-destructive/20 text-destructive dark:bg-destructive/20 dark:border-destructive/30 dark:text-red-400',
      label: { en: 'Common Mistake', id: 'Kesalahan Umum' }
    }
  };

  const config = configs[block.variant];
  const Icon = config.icon;

  return (
    <div className={`p-4 rounded-lg border flex items-start gap-3 my-5 ${config.className}`}>
      <Icon className="w-4 h-4 shrink-0 mt-0.5" />
      <div className="text-sm leading-relaxed">
        <span className="font-semibold mr-1">{config.label[lang]}:</span>
        {t(block.content, lang)}
      </div>
    </div>
  );
}

export function QuizRenderer({
  block,
  topicId,
  isCompleted
}: {
  block: QuizBlock;
  topicId: string;
  isCompleted: boolean;
}) {
  const { lang } = useI18n();
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const markComplete = useMarkComplete();

  const isCorrect = selected === block.correctAnswer;

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    if (isCorrect && !isCompleted) {
      markComplete.mutate(topicId);
    }
  };

  return (
    <div className="my-8 border rounded-xl bg-card shadow-sm" data-testid="quiz-block">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground bg-secondary px-2 py-1 rounded">
            {UI.knowledgeCheck[lang]}
          </span>
          {isCompleted && (
            <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/40 px-2 py-1 rounded">
              <CheckCircle2 className="w-3 h-3" /> {UI.completed[lang]}
            </span>
          )}
        </div>
        <h3 className="text-base font-semibold text-foreground mb-4">{t(block.question, lang)}</h3>

        <div className="space-y-2.5">
          {block.options.map((opt, idx) => {
            const isSelected = selected === idx;
            const showSuccess = submitted && idx === block.correctAnswer;
            const showError = submitted && isSelected && !isCorrect;
            return (
              <button
                key={idx}
                type="button"
                data-testid={`quiz-option-${idx}`}
                onClick={() => !submitted && setSelected(idx)}
                disabled={submitted}
                className={`
                  w-full flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 text-left
                  ${!submitted && isSelected ? 'border-primary bg-secondary/50' : ''}
                  ${!submitted && !isSelected ? 'border-transparent hover:bg-secondary' : ''}
                  ${showSuccess ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30' : ''}
                  ${showError ? 'border-destructive bg-destructive/10' : ''}
                  ${submitted && !showSuccess && !showError ? 'opacity-40 border-transparent' : ''}
                `}
              >
                <div className={`
                  w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0
                  ${isSelected && !submitted ? 'border-primary' : 'border-muted-foreground/40'}
                  ${showSuccess ? 'border-emerald-500 bg-emerald-500' : ''}
                  ${showError ? 'border-destructive bg-destructive' : ''}
                `}>
                  {isSelected && !submitted && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                  {showSuccess && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                  {showError && <XCircle className="w-3.5 h-3.5 text-white" />}
                </div>
                <span className="text-sm">{t(opt, lang)}</span>
              </button>
            );
          })}
        </div>

        {!submitted && (
          <button
            onClick={handleSubmit}
            disabled={selected === null}
            data-testid="button-check-answer"
            className="mt-5 px-5 py-2 bg-primary text-primary-foreground font-medium rounded-lg disabled:opacity-40 hover:shadow-md transition-all active:scale-95 text-sm"
          >
            {UI.checkAnswer[lang]}
          </button>
        )}
      </div>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className={`px-6 py-4 border-t ${isCorrect ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100' : 'bg-secondary border-border'}`}
          >
            <div className="flex gap-3">
              {isCorrect
                ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                : <XCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />}
              <div>
                <h4 className={`font-semibold text-sm ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-foreground'}`}>
                  {isCorrect ? UI.correct[lang] : UI.notRight[lang]}
                </h4>
                <p className="text-sm mt-1 text-muted-foreground leading-relaxed">
                  {t(block.explanation, lang)}
                </p>
                {!isCorrect && (
                  <button
                    onClick={() => { setSubmitted(false); setSelected(null); }}
                    className="mt-2 text-sm font-medium underline underline-offset-2 text-foreground"
                    data-testid="button-try-again"
                  >
                    {UI.tryAgain[lang]}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
