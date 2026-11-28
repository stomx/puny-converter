import tr46 from 'tr46';

// UTS #46 (비전이 처리): 대소문자·전각 문자 매핑, NFC 정규화, 라벨 규칙 검사
const OPTIONS = {
  checkHyphens: true,
  checkBidi: true,
  checkJoiners: true,
  useSTD3ASCIIRules: true,
  transitionalProcessing: false,
};

const toASCIIOrNull = (domain: string): string | null =>
  tr46.toASCII(domain, { ...OPTIONS, verifyDNSLength: true });

export const toPunycode = (input: string): string => {
  const result = toASCIIOrNull(input.trim());
  return result === null ? 'Error: Invalid Unicode' : result;
};

export const toUnicode = (input: string): string => {
  const domain = input.trim();
  const result = tr46.toUnicode(domain, OPTIONS);
  // toUnicode는 길이·빈 라벨을 검사하지 않으므로 toASCII로 한 번 더 확인
  if (result.error || toASCIIOrNull(domain) === null) {
    return 'Error: Invalid Punycode';
  }
  return result.domain;
};
