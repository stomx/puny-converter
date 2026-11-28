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

// FQDN의 끝 점(루트) 하나는 떼어 두고 변환한 뒤 다시 붙인다 (UTS #46이 매핑하는 。．｡ 포함)
const ROOT_DOT = /[.\u3002\uFF0E\uFF61]$/;
const splitRootDot = (input: string): [string, string] => {
  const domain = input.trim();
  return ROOT_DOT.test(domain) ? [domain.slice(0, -1), '.'] : [domain, ''];
};

export const toPunycode = (input: string): string => {
  const [domain, rootDot] = splitRootDot(input);
  const result = toASCIIOrNull(domain);
  return result === null ? 'Error: Invalid Unicode' : result + rootDot;
};

export const toUnicode = (input: string): string => {
  const [domain, rootDot] = splitRootDot(input);
  const result = tr46.toUnicode(domain, OPTIONS);
  // toUnicode는 길이·빈 라벨을 검사하지 않으므로 toASCII로 한 번 더 확인
  if (result.error || toASCIIOrNull(domain) === null) {
    return 'Error: Invalid Punycode';
  }
  return result.domain + rootDot;
};
