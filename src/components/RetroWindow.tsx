import type { ReactNode } from 'react';

interface RetroWindowProps {
  id: string;
  windowTitle: string;
  children: ReactNode;
}

export function RetroWindow({ id, windowTitle, children }: RetroWindowProps) {
  return (
    <section id={id} className="mx-auto w-full max-w-[1140px] px-4 sm:px-6 lg:px-8">
      <div className="border-2 border-black bg-white mac-shadow">
        {/* Classic System 7 Pinstripe Title Bar */}
        <div className="flex items-center justify-between gap-3 border-b-2 border-black bg-white px-3 py-2 sm:px-4">
          <div className="h-3.5 w-3.5 shrink-0 border-2 border-black bg-white" aria-hidden="true" />
          <div className="flex flex-1 items-center justify-center mac-titlebar-lines py-0.5">
            <span className="bg-white px-3 font-display text-xs font-bold tracking-tight text-black sm:text-sm">
              {windowTitle}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1" aria-hidden="true">
            <span className="block h-3.5 w-3.5 border-2 border-black bg-[#cccccc]" />
          </div>
        </div>

        {/* Window Body */}
        <div className="p-6 sm:p-10 lg:p-12">{children}</div>
      </div>
    </section>
  );
}
