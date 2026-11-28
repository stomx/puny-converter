import React, { useState, useCallback } from 'react';
import { Converter } from './components/Converter';
import { translations, Locale, Translations } from './services/i18n';

// 초기 테마는 index.html의 인라인 스크립트가 저장값·시스템 설정으로 정한다
const getInitialTheme = (): boolean =>
  typeof window !== 'undefined' && window.document.documentElement.classList.contains('dark');

function App() {
  const [isDarkMode, setIsDarkMode] = useState(getInitialTheme);
  const [locale, setLocale] = useState<Locale>('ko');

  const t: Translations = translations[locale];

  const toggleTheme = useCallback(() => {
    setIsDarkMode((prev) => {
      const next = !prev;
      window.document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('theme', next ? 'dark' : 'light');
      } catch {
        // 저장할 수 없는 환경이면 이번 방문에만 적용
      }
      return next;
    });
  }, []);

  const switchLocale = useCallback((newLocale: Locale) => {
    setLocale(newLocale);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between mx-auto px-4 max-w-4xl">
          <div className="flex items-center gap-3 font-semibold text-lg">
            <div className="flex items-center justify-center size-9 rounded-xl bg-primary text-primary-foreground shadow-md">
              <span className="material-symbols-outlined text-[22px]">language</span>
            </div>
            <span className="tracking-tight">
              Punycode
              <span className="text-muted-foreground font-normal ml-0.5">Converter</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <div className="flex items-center rounded-full bg-muted p-0.5">
              <button
                onClick={() => switchLocale('ko')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  locale === 'ko'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                한국어
              </button>
              <button
                onClick={() => switchLocale('en')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  locale === 'en'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                EN
              </button>
            </div>
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="inline-flex items-center justify-center rounded-full text-sm font-medium transition-all duration-200 hover:bg-accent hover:text-accent-foreground h-9 w-9 relative"
              aria-label="Toggle theme"
            >
              <span className={`material-symbols-outlined text-[20px] transition-all duration-300 absolute ${isDarkMode ? 'scale-0 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100'}`}>
                light_mode
              </span>
              <span className={`material-symbols-outlined text-[20px] transition-all duration-300 absolute ${isDarkMode ? 'scale-100 rotate-0 opacity-100' : 'scale-0 -rotate-90 opacity-0'}`}>
                dark_mode
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-10 px-4 md:py-16">
        <div className="mx-auto max-w-4xl space-y-10">
          {/* Hero Section */}
          <div className="text-center space-y-4 animate-fade-in">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text">
              {t.title}
            </h1>
            <p className="mx-auto max-w-[500px] text-muted-foreground text-lg">
              {t.subtitle}
            </p>
          </div>

          {/* Converter */}
          <Converter t={t} />

          {/* Info Card */}
          <div className="rounded-2xl border bg-card/50 backdrop-blur text-card-foreground shadow-sm animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center size-10 rounded-xl bg-primary/10 text-primary">
                    <span className="material-symbols-outlined">help</span>
                  </div>
                  <div>
                    <h2 className="font-semibold text-base">{t.whatIsPunycode}</h2>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed max-w-2xl">
                      {t.punycodeDescription}
                    </p>
                  </div>
                </div>
                {locale === 'ko' ? (
                  <a
                    href="https://stomx.net/posts/punycode"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary dark:text-[hsl(220_70%_65%)] hover:bg-primary/20 transition-colors"
                  >
                    {t.learnMore}
                    <span className="material-symbols-outlined text-[14px]">arrow_outward</span>
                  </a>
                ) : null}
              </div>

              {/* Example */}
              <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 p-4 rounded-xl bg-muted/50">
                <div className="flex-1 text-center sm:text-left">
                  <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">
                    {t.originalUnicode}
                  </div>
                  <div className="font-mono text-sm font-medium">mañana.com</div>
                </div>
                <div className="flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px] rotate-90 sm:rotate-0">arrow_forward</span>
                </div>
                <div className="flex-1 text-center sm:text-right">
                  <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-1">
                    {t.encodedPunycode}
                  </div>
                  <div className="font-mono text-sm font-medium">xn--maana-pta.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
