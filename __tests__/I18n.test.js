const {I18n, Lunar, Solar} = require('../lunar');

test('test1', () => {
  const lunar = Lunar.fromYmd(2023,1,1);
  console.log(lunar.toFullString());

  I18n.setLanguage('en');
  console.log(lunar.toFullString());

  I18n.setLanguage('chs');
});

test('切换语言后，八字转阳历', () => {
  const eightChar = Solar.fromYmdHms(1988, 2, 15, 23, 30, 0).getLunar().getEightChar();
  const convert = () => Solar.fromBaZi(eightChar.getYear(), eightChar.getMonth(), eightChar.getDay(), eightChar.getTime()).map(solar => solar.toYmdHms());
  const expected = convert();
  expect(expected).toContain('1988-02-15 23:00:00');
  try {
    I18n.setLanguage('en');
    expect(eightChar.toString()).toBe('WuChen JiaYin GengZi WuZi');
    expect(convert()).toStrictEqual(expected);
  } finally {
    I18n.setLanguage('chs');
  }
  // 不存在的干支
  expect(Solar.fromBaZi('甲丑', '甲寅', '辛丑', '戊子')).toStrictEqual([]);
});

test('神煞', () => {
  expect(Solar.fromYmd(2061, 12, 13).getLunar().getDayXiongSha().filter((s) => s.includes('.'))).toEqual([]);
  for (const [key, name] of [['sn.sanSang', '三丧'], ['sn.guiKu', '鬼哭'], ['sn.daTui', '大退'], ['sn.siLi', '四离']]) {
    expect(I18n.getMessage(key)).toBe(name);
  }
});

