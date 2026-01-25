// rendering-hoist-jsx: 정적 번역 데이터를 컴포넌트 외부로 추출
export type Locale = 'ko' | 'en';

export const translations = {
  ko: {
    title: '퓨니코드 즉시 변환',
    subtitle: 'IDN 도메인과 ASCII 퓨니코드 간 변환',
    textToPunycode: '텍스트 → 퓨니코드',
    punycodeToText: '퓨니코드 → 텍스트',
    unicodeInput: '유니코드 입력 (텍스트)',
    punycodeInput: '퓨니코드 입력 (텍스트)',
    punycodeOutput: '퓨니코드 출력',
    unicodeOutput: '유니코드 출력',
    clear: '지우기',
    convert: '변환',
    copy: '복사',
    copied: '복사됨',
    readyToConvert: '변환 대기 중...',
    placeholder: {
      textToPunycode: '예: café.com 또는 한국.com',
      punycodeToText: '예: xn--caf-dma.com',
    },
    whatIsPunycode: '퓨니코드란?',
    learnMore: '자세히 보기',
    punycodeDescription:
      '퓨니코드는 유니코드 문자를 ASCII 호환 인코딩(ACE) 형식으로 변환하는 특수 인코딩 방식입니다. 이 시스템을 통해 한글, 이모지, 아랍어 등 비라틴 문자를 포함한 국제화 도메인 이름(IDN)을 ASCII 문자만 허용하는 글로벌 도메인 네임 시스템(DNS)에서 사용할 수 있습니다.',
    originalUnicode: '원본 (유니코드)',
    encodedPunycode: '인코딩 (퓨니코드)',
  },
  en: {
    title: 'Convert Punycode Instantly',
    subtitle: 'Seamlessly translate between international domain names (IDN) and ASCII Punycode strings.',
    textToPunycode: 'Text to Punycode',
    punycodeToText: 'Punycode to Text',
    unicodeInput: 'Unicode Input (Text)',
    punycodeInput: 'Punycode Input (Text)',
    punycodeOutput: 'Punycode Output',
    unicodeOutput: 'Unicode Output',
    clear: 'Clear',
    convert: 'Convert',
    copy: 'Copy',
    copied: 'Copied',
    readyToConvert: 'Ready to convert...',
    placeholder: {
      textToPunycode: 'e.g. café.com or 한국.com',
      punycodeToText: 'e.g. xn--caf-dma.com',
    },
    whatIsPunycode: 'What is Punycode?',
    learnMore: 'Learn more',
    punycodeDescription:
      'Punycode is a special encoding scheme used to convert Unicode characters into an ASCII-compatible format (ACE). This system allows Internationalized Domain Names (IDNs) containing non-Latin characters (like Korean Hangul, Emoji, or Arabic) to be supported by the global Domain Name System (DNS), which historically only accepts ASCII characters.',
    originalUnicode: 'Original (Unicode)',
    encodedPunycode: 'Encoded (Punycode)',
  },
} as const;

export type Translations = typeof translations.en;
