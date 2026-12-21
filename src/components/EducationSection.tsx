import { ASSETS, type SiteContent } from '../data/content';
import { RetroImage } from './RetroImage';
import { RetroWindow } from './RetroWindow';

interface EducationSectionProps {
  education: SiteContent['education'];
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <RetroWindow id="educacion" windowTitle={education.windowTitle}>
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Header + Bespoke Retro Illustration */}
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
            {education.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-700">
            {education.subtitle}
          </p>

          <figure className="mt-8 border-2 border-black bg-white p-4">
            <RetroImage
              src={ASSETS.educationIllust}
              alt={education.illustrationAlt}
              aspectClassName="aspect-4/3"
              fallbackLabel={education.heading}
              className="h-auto w-full"
            />
            <figcaption className="mt-3 border-t border-black/20 pt-2.5 text-xs font-medium text-neutral-600">
              {education.illustrationCaption}
            </figcaption>
          </figure>
        </div>

        {/* Right Column: Clean Editorial Academic List */}
        <div className="lg:col-span-8">
          <ol className="divide-y-2 divide-black border-t-2 border-b-2 border-black">
            {education.items.map((item, idx) => (
              <li key={item.id} className="py-6 first:pt-5 last:pb-5">
                <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline sm:gap-4">
                  <h3 className="font-display text-xl font-bold leading-snug text-black sm:text-[22px]">
                    <span className="mr-2 font-mono text-sm font-medium text-neutral-500 tabular-nums">
                      0{idx + 1}.
                    </span>
                    {item.degree}
                  </h3>
                  <span className="shrink-0 font-mono text-xs font-medium whitespace-nowrap text-neutral-700 tabular-nums sm:text-sm">
                    {item.period}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-neutral-700">
                  <span className="font-medium text-black">{item.institution}</span>
                  {item.detail && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-xs font-medium text-black tabular-nums sm:text-sm">
                        {item.detail}
                      </span>
                    </>
                  )}
                </div>

                <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-neutral-700 sm:text-[15px]">
                  {item.status}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-5 text-sm leading-relaxed text-neutral-700">
            <span aria-hidden="true">* </span>
            {education.footnotePrefix}
            <a
              href="#formacion"
              className="font-bold text-black underline decoration-2 underline-offset-4 transition-colors hover:bg-black hover:text-white"
            >
              {education.footnoteLinkText}
            </a>
            {education.footnoteSuffix}
          </p>
        </div>
      </div>
    </RetroWindow>
  );
}
