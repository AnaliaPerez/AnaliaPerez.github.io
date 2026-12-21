import { ASSETS, type SiteContent } from '../data/content';
import { RetroImage } from './RetroImage';
import { RetroWindow } from './RetroWindow';

interface SkillsSectionProps {
  skills: SiteContent['skills'];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <RetroWindow id="conocimientos" windowTitle={skills.windowTitle}>
      {/* Top Split: Heading & Intro + Retro Pipeline Illustration */}
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
            {skills.heading}
          </h2>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-neutral-700 sm:text-[17px]">
            {skills.intro}
          </p>
        </div>

        <div className="lg:col-span-5">
          <figure className="border-2 border-black bg-white p-4">
            <RetroImage
              src={ASSETS.skillsIllust}
              alt={skills.illustrationAlt}
              aspectClassName="aspect-4/3"
              fallbackLabel={skills.heading}
              className="mx-auto h-auto max-h-[220px] w-full"
            />
            <figcaption className="mt-3 border-t border-black/20 pt-2.5 text-xs font-medium text-neutral-600">
              {skills.illustrationCaption}
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Core Capabilities: Clean Ruled Editorial Grid (No Static Pills) */}
      <div className="mt-10">
        <h3 className="mb-4 font-display text-lg font-bold text-black">
          {skills.coreHeading}
        </h3>
        <div className="grid grid-cols-1 border-t-2 border-l-2 border-black sm:grid-cols-2 lg:grid-cols-3">
          {skills.items.map((skill, idx) => (
            <div
              key={skill.id}
              className="flex flex-col justify-between border-r-2 border-b-2 border-black bg-white p-5 transition-colors duration-150 hover:bg-[#f4f4f4]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-neutral-600">
                  <span className="font-medium">{skill.category}</span>
                  <span className="font-mono tabular-nums">0{idx + 1}</span>
                </div>
                <h4 className="mt-2 font-display text-lg font-bold leading-snug text-black">
                  {skill.title}
                </h4>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                {skill.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Languages Matrix: Clean Tabular Rows */}
      <div className="mt-10">
        <h3 className="mb-4 font-display text-lg font-bold text-black">
          {skills.languagesHeading}
        </h3>
        <div className="overflow-x-auto border-2 border-black">
          <table className="w-full border-collapse text-left text-sm">
            <tbody className="divide-y divide-black/20">
              {skills.languages.map((lang) => (
                <tr key={lang.name} className="bg-white transition-colors hover:bg-[#f4f4f4]">
                  <td className="px-4 py-3.5 font-display font-bold whitespace-nowrap text-black">
                    {lang.name}
                  </td>
                  <td className="px-4 py-3.5 font-medium whitespace-nowrap text-neutral-800">
                    {lang.level}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-neutral-600 tabular-nums sm:text-sm">
                    {lang.credential}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </RetroWindow>
  );
}
