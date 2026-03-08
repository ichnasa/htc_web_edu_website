import React, { useState } from 'react';
import { Lightbulb, AlertTriangle, Info, ShieldCheck, CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { CalloutBlock, TextBlock, HeadingBlock, QuizBlock } from '@/data/lessons';
import { useMarkComplete } from '@/hooks/use-progress';

export function TextRenderer({ block }: { block: TextBlock }) {
  return (
    <p className="text-[0.9375rem] leading-relaxed text-text-secondary text-muted-foreground mb-4">
      {block.content}
    </p>
  );
}

export function HeadingRenderer({ block }: { block: HeadingBlock }) {
  const Tag = `h${block.level}` as keyof JSX.IntrinsicElements;
  return (
    <Tag className={`font-semibold text-foreground ${block.level === 2 ? 'text-xl mt-8 mb-4' : 'text-lg mt-6 mb-3'}`}>
      {block.content}
    </Tag>
  );
}

export function CalloutRenderer({ block }: { block: CalloutBlock }) {
  const configs = {
    tip: {
      icon: Lightbulb,
      className: 'bg-emerald-50 border-emerald-200 text-emerald-900 dark:bg-emerald-950/30 dark:border-emerald-900 dark:text-emerald-200'
    },
    warning: {
      icon: AlertTriangle,
      className: 'bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950/30 dark:border-amber-900 dark:text-amber-200'
    },
    note: {
      icon: Info,
      className: 'bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-950/30 dark:border-blue-900 dark:text-blue-200'
    },
    'best-practice': {
      icon: ShieldCheck,
      className: 'bg-purple-50 border-purple-200 text-purple-900 dark:bg-purple-950/30 dark:border-purple-900 dark:text-purple-200'
    }
  };

  const config = configs[block.variant];
  const Icon = config.icon;

  return (
    <div className={`p-4 rounded-xl border flex items-start gap-3 my-6 shadow-sm ${config.className}`}>
      <Icon className="w-5 h-5 shrink-0 mt-0.5" />
      <div className="text-[0.9375rem] leading-relaxed font-medium">
        {block.content}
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
    <div className="my-8 border rounded-2xl bg-card shadow-sm overflow-hidden transition-all duration-300">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground bg-secondary px-2 py-1 rounded">Knowledge Check</span>
          {isCompleted && (
             <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
               <CheckCircle2 className="w-3 h-3" /> Completed
             </span>
          )}
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-4">{block.question}</h3>
        
        <div className="space-y-3">
          {block.options.map((opt, idx) => {
            const isSelected = selected === idx;
            const showSuccess = submitted && idx === block.correctAnswer;
            const showError = submitted && isSelected && !isCorrect;
            
            return (
              <label 
                key={idx}
                className={`
                  flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all duration-200
                  ${!submitted && isSelected ? 'border-primary bg-secondary/50' : ''}
                  ${!submitted && !isSelected ? 'border-transparent hover:bg-secondary' : ''}
                  ${showSuccess ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30' : ''}
                  ${showError ? 'border-destructive bg-destructive/10' : ''}
                  ${submitted && !showSuccess && !showError ? 'opacity-50 border-transparent' : ''}
                `}
              >
                <div className={`
                  w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0
                  ${isSelected && !submitted ? 'border-primary' : 'border-muted-foreground'}
                  ${showSuccess ? 'border-emerald-500 bg-emerald-500' : ''}
                  ${showError ? 'border-destructive bg-destructive' : ''}
                `}>
                  {isSelected && !submitted && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                  {showSuccess && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                  {showError && <XCircle className="w-3.5 h-3.5 text-white" />}
                </div>
                <input 
                  type="radio" 
                  name={`quiz-${block.id}`}
                  className="hidden"
                  checked={isSelected}
                  onChange={() => !submitted && setSelected(idx)}
                  disabled={submitted}
                />
                <span className="font-mono text-sm">{opt}</span>
              </label>
            );
          })}
        </div>

        {!submitted && (
          <button
            onClick={handleSubmit}
            disabled={selected === null}
            className="mt-6 px-5 py-2.5 bg-primary text-primary-foreground font-medium rounded-lg disabled:opacity-50 hover:shadow-md transition-all active:scale-95"
          >
            Check Answer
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
              {isCorrect ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              ) : (
                <XCircle className="w-6 h-6 text-destructive shrink-0" />
              )}
              <div>
                <h4 className={`font-semibold ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-foreground'}`}>
                  {isCorrect ? 'Correct!' : 'Not quite right.'}
                </h4>
                <p className="text-sm mt-1 text-muted-foreground">
                  {block.explanation}
                </p>
                {!isCorrect && (
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-3 text-sm font-medium hover:underline text-foreground"
                  >
                    Try again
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
