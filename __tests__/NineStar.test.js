const {Solar, Lunar} = require('../lunar');

test('test1', () => {
  const lunar = Solar.fromYmd(1985, 2, 19).getLunar();
  expect(lunar.getYearNineStar().getNumber()).toBe('六');
});

test('test023', () => {
  const lunar = Lunar.fromYmd(2022, 1, 1);
  expect(lunar.getYearNineStar().toString()).toBe('六白金开阳');
});

test('test024', () => {
  const lunar = Lunar.fromYmd(2033, 1, 1);
  expect(lunar.getYearNineStar().toString()).toBe('四绿木天权');
});

test('冬至后时辰九星顺行', () => {
  // 2024年冬至：12月21日
  expect(Solar.fromYmdHms(2024, 12, 20, 0, 0, 0).getLunar().getTime().getNineStar().toString()).toBe('九紫火隐元');
  expect(Solar.fromYmdHms(2024, 12, 21, 0, 0, 0).getLunar().getTime().getNineStar().toString()).toBe('四绿木天权');
  expect(Solar.fromYmdHms(2024, 12, 23, 0, 0, 0).getLunar().getTime().getNineStar().toString()).toBe('一白水天枢');
  expect(Solar.fromYmdHms(2024, 12, 23, 2, 0, 0).getLunar().getTime().getNineStar().toString()).toBe('二黑土天璇');
  // 跨到公历次年后仍然顺行
  expect(Solar.fromYmdHms(2025, 1, 1, 0, 0, 0).getLunar().getTime().getNineStar().toString()).toBe('一白水天枢');
});
