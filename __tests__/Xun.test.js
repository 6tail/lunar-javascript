var {Solar, I18n, LunarUtil} = require('../lunar');

test('旬', () => {
  const solar = Solar.fromYmdHms(2020, 11, 19, 0, 0, 0);
  const lunar = solar.getLunar();
  expect(lunar.getYearXun()).toBe('甲午');
});

test('旬空', () => {
  const solar = Solar.fromYmdHms(2020, 11, 19, 0, 0, 0);
  const lunar = solar.getLunar();
  expect(lunar.getYearXunKong()).toBe('辰巳');
  expect(lunar.getMonthXunKong()).toBe('午未');
  expect(lunar.getDayXunKong()).toBe('戌亥');
});

test('八字旬空', () => {
  const solar = Solar.fromYmdHms(1990, 12, 23, 8, 37, 0);
  const lunar = solar.getLunar();
  const eightChar = lunar.getEightChar();
  expect(eightChar.getDayXunKong()).toBe('子丑');
});

test('切换语言后的旬、旬空和流月干支', () => {
  const values = () => LunarUtil.JIA_ZI.map(ganZhi => [LunarUtil.XUN.indexOf(LunarUtil.getXun(ganZhi)), LunarUtil.XUN_KONG.indexOf(LunarUtil.getXunKong(ganZhi))]);
  // 每旬10个干支
  const expected = LunarUtil.JIA_ZI.map((ganZhi, i) => [Math.floor(i / 10), Math.floor(i / 10)]);
  expect(values()).toStrictEqual(expected);
  // 2022年壬寅年正月为壬寅月
  const liuNian = Solar.fromYmdHms(2022, 3, 1, 12, 0, 0).getLunar().getEightChar().getYun(1).getDaYun()[0].getLiuNian()[0];
  expect(liuNian.getGanZhi()).toBe('壬寅');
  expect(liuNian.getLiuYue()[0].getGanZhi()).toBe('壬寅');
  try {
    I18n.setLanguage('en');
    expect(values()).toStrictEqual(expected);
    expect(LunarUtil.getXun('BingYin')).toBe('JiaZi');
    expect(LunarUtil.getXun('WuShen')).toBe('JiaChen');
    expect(liuNian.getGanZhi()).toBe('RenYin');
    expect(liuNian.getLiuYue()[0].getGanZhi()).toBe('RenYin');
  } finally {
    I18n.setLanguage('chs');
  }
});
