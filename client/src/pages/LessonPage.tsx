import React, { useEffect } from 'react';
import { useRoute, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LESSONS } from '@/data/lessons';
import { useProgress } from '@/hooks/use-progress';
import { TextRenderer, HeadingRenderer, CalloutRenderer, QuizRenderer } from '@/components/Blocks';
import { LiveEditor } from '@/components/LiveEditor';

export default function LessonPage() {
  const [, params] = useRoute('/lesson/:id');
  const [, setLocation] = useLocation();
  const progressQuery = useProgress();
  
  const lessonIndex = LESSONS.findIndex(l => l.id === params?.id);
  const lesson = LESSONS[lessonIndex];

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [params?.id]);

  if (!lesson) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-2xl font-bold mb-2">Lesson not found</h1>
        <p className="text-muted-foreground mb-6">This lesson might have been moved or deleted.</p>
        <button 
          onClick={() => setLocation('/')}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium"
        >
          Return Home
        </button>
      </div>
    );
  }

  const prevLesson = lessonIndex > 0 ? LESSONS[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < LESSONS.length - 1 ? LESSONS[lessonIndex + 1] : null;
  const completedIds = new Set(progressQuery.data?.map(p => p.topicId) || []);
  const isCompleted = completedIds.has(lesson.topicId);

  const badgeColors = {
    HTML: 'bg-accent-html/10 text-[#e44d26]',
    CSS: 'bg-accent-css/10 text-[#264de4]',
    JavaScript: 'bg-accent-js/10 text-[#997a00]',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-[720px] mx-auto pb-24"
    >
      {/* Lesson Header */}
      <header className="mb-10">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-widest mb-4 ${badgeColors[lesson.category]}`}>
          {lesson.category}
        </span>
        <h1 className="text-4xl font-bold text-foreground leading-tight mb-4">
          {lesson.title}
        </h1>
        <p className="text-lg text-muted-foreground">
          {lesson.description}
        </p>
      </header>

      {/* Render Blocks */}
      <article className="prose prose-slate max-w-none">
        {lesson.blocks.map(block => {
          switch (block.type) {
            case 'text':
              return <TextRenderer key={block.id} block={block} />;
            case 'heading':
              return <HeadingRenderer key={block.id} block={block} />;
            case 'callout':
              return <CalloutRenderer key={block.id} block={block} />;
            case 'editor':
              return <LiveEditor key={block.id} block={block} />;
            case 'quiz':
              return <QuizRenderer 
                        key={block.id} 
                        block={block} 
                        topicId={lesson.topicId}
                        isCompleted={isCompleted} 
                      />;
            default:
              return null;
          }
        })}
      </article>

      {/* Navigation Footer */}
      <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row gap-4 justify-between items-center">
        {prevLesson ? (
          <button 
            onClick={() => setLocation(`/lesson/${prevLesson.id}`)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors w-full sm:w-auto justify-center"
          >
            <ChevronLeft className="w-4 h-4" />
            <div className="text-left hidden sm:block">
              <div className="text-xs uppercase tracking-wider text-muted-foreground/70">Previous</div>
              <div className="font-medium text-sm">{prevLesson.title}</div>
            </div>
            <span className="sm:hidden font-medium">Previous Lesson</span>
          </button>
        ) : <div className="hidden sm:block" />}
        
        {nextLesson ? (
          <button 
            onClick={() => setLocation(`/lesson/${nextLesson.id}`)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors w-full sm:w-auto justify-center"
          >
            <span className="sm:hidden font-medium">Next Lesson</span>
            <div className="text-right hidden sm:block">
              <div className="text-xs uppercase tracking-wider text-muted-foreground/70">Next</div>
              <div className="font-medium text-sm">{nextLesson.title}</div>
            </div>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <div className="px-4 py-2 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-lg w-full sm:w-auto text-center border border-emerald-100">
            🎉 Course Complete!
          </div>
        )}
      </div>
    </motion.div>
  );
}
