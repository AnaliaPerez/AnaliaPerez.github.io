import { useMemo, useState } from 'react';
import type { SiteContent, TrainingCategoryId } from '../data/content';
import { RetroWindow } from './RetroWindow';

interface TrainingSectionProps {
  training: SiteContent['training'];
}

const CATEGORY_ORDER: TrainingCategoryId[] = [
  'all',
  'certifications',
  'tech',
  'education',
  'languages',
  'conferences',
  'publications',
];

export function TrainingSection({ training }: TrainingSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TrainingCategoryId>('all');

  const counts = useMemo(() => {
    const map: Record<TrainingCategoryId, number> = {
      all: training.items.length,
      certifications: 0,
      tech: 0,
      education: 0,
      languages: 0,
      conferences: 0,
      publications: 0,
    };
    for (const item of training.items) {
      map[item.category] += 1;
    }
    return map;
  }, [training.items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') {
      return training.items;
    }
    return training.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, training.items]);

  return (
    <RetroWindow id="formacion" windowTitle={training.windowTitle}>
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
            {training.heading}
          </h2>
          <p className="mt-2.5 max-w-[60ch] text-base leading-relaxed text-neutral-700">
            {training.subtitle}
          </p>
        </div>
        <p className="shrink-0 font-mono text-xs font-medium whitespace-nowrap text-neutral-600 tabular-nums sm:text-sm">
          {training.countLabel(filteredItems.length)}
        </p>
      </div>

      {/* Interactive Retro Category Filter Controls */}
      <div
        role="tablist"
        aria-label={training.heading}
        className="mt-7 flex flex-wrap gap-2"
      >
        {CATEGORY_ORDER.map((categoryId) => {
          const isActive = activeCategory === categoryId;
          return (
            <button
              key={categoryId}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(categoryId)}
              className={`min-h-[40px] cursor-pointer border-2 border-black px-3.5 py-2 font-display text-xs font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:text-sm ${
                isActive
                  ? 'bg-black text-white'
                  : 'bg-[#cccccc] text-black hover:bg-[#bababa]'
              }`}
            >
              <span>{training.categories[categoryId]}</span>
              <span
                className={`ml-2 font-mono text-[11px] tabular-nums ${
                  isActive ? 'text-neutral-300' : 'text-neutral-700'
                }`}
              >
                {counts[categoryId]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Clean Editorial List of Filtered Training Entries */}
      <ul className="mt-8 divide-y divide-black/25 border-t-2 border-b-2 border-black">
        {filteredItems.map((item) => (
          <li
            key={item.id}
            className="py-5 transition-colors duration-150 hover:bg-[#f8f8f8] sm:px-3"
          >
            <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline sm:gap-6">
              <h3 className="font-display text-base font-bold leading-snug text-black sm:text-lg">
                {item.title}
              </h3>
              <span className="shrink-0 font-mono text-xs font-medium whitespace-nowrap text-neutral-700 tabular-nums">
                {item.date}
              </span>
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-neutral-700">
              <span className="font-medium text-black">{item.institution}</span>
              <span aria-hidden="true">·</span>
              <span className="text-neutral-600">
                {training.categories[item.category]}
              </span>
              {item.meta && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-xs text-neutral-700 tabular-nums">
                    {item.meta}
                  </span>
                </>
              )}
            </div>

            {item.subItems && item.subItems.length > 0 && (
              <ul className="mt-2.5 space-y-1 pl-4 text-sm text-neutral-700">
                {item.subItems.map((sub) => (
                  <li key={sub} className="list-disc font-mono text-xs leading-relaxed text-neutral-700 tabular-nums sm:text-[13px]">
                    {sub}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </RetroWindow>
  );
}
