import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toPunycode, toUnicode } from './punycodeService.ts';

test('유니코드 → 퓨니코드: UTS #46 매핑', () => {
  const cases: [string, string][] = [
    ['BÜCHER.de', 'xn--bcher-kva.de'],
    ['Straße.de', 'xn--strae-oqa.de'],
    ['한국．ＣＯＭ', 'xn--3e0b707e.com'],
    ['ＡＢＣ.com', 'abc.com'],
    ['Ⅻ.com', 'xii.com'],
    ['한국.com', 'xn--3e0b707e.com'],
    ['한국。com', 'xn--3e0b707e.com'],
    ['한글도메인.kr', 'xn--bj0bj3i97fq8o5lq.kr'],
    ['😀.com', 'xn--e28h.com'],
    ['ß.de', 'xn--zca.de'],
  ];
  for (const [input, expected] of cases) assert.equal(toPunycode(input), expected, input);
});

test('유니코드 → 퓨니코드: 앞뒤 공백·줄바꿈 제거', () => {
  assert.equal(toPunycode('  한국.com  '), 'xn--3e0b707e.com');
  assert.equal(toPunycode('한국.com\n'), 'xn--3e0b707e.com');
});

test('유니코드 → 퓨니코드: 규칙 위반은 오류', () => {
  for (const input of ['한국.com\n카카오.com', '한국..com', '-abc.com', `${'a'.repeat(64)}.com`, 'a‍b.com']) {
    assert.ok(toPunycode(input).startsWith('Error'), JSON.stringify(input));
  }
});

test('퓨니코드 → 유니코드: 대문자 XN-- 처리', () => {
  assert.equal(toUnicode('XN--3E0B707E.COM'), '한국.com');
  assert.equal(toUnicode('xn--bcher-kva.de'), 'bücher.de');
  assert.equal(toUnicode('xn--ls8h.la'), '💩.la');
  assert.equal(toUnicode(' xn--3e0b707e.com '), '한국.com');
});

test('퓨니코드 → 유니코드: 잘못된 퓨니코드는 오류', () => {
  for (const input of ['xn--zzzz-.com', 'xn--a-ecp.ru', 'xn--.com', 'xn--abc', 'xn--mañana.com', 'xn--BCHER-2pa.de', 'abc..com']) {
    assert.ok(toUnicode(input).startsWith('Error'), input);
  }
});

test('FQDN 끝 점 하나는 양방향 모두 보존', () => {
  assert.equal(toPunycode('example.com.'), 'example.com.');
  assert.equal(toPunycode('한국.com.'), 'xn--3e0b707e.com.');
  assert.equal(toPunycode('한국。com。'), 'xn--3e0b707e.com.');
  assert.equal(toUnicode('example.com.'), 'example.com.');
  assert.equal(toUnicode('xn--3e0b707e.com.'), '한국.com.');
  assert.equal(toUnicode('XN--3E0B707E.COM.'), '한국.com.');
});

test('연속 끝 점·점만 있는 입력은 오류', () => {
  for (const input of ['example.com..', '한국.com..', '.', '..']) {
    assert.ok(toPunycode(input).startsWith('Error'), input);
    assert.ok(toUnicode(input).startsWith('Error'), input);
  }
});
