import React, { useState, useRef, useCallback, useEffect, useMemo, memo } from 'react';
import { toPunycode, toUnicode } from '../services/punycodeService';
import { Translations } from '../services/i18n';

type ConversionMode = 'text-to-punycode' | 'punycode-to-text';

interface ConverterProps {
  t: Translations;
}

// rendering-hoist-jsx: 정적 스타일 클래스 추출
const MODE_BUTTON_BASE = 'inline-flex items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';
const MODE_BUTTON_ACTIVE = `${MODE_BUTTON_BASE} bg-background text-foreground shadow-md`;
const MODE_BUTTON_INACTIVE = `${MODE_BUTTON_BASE} hover:text-foreground`;

const ICON_BUTTON_CLASS = 'p-1.5 rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors';

// rerender-memo: 메모이제이션으로 불필요한 리렌더링 방지
export const Converter = memo<ConverterProps>(({ t }) => {
  const [mode, setMode] = useState<ConversionMode>('text-to-punycode');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [isConverting, setIsConverting] = useState(false);

  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const convertTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // js-cache-function-results: isError 메모이제이션
  const isError = useMemo(() => output.startsWith('Error'), [output]);

  // 실시간 변환 (debounced)
  useEffect(() => {
    if (convertTimeoutRef.current) {
      clearTimeout(convertTimeoutRef.current);
    }

    const trimmedInput = input.trim();
    if (!trimmedInput) {
      setOutput('');
      setIsConverting(false);
      return;
    }

    setIsConverting(true);
    convertTimeoutRef.current = setTimeout(() => {
      const result = mode === 'text-to-punycode'
        ? toPunycode(input)
        : toUnicode(input);
      setOutput(result);
      setIsConverting(false);
    }, 150);

    return () => {
      if (convertTimeoutRef.current) {
        clearTimeout(convertTimeoutRef.current);
      }
    };
  }, [input, mode]);

  const handleClear = useCallback(() => {
    setInput('');
    setOutput('');
  }, []);

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInput(text);
    } catch (err) {
      console.error('Failed to read clipboard contents: ', err);
    }
  }, []);

  const handleCopy = useCallback(() => {
    if (!output || output.startsWith('Error')) return;
    navigator.clipboard.writeText(output);
    setCopied(true);

    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
  }, [output]);

  const switchMode = useCallback((newMode: ConversionMode) => {
    if (mode === newMode) return;
    // 모드 전환 시 입력/출력 스왑
    if (output && !output.startsWith('Error')) {
      setInput(output);
      setMode(newMode);
    } else {
      setMode(newMode);
      setInput('');
      setOutput('');
    }
  }, [mode, output]);

  // rerender-derived-state: 파생 상태를 렌더 시점에 계산
  const inputLabel = mode === 'text-to-punycode' ? t.unicodeInput : t.punycodeInput;
  const outputLabel = mode === 'text-to-punycode' ? t.punycodeOutput : t.unicodeOutput;
  const placeholder = mode === 'text-to-punycode' ? t.placeholder.textToPunycode : t.placeholder.punycodeToText;

  return (
    <div className="w-full animate-fade-in">
      {/* Mode Toggles */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex items-center rounded-full bg-muted p-1 text-muted-foreground">
          <button
            onClick={() => switchMode('text-to-punycode')}
            className={mode === 'text-to-punycode' ? MODE_BUTTON_ACTIVE : MODE_BUTTON_INACTIVE}
          >
            <span className="material-symbols-outlined text-[18px] mr-2">language</span>
            {t.textToPunycode}
          </button>
          <button
            onClick={() => switchMode('punycode-to-text')}
            className={mode === 'punycode-to-text' ? MODE_BUTTON_ACTIVE : MODE_BUTTON_INACTIVE}
          >
            <span className="material-symbols-outlined text-[18px] mr-2">code</span>
            {t.punycodeToText}
          </button>
        </div>
      </div>

      {/* Converter Card */}
      <div className="rounded-2xl border bg-card text-card-foreground shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
          {/* Input Section */}
          <div className="p-5 space-y-3">
            <div className="flex justify-between items-center">
              <label htmlFor="converter-input" className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px]">edit</span>
                {inputLabel}
              </label>
              <div className="flex items-center gap-1">
                <button
                  onClick={handlePaste}
                  aria-label="Paste from clipboard"
                  className={ICON_BUTTON_CLASS}
                >
                  <span className="material-symbols-outlined text-[16px]">content_paste</span>
                </button>
                <button
                  onClick={handleClear}
                  aria-label={t.clear}
                  className={ICON_BUTTON_CLASS}
                >
                  <span className="material-symbols-outlined text-[16px]">backspace</span>
                </button>
              </div>
            </div>
            <textarea
              id="converter-input"
              name="converter-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full min-h-[160px] rounded-lg border-0 bg-muted/50 px-4 py-3 text-sm shadow-inner placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none font-mono transition-all"
              placeholder={placeholder}
            />
          </div>

          {/* Output Section */}
          <div className="p-5 space-y-3 bg-muted/20">
            <div className="flex justify-between items-center">
              <label id="output-label" className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                {isConverting ? (
                  <>
                    <span className="material-symbols-outlined text-[16px] animate-spin">progress_activity</span>
                    {t.readyToConvert}
                  </>
                ) : (
                  <>
                    <span className={`material-symbols-outlined text-[16px] ${isError ? 'text-destructive' : ''}`}>
                      {isError ? 'error' : 'output'}
                    </span>
                    {outputLabel}
                  </>
                )}
              </label>
              {output && !isError ? (
                <button
                  onClick={handleCopy}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                    copied
                      ? 'bg-success/20 text-success'
                      : 'bg-primary/10 text-primary dark:text-[hsl(220_70%_65%)] hover:bg-primary/20'
                  }`}
                >
                  <span className={`material-symbols-outlined text-[14px] ${copied ? 'filled' : ''}`}>
                    {copied ? 'check_circle' : 'content_copy'}
                  </span>
                  {copied ? t.copied : t.copy}
                </button>
              ) : null}
            </div>
            <div
              role="textbox"
              aria-readonly="true"
              aria-labelledby="output-label"
              className={`min-h-[160px] w-full rounded-lg bg-background/80 px-4 py-3 text-sm font-mono break-all select-all cursor-text transition-all ${
                !output
                  ? 'text-muted-foreground flex items-center'
                  : isError
                    ? 'text-destructive'
                    : 'text-foreground'
              }`}
            >
              {output || t.readyToConvert}
            </div>
          </div>
        </div>
      </div>

      {/* Swap Button (Mobile) */}
      <div className="flex justify-center -mt-4 md:hidden relative z-10">
        <button
          onClick={() => switchMode(mode === 'text-to-punycode' ? 'punycode-to-text' : 'text-to-punycode')}
          className="p-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
          aria-label="Swap conversion direction"
        >
          <span className="material-symbols-outlined text-[20px]">swap_vert</span>
        </button>
      </div>
    </div>
  );
});

Converter.displayName = 'Converter';
