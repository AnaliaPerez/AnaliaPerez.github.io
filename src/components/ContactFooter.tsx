import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { SOCIAL_LINKS, type SiteContent } from '../data/content';
import { RetroWindow } from './RetroWindow';

interface ContactFooterProps {
  contact: SiteContent['contact'];
}

export function ContactFooter({ contact }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted iframe clipboard permissions
      const input = document.createElement('input');
      input.value = SOCIAL_LINKS.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div className="space-y-10">
      <RetroWindow id="contacto" windowTitle={contact.windowTitle}>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
              {contact.heading}
            </h2>
            <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-neutral-700">
              {contact.subtitle}
            </p>
            <p className="mt-4 font-mono text-sm font-medium text-black">
              {SOCIAL_LINKS.email}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 border-2 border-black bg-black px-5 py-2.5 font-display text-sm font-bold whitespace-nowrap text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <span>{contact.sendEmail}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 border-2 border-black bg-[#cccccc] px-5 py-2.5 font-display text-sm font-bold whitespace-nowrap text-black transition-colors duration-150 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{contact.copiedEmail}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{contact.copyEmail}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Direct External Profile Links Strip */}
        <div className="mt-8 grid grid-cols-1 border-2 border-black bg-[#cccccc] divide-y-2 divide-black sm:grid-cols-3 sm:divide-y-0 sm:divide-x-2">
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[54px] items-center justify-between px-5 py-3.5 font-display text-sm font-bold whitespace-nowrap text-black transition-colors duration-150 hover:bg-black hover:text-white sm:text-base"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>

          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[54px] items-center justify-between px-5 py-3.5 font-display text-sm font-bold whitespace-nowrap text-black transition-colors duration-150 hover:bg-black hover:text-white sm:text-base"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="group flex min-h-[54px] items-center justify-between px-5 py-3.5 font-display text-sm font-bold whitespace-nowrap text-black transition-colors duration-150 hover:bg-black hover:text-white sm:text-base"
          >
            <span>Email</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </RetroWindow>

      {/* Quiet Classic Footer Bar */}
      <footer className="border-t-2 border-black bg-[#cccccc]">
        <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">
          <p className="font-display text-sm font-bold text-black">
            {contact.copyright}
          </p>

          <a
            href="#top"
            className="inline-flex min-h-[40px] items-center gap-2 border-2 border-black bg-white px-4 py-1.5 font-display text-xs font-bold whitespace-nowrap text-black transition-colors duration-150 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <span>{contact.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
