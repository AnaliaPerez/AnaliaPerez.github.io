import { useEffect, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SkillsSection } from './components/SkillsSection';
import { TrainingSection } from './components/TrainingSection';
import { SITE_CONTENT, type Language } from './data/content';

const STORAGE_KEY = 'analia_portfolio_lang';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'es';
  }
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'es' || saved === 'en' || saved === 'pt') {
    return saved;
  }
  return 'es';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const content = SITE_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content.metaTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [lang, content.metaTitle]);

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar lang={lang} onChangeLang={setLang} nav={content.nav} />

      <main>
        <HeroSection hero={content.hero} />

        {/* Classic Mac 1-bit Dithered Desktop Canvas hosting each Retro Window Section */}
        <div className="mac-dither-bg space-y-12 pt-8 pb-0 sm:space-y-16 sm:pt-12">
          <EducationSection education={content.education} />
          <SkillsSection skills={content.skills} />
          <ExperienceSection experience={content.experience} />
          <TrainingSection training={content.training} />
          <ContactFooter contact={content.contact} />
        </div>
      </main>
    </div>
  );
}
