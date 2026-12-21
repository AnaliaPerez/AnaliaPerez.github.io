import { ASSETS, type SiteContent } from '../data/content';
import { RetroImage } from './RetroImage';
import { RetroWindow } from './RetroWindow';

interface ExperienceSectionProps {
  experience: SiteContent['experience'];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <RetroWindow id="experiencia" windowTitle={experience.windowTitle}>
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Editorial Work Timeline */}
        <div className="order-2 lg:order-1 lg:col-span-8">
          <ol className="divide-y-2 divide-black border-t-2 border-b-2 border-black">
            {experience.items.map((item) => (
              <li key={item.id} className="py-6 first:pt-5 last:pb-5">
                <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline sm:gap-4">
                  <h3 className="font-display text-xl font-bold leading-snug text-black sm:text-[22px]">
                    {item.role}
                  </h3>
                  <span className="shrink-0 font-mono text-xs font-medium whitespace-nowrap text-neutral-700 tabular-nums sm:text-sm">
                    {item.period}
                  </span>
                </div>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-neutral-700">
                  <span className="font-bold text-black">{item.organization}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.domain}</span>
                </div>

                <p className="mt-3 max-w-[66ch] text-sm leading-relaxed text-neutral-700 sm:text-[15px]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Right Column: Section Header + Retro Illustration */}
        <div className="order-1 lg:order-2 lg:col-span-4">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
            {experience.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-700">
            {experience.subtitle}
          </p>

          <figure className="mt-8 border-2 border-black bg-white p-4">
            <RetroImage
              src={ASSETS.experienceIllust}
              alt={experience.illustrationAlt}
              aspectClassName="aspect-4/3"
              fallbackLabel={experience.heading}
              className="h-auto w-full"
            />
            <figcaption className="mt-3 border-t border-black/20 pt-2.5 text-xs font-medium text-neutral-600">
              {experience.illustrationCaption}
            </figcaption>
          </figure>
        </div>
      </div>
    </RetroWindow>
  );
}
