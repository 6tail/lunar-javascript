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

test('切换语言后，已有农历对象按当前语言查询节气', () => {
    const lunar = Solar.fromYmd(2026, 4, 5).getLunar();
    const table = lunar.getJieQiTable();
    const list = lunar.getJieQiList();

    expect(lunar.getJieQiList()).toStrictEqual(['DA_XUE', '冬至', '小寒', '大寒', '立春', '雨水', '惊蛰', '春分', '清明', '谷雨', '立夏', '小满', '芒种', '夏至', '小暑', '大暑', '立秋', '处暑', '白露', '秋分', '寒露', '霜降', '立冬', '小雪', '大雪', 'DONG_ZHI', 'XIAO_HAN', 'DA_HAN', 'LI_CHUN', 'YU_SHUI', 'JING_ZHE']);
    expect(list).toStrictEqual(['DA_XUE', '冬至', '小寒', '大寒', '立春', '雨水', '惊蛰', '春分', '清明', '谷雨', '立夏', '小满', '芒种', '夏至', '小暑', '大暑', '立秋', '处暑', '白露', '秋分', '寒露', '霜降', '立冬', '小雪', '大雪', 'DONG_ZHI', 'XIAO_HAN', 'DA_HAN', 'LI_CHUN', 'YU_SHUI', 'JING_ZHE']);

    expect(lunar.getJieQiTable()['Fresh Green']).toBeUndefined();
    expect(table['Fresh Green']).toBeUndefined();

    I18n.setLanguage('en');

    // 需要先调用getJieQiList()或getJieQiTable()才能触发引用更新
    expect(lunar.getJieQiList()).toStrictEqual([
        'DA_XUE',
        "Winter Solstice",
        "Lesser Cold",
        "Great Cold",
        "Spring Beginning",
        "Rain Water",
        "Awakening from Hibernation",
        "Spring Equinox",
        "Fresh Green",
        "Grain Rain",
        "Beginning of Summer",
        "Lesser Fullness",
        "Grain in Ear",
        "Summer Solstice",
        "Lesser Heat",
        "Greater Heat",
        "Beginning of Autumn",
        "End of Heat",
        "White Dew",
        "Autumnal Equinox",
        "Cold Dew",
        "First Frost",
        "Beginning of Winter",
        "Light Snow",
        "Heavy Snow",
        'DONG_ZHI',
        'XIAO_HAN',
        'DA_HAN',
        'LI_CHUN',
        'YU_SHUI',
        'JING_ZHE'
    ]);
    expect(list).toStrictEqual([
        'DA_XUE',
        "Winter Solstice",
        "Lesser Cold",
        "Great Cold",
        "Spring Beginning",
        "Rain Water",
        "Awakening from Hibernation",
        "Spring Equinox",
        "Fresh Green",
        "Grain Rain",
        "Beginning of Summer",
        "Lesser Fullness",
        "Grain in Ear",
        "Summer Solstice",
        "Lesser Heat",
        "Greater Heat",
        "Beginning of Autumn",
        "End of Heat",
        "White Dew",
        "Autumnal Equinox",
        "Cold Dew",
        "First Frost",
        "Beginning of Winter",
        "Light Snow",
        "Heavy Snow",
        'DONG_ZHI',
        'XIAO_HAN',
        'DA_HAN',
        'LI_CHUN',
        'YU_SHUI',
        'JING_ZHE'
    ]);

    expect(lunar.getJieQiTable()['清明']).toBeUndefined();
    expect(table['清明']).toBeUndefined();

    I18n.setLanguage('chs');
});
