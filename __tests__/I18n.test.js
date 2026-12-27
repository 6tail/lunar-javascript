const {I18n, Lunar, Solar} = require('../lunar');

test('test1', () => {
  const lunar = Lunar.fromYmd(2023,1,1);
  console.log(lunar.toFullString());

  I18n.setLanguage('en');
  console.log(lunar.toFullString());

  I18n.setLanguage('chs');
});

test('神煞', () => {
  expect(Solar.fromYmd(2061, 12, 13).getLunar().getDayXiongSha().filter((s) => s.includes('.'))).toEqual([]);
  for (const [key, name] of [['sn.sanSang', '三丧'], ['sn.guiKu', '鬼哭'], ['sn.daTui', '大退'], ['sn.siLi', '四离']]) {
    expect(I18n.getMessage(key)).toBe(name);
  }
});

