import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Zap, ChevronRight, Check, Menu, X } from 'lucide-react';
import { LESSONS } from '@/data/lessons';
import { useProgress } from '@/hooks/use-progress';

// Group lessons by category
const CATEGORIES = ['HTML', 'CSS', 'JavaScript'] as const;

export function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [location] = useLocation();
  const progressQuery = useProgress();
  
  const completedIds = new Set(progressQuery.data?.map(p => p.topicId) || []);
  const totalLessons = LESSONS.length;
  const completedCount = completedIds.size;
  const progressPercent = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 bottom-0 w-64 bg-secondary border-r border-border z-50 flex flex-col transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-14 flex items-center justify-between px-4 border-b border-border/50">
          <Link href="/" className="flex items-center gap-2 font-bold text-foreground hover:opacity-80 transition-opacity">
            <Zap className="w-5 h-5 text-accent-html" fill="currentColor" />
            WebDevLearn
          </Link>
          <button onClick={onClose} className="lg:hidden p-1 text-muted-foreground hover:bg-black/5 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto notion-scroll py-4 px-3 space-y-6">
          {CATEGORIES.map(category => {
            const categoryLessons = LESSONS.filter(l => l.category === category);
            if (categoryLessons.length === 0) return null;

            return (
              <div key={category}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 px-2">
                  {category}
                </h3>
                <div className="space-y-0.5">
                  {categoryLessons.map(lesson => {
                    const isActive = location === `/lesson/${lesson.id}`;
                    const isCompleted = completedIds.has(lesson.topicId);

                    return (
                      <Link 
                        key={lesson.id} 
                        href={`/lesson/${lesson.id}`}
                        onClick={() => {
                          if (window.innerWidth < 1024) onClose();
                        }}
                        className={`
                          group flex items-center justify-between px-2 py-1.5 rounded-md text-sm font-medium transition-all
                          ${isActive ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-black/5 hover:text-foreground'}
                        `}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <ChevronRight className={`w-3.5 h-3.5 shrink-0 transition-transform ${isActive ? 'text-primary' : 'text-transparent group-hover:text-muted-foreground'}`} />
                          <span className="truncate">{lesson.title}</span>
                        </div>
                        {isCompleted && (
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress Footer */}
        <div className="p-4 border-t border-border/50 bg-secondary/80 backdrop-blur-md">
          <div className="flex justify-between items-center text-xs font-medium mb-2">
            <span className="text-muted-foreground">Your Progress</span>
            <span className="text-foreground">{completedCount} / {totalLessons}</span>
          </div>
          <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-1000 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </aside>
    </>
  );
}
