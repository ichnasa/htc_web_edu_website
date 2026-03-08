import React from 'react';
import { useAchievements, Achievement } from '@/hooks/use-achievements';
import { useI18n, t } from '@/lib/i18n';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

export function Achievements() {
  const { achievements } = useAchievements();
  const { lang } = useI18n();

  return (
    <div className="w-full py-8">
      <h2 className="text-2xl font-bold mb-6 text-left" data-testid="text-achievements-title">
        {lang === 'id' ? 'Pencapaian Kamu' : 'Your Achievements'}
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 snap-x">
        {achievements.map((achievement) => (
          <AchievementCard key={achievement.id} achievement={achievement} lang={lang} />
        ))}
      </div>
    </div>
  );
}

function AchievementCard({ achievement, lang }: { achievement: Achievement; lang: 'en' | 'id' }) {
  return (
    <Card 
      data-testid={`card-achievement-${achievement.id}`}
      className={`flex-shrink-0 w-40 p-4 flex flex-col items-center text-center gap-2 snap-center transition-all duration-300 ${
        !achievement.earned ? 'opacity-50 grayscale' : 'hover-elevate bg-card'
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 ${achievement.earned ? 'bg-primary/15 text-primary' : 'bg-secondary text-muted-foreground'}`} data-testid={`text-achievement-icon-${achievement.id}`}>
        <achievement.icon className="w-5 h-5" />
      </div>
      <div className="font-bold text-sm leading-tight" data-testid={`text-achievement-title-${achievement.id}`}>
        {t(achievement.title, lang)}
      </div>
      <div className="text-xs text-muted-foreground leading-tight" data-testid={`text-achievement-desc-${achievement.id}`}>
        {t(achievement.description, lang)}
      </div>
      {!achievement.earned && (
        <div className="mt-auto pt-2">
          <span className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
            {lang === 'id' ? 'Terkunci' : 'Locked'}
          </span>
        </div>
      )}
    </Card>
  );
}
