import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Zap, ChevronRight, Check, X, Globe, ChevronDown, Palette } from 'lucide-react';
import { LESSONS } from '@/data/lessons';
import { useProgress } from '@/hooks/use-progress';
import { useI18n, UI, t } from '@/lib/i18n';
import { useTheme } from '@/lib/theme';

const CATEGORIES = ['HTML', 'CSS', 'JavaScript'] as const;

const categoryColors = {
  HTML: { dot: '#e44d26', label: { en: 'HTML', id: 'HTML' } },
  CSS: { dot: '#264de4', label: { en: 'CSS', id: 'CSS' } },
  JavaScript: { dot: '#c9a000', label: { en: 'JavaScript', id: 'JavaScript' } },
};

export function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [location] = useLocation();
  const { lang, setLang } = useI18n();
  const { theme, setTheme } = useTheme();
  const progressQuery = useProgress();
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [collapsedModules, setCollapsedModules] = useState<Record<number, boolean>>({});

  const completedIds = new Set(progressQuery.data?.map(p => p.topicId) || []);
  const totalLessons = LESSONS.length;
  const completedCount = completedIds.size;
  const progressPercent = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100);

  const toggleCategory = (cat: string) => {
    setCollapsed(prev => ({ ...prev, [cat]: !prev[cat] }));
  };

  const toggleModule = (moduleNumber: number) => {
    setCollapsedModules(prev => ({ ...prev, [moduleNumber]: !prev[moduleNumber] }));
  };

  // Auto-expand the module containing the current lesson
  React.useEffect(() => {
    const currentLesson = LESSONS.find(l => location === `/lesson/${l.id}`);
    if (currentLesson?.module) {
      setCollapsedModules(prev => ({
        ...prev,
        [currentLesson.module!.number]: false
      }));
    }
  }, [location]);

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden" onClick={onClose} />
      )}

      <aside className={`
        fixed top-0 left-0 bottom-0 w-64 bg-secondary border-r border-border z-50 flex flex-col transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="h-14 flex items-center justify-between px-4 border-b border-border/50">
          <Link href="/" className="flex items-center gap-2 font-bold text-foreground" onClick={() => { if (window.innerWidth < 1024) onClose(); }}>
            <Zap className="w-4 h-4 text-[#e44d26]" fill="currentColor" />
            WebDevLearn
          </Link>
          <button onClick={onClose} className="lg:hidden p-1 text-muted-foreground rounded" data-testid="button-close-sidebar">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Lesson List */}
        <div className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
          {CATEGORIES.map(category => {
            const categoryLessons = LESSONS.filter(l => l.category === category);
            if (categoryLessons.length === 0) return null;
            const isCollapsed = collapsed[category];
            const completedInCat = categoryLessons.filter(l => completedIds.has(l.topicId)).length;

            return (
              <div key={category}>
                <button
                  onClick={() => toggleCategory(category)}
                  data-testid={`button-category-${category}`}
                  className="w-full flex items-center justify-between px-2 py-1.5 rounded-md group"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: categoryColors[category].dot }} />
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground">{category}</span>
                    <span className="text-xs text-muted-foreground ml-1">{completedInCat}/{categoryLessons.length}</span>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform ${isCollapsed ? '-rotate-90' : ''}`} />
                </button>

                {!isCollapsed && (
                  <div className="space-y-1 mt-0.5 ml-1">
                    {(() => {
                      const modules: { number: number; title: any; lessons: typeof categoryLessons }[] = [];
                      const ungrouped: typeof categoryLessons = [];

                      categoryLessons.forEach(lesson => {
                        if (lesson.module) {
                          let mod = modules.find(m => m.number === lesson.module!.number);
                          if (!mod) {
                            mod = { number: lesson.module!.number, title: lesson.module!.title, lessons: [] };
                            modules.push(mod);
                          }
                          mod.lessons.push(lesson);
                        } else {
                          ungrouped.push(lesson);
                        }
                      });

                      modules.sort((a, b) => a.number - b.number);

                      return (
                        <>
                          {modules.map(mod => {
                            const isModuleCollapsed = collapsedModules[mod.number] ?? false;
                            const completedInMod = mod.lessons.filter(l => completedIds.has(l.topicId)).length;
                            return (
                              <div key={mod.number} className="space-y-0.5">
                                <button
                                  onClick={() => toggleModule(mod.number)}
                                  className="w-full flex items-center justify-between px-2 py-1 rounded-md hover:bg-background/50 transition-colors group/module"
                                >
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span className="text-[10px] font-bold text-muted-foreground bg-background px-1 rounded border border-border/50">M{mod.number}</span>
                                    <span className="text-xs font-medium text-foreground truncate">{t(mod.title, lang)}</span>
                                    <span className="text-[10px] text-muted-foreground whitespace-nowrap">{completedInMod}/{mod.lessons.length}</span>
                                  </div>
                                  <ChevronDown className={`w-3 h-3 text-muted-foreground transition-transform ${isModuleCollapsed ? '-rotate-90' : ''}`} />
                                </button>

                                {!isModuleCollapsed && (
                                  <div className="space-y-0.5 ml-2 border-l border-border/50 pl-1">
                                    {mod.lessons.map(lesson => {
                                      const isActive = location === `/lesson/${lesson.id}`;
                                      const isCompleted = completedIds.has(lesson.topicId);
                                      return (
                                        <Link
                                          key={lesson.id}
                                          href={`/lesson/${lesson.id}`}
                                          onClick={() => { if (window.innerWidth < 1024) onClose(); }}
                                          data-testid={`link-lesson-${lesson.id}`}
                                          className={`
                                            group flex items-center justify-between px-2 py-1.5 rounded-md text-sm transition-all
                                            ${isActive
                                              ? 'bg-background shadow-sm text-foreground font-semibold'
                                              : 'text-muted-foreground font-normal hover:text-foreground'}
                                          `}
                                          style={isActive ? { borderLeft: `2px solid ${categoryColors[category].dot}`, paddingLeft: '6px' } : {}}
                                        >
                                          <div className="flex items-center gap-2 truncate min-w-0">
                                            <ChevronRight className={`w-3 h-3 shrink-0 transition-transform ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`} style={isActive ? { color: categoryColors[category].dot } : {}} />
                                            <span className="truncate">{t(lesson.title, lang)}</span>
                                          </div>
                                          {isCompleted && <Check className="w-3 h-3 text-emerald-500 shrink-0 ml-1" />}
                                        </Link>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                          {ungrouped.map(lesson => {
                            const isActive = location === `/lesson/${lesson.id}`;
                            const isCompleted = completedIds.has(lesson.topicId);
                            return (
                              <Link
                                key={lesson.id}
                                href={`/lesson/${lesson.id}`}
                                onClick={() => { if (window.innerWidth < 1024) onClose(); }}
                                data-testid={`link-lesson-${lesson.id}`}
                                className={`
                                  group flex items-center justify-between px-2 py-1.5 rounded-md text-sm transition-all
                                  ${isActive
                                    ? 'bg-background shadow-sm text-foreground font-semibold'
                                    : 'text-muted-foreground font-normal hover:text-foreground'}
                                `}
                                style={isActive ? { borderLeft: `2px solid ${categoryColors[category].dot}`, paddingLeft: '6px' } : {}}
                              >
                                <div className="flex items-center gap-2 truncate min-w-0">
                                  <ChevronRight className={`w-3 h-3 shrink-0 transition-transform ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`} style={isActive ? { color: categoryColors[category].dot } : {}} />
                                  <span className="truncate">{t(lesson.title, lang)}</span>
                                </div>
                                {isCompleted && <Check className="w-3 h-3 text-emerald-500 shrink-0 ml-1" />}
                              </Link>
                            );
                          })}
                        </>
                      );
                    })()}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border/50 bg-secondary/80 space-y-3">
          {/* Progress */}
          <div>
            <div className="flex justify-between items-center text-xs font-medium mb-1.5">
              <span className="text-muted-foreground">{UI.yourProgress[lang]}</span>
              <span className="text-foreground">{completedCount} / {totalLessons}</span>
            </div>
            <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
              <div className="h-full bg-primary transition-all duration-700" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>

          {/* Language Toggle */}
          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            <span className="text-xs text-muted-foreground">{UI.language[lang]}:</span>
            <div className="flex ml-auto rounded-md overflow-hidden border border-border">
              <button
                onClick={() => setLang('en')}
                data-testid="button-lang-en"
                className={`px-2.5 py-1 text-xs font-medium transition-colors ${lang === 'en' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('id')}
                data-testid="button-lang-id"
                className={`px-2.5 py-1 text-xs font-medium transition-colors ${lang === 'id' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
              >
                ID
              </button>
            </div>
          </div>

          {/* Theme Toggle */}
          <div className="flex items-center gap-2">
            <Palette className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            <span className="text-xs text-muted-foreground">Theme:</span>
            <div className="flex ml-auto gap-1.5">
              <button
                onClick={() => setTheme('beige')}
                data-testid="button-theme-beige"
                title="Beige"
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border transition-all ${
                  theme === 'beige'
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'border-border text-muted-foreground bg-transparent'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-border/50 shrink-0"
                  style={{ background: '#d4c5aa' }}
                />
                Beige
              </button>
              <button
                onClick={() => setTheme('slate')}
                data-testid="button-theme-slate"
                title="Slate"
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border transition-all ${
                  theme === 'slate'
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'border-border text-muted-foreground bg-transparent'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-border/50 shrink-0"
                  style={{ background: '#b0bac8' }}
                />
                Slate
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
