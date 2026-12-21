import { ArrowUpRight } from 'lucide-react';
import { ASSETS, type SiteContent } from '../data/content';
import { RetroImage } from './RetroImage';

interface HeroSectionProps {
  hero: SiteContent['hero'];
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <div id="top" className="w-full bg-white">
      {/* Main Hero Canvas (Pure White, matching reference structure) */}
      <div className="mx-auto max-w-[1140px] px-4 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-16 lg:px-8 lg:pt-20 lg:pb-18">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Oversized Retro Headline, Bio & Single Primary CTA */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(3rem,6.5vw,5.25rem)] leading-[0.98] font-extrabold tracking-tight text-black">
              <span className="block">{hero.greetingLine1}</span>
              <span className="block">{hero.greetingLine2}</span>
            </h1>

            <p className="mt-5 font-display text-lg font-bold tracking-tight text-black sm:text-xl">
              {hero.roleLine}
            </p>

            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-neutral-800 sm:text-[17px]">
              {hero.bioBeforeCompany}
              <strong className="font-bold text-black underline decoration-2 underline-offset-4">
                {hero.companyName}
              </strong>
              {hero.bioMiddle}
              <strong className="font-bold text-black underline decoration-2 underline-offset-4">
                {hero.universityName}
              </strong>
              {hero.bioAfterUniversity}
            </p>

            <div className="mt-8">
              <a
                href="#contacto"
                className="inline-flex min-h-[48px] items-center justify-center border-2 border-black bg-[#cccccc] px-7 py-3 font-display text-sm font-bold whitespace-nowrap text-black mac-shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-black hover:text-white active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black sm:text-base"
              >
                {hero.primaryCta}
              </a>
            </div>
          </div>

          {/* Right Column: Bespoke Retro Monochrome Mascot Illustration */}
          <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
            <div className="w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[430px]">
              <RetroImage
                src={ASSETS.heroMascot}
                alt={hero.heroIllustrationAlt}
                aspectClassName="aspect-square"
                fallbackLabel="Analía Noemí Perez"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Signature Quick Links Strip straddling the White-to-Dither Boundary */}
      <div className="relative w-full">
        {/* Background split layer: pure white top half, classic Mac dither bottom half */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[52%] border-t-2 border-black mac-dither-bg" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1140px] px-4 pb-8 sm:px-6 lg:px-8">
          <h2 className="mb-3 font-display text-xl font-extrabold tracking-tight text-black sm:text-2xl">
            {hero.quickLinksTitle}
          </h2>

          <nav aria-label={hero.quickLinksTitle}>
            <ul className="grid grid-cols-1 border-2 border-black bg-[#cccccc] divide-y-2 divide-black sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x-2">
              {hero.quickLinks.map((link, index) => (
                <li
                  key={link.id}
                  className={`${
                    index === 1 ? 'sm:border-l-2 sm:border-black lg:border-l-0' : ''
                  } ${
                    index >= 2 ? 'sm:border-t-2 sm:border-black lg:border-t-0' : ''
                  } ${
                    index === 3 ? 'sm:border-l-2 sm:border-black lg:border-l-0' : ''
                  }`}
                >
                  <a
                    href={link.href}
                    className="group flex min-h-[60px] items-center justify-between gap-4 px-5 py-4 font-display text-base font-bold whitespace-nowrap text-black transition-colors duration-150 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-black"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
