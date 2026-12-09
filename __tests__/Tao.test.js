var {Tao} = require('../lunar');

test('testToFullString', () => {
  const tao = Tao.fromYmd(2024, 2, 10);
  expect(tao.toString()).toBe('二〇二四年二月初十');
  expect(tao.toFullString()).toBe('道曆二〇二四年，天運丁未年，辛亥月，庚戌日。二月初十日，子時。');
});

test('testToFullStringUseLiNotLi', () => {
  // 道历的历是历法的历，繁体应作「曆」，不是「歷」
  const tao = Tao.fromYmd(2024, 1, 1);
  const full = tao.toFullString();
  expect(full.startsWith('道曆')).toBe(true);
  expect(full.includes('道歷')).toBe(false);
  expect(full).toBe('道曆二〇二四年，天運丁未年，辛亥月，壬申日。正月初一日，子時。');
});

test('testFromYmdHms', () => {
  const tao = Tao.fromYmdHms(2023, 1, 22, 13, 30, 0);
  expect(tao.toString()).toBe('二〇二三年正月廿二');
  expect(tao.toFullString()).toBe('道曆二〇二三年，天運丙午年，己亥月，己巳日。正月廿二日，未時。');
});