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

test('同一语言更新节气译名后，已有农历对象同步节气查询', () => {
  const key = 'jq.qingMing';
  const solar = Solar.fromYmd(2026, 4, 5);
  for (const lang of ['chs', 'en']) {
    I18n.setLanguage(lang);
    const originalName = I18n.getMessage(key);
    const newName = 'Updated Qing Ming';
    const lunar = solar.getLunar();
    const eve = Solar.fromYmd(2026, 4, 4).getLunar();
    const list = lunar.getJieQiList();
    const table = lunar.getJieQiTable();
    const originalTime = table[originalName];
    try {
      I18n.setMessages(lang, {[key]: newName});
      expect(lunar.getJie()).toBe(newName);
      expect(lunar.getJieQi()).toBe(newName);
      expect(lunar.getCurrentJieQi().getName()).toBe(newName);
      expect(lunar.getCurrentJieQi().isJie()).toBe(true);
      expect(eve.getOtherFestivals()).toContain('寒食节');
      expect(lunar.getJieQiList()).toBe(list);
      expect(lunar.getJieQiTable()).toBe(table);
      expect(list).toContain(newName);
      expect(table[originalName]).toBeUndefined();
      expect(table[newName]).toBe(originalTime);
      expect(table[newName].toYmdHms()).toBe('2026-04-05 02:40:00');
      const fresh = Solar.fromYmd(2026, 4, 5).getLunar();
      expect(lunar.getJieQiList()).toStrictEqual(fresh.getJieQiList());
      expect(lunar.getPrevJie(true).getName()).toBe(fresh.getPrevJie(true).getName());
    } finally {
      I18n.setMessages(lang, {[key]: originalName});
      I18n.setLanguage('chs');
    }
    I18n.setLanguage(lang);
    try {
      expect(lunar.getJieQi()).toBe(originalName);
      expect(lunar.getJieQiTable()[originalName]).toBe(originalTime);
      expect(lunar.getJieQiTable()[newName]).toBeUndefined();
    } finally {
      I18n.setLanguage('chs');
    }
  }
});

test('自定义语言的节气译名随默认语言回退值更新', () => {
  const key = 'jq.qingMing';
  const originalName = I18n.getMessage(key);
  const newName = 'Updated fallback Qing Ming';
  try {
    I18n.setMessages('test-jieqi-fallback', {'sx.rabbit': 'rabbit'});
    I18n.setLanguage('test-jieqi-fallback');
    const lunar = Solar.fromYmd(2026, 4, 5).getLunar();
    expect(lunar.getJieQi()).toBe(originalName);
    I18n.setMessages('chs', {[key]: newName});
    expect(lunar.getJieQi()).toBe(newName);
    expect(lunar.getJie()).toBe(newName);
    expect(I18n.getLanguage()).toBe('test-jieqi-fallback');
    expect(lunar.getJieQiList()).toStrictEqual(Solar.fromYmd(2026, 4, 5).getLunar().getJieQiList());
    I18n.setMessages('chs', {[key]: originalName});
    expect(lunar.getJieQi()).toBe(originalName);
  } finally {
    I18n.setMessages('chs', {[key]: originalName});
    I18n.setLanguage('chs');
  }
});

test('节气译名暂时重复再恢复后，各节气时间不丢失', () => {
  const key1 = 'jq.guYu';
  const key2 = 'jq.xiaoMan';
  const originalName1 = I18n.getMessage(key1);
  const originalName2 = I18n.getMessage(key2);
  const lunar = Solar.fromYmd(2026, 4, 5).getLunar();
  const table = lunar.getJieQiTable();
  const originalTime1 = table[originalName1];
  const originalTime2 = table[originalName2];
  try {
    I18n.setMessages('chs', {[key1]: 'Same term name', [key2]: 'Same term name'});
    expect(lunar.getJieQiTable()).toBe(table);
    expect(lunar.getJieQiList().filter(name => name === 'Same term name')).toHaveLength(2);
    const fresh = Solar.fromYmd(2026, 4, 5).getLunar();
    expect(table['Same term name'].toYmdHms()).toBe(fresh.getJieQiTable()['Same term name'].toYmdHms());
    I18n.setMessages('chs', {[key1]: originalName1, [key2]: originalName2});
    expect(lunar.getJieQiTable()[originalName1]).toBe(originalTime1);
    expect(lunar.getJieQiTable()[originalName2]).toBe(originalTime2);
    expect(fresh.getJieQiTable()[originalName1].toYmdHms()).toBe(originalTime1.toYmdHms());
    expect(fresh.getJieQiTable()[originalName2].toYmdHms()).toBe(originalTime2.toYmdHms());
  } finally {
    I18n.setMessages('chs', {[key1]: originalName1, [key2]: originalName2});
  }
});

test('更新节气译名时保留调用者修改的唯一节气表项', () => {
  const key = 'jq.qingMing';
  const originalName = I18n.getMessage(key);
  const modified = Solar.fromYmdHms(2026, 4, 5, 3, 40, 0);
  const lunar = Solar.fromYmd(2026, 4, 5).getLunar();
  const table = lunar.getJieQiTable();
  const list = lunar.getJieQiList();
  table[originalName] = modified;
  // 旧实现切换语言时也迁移表项的 undefined，而不重算原节气时间。
  const secondKey = 'jq.guYu';
  const secondName = I18n.getMessage(secondKey);
  table[secondName] = undefined;
  try {
    I18n.setMessages('chs', {[key]: 'Customized Qing Ming', [secondKey]: 'Customized Gu Yu'});
    expect(lunar.getJieQiTable()).toBe(table);
    expect(lunar.getJieQiList()).toBe(list);
    expect(table['Customized Qing Ming']).toBe(modified);
    expect(table['Customized Gu Yu']).toBeUndefined();
    I18n.setLanguage('en');
    expect(lunar.getJieQiTable()[I18n.getMessage(key)]).toBe(modified);
    expect(lunar.getJieQiTable()[I18n.getMessage(secondKey)]).toBeUndefined();
  } finally {
    I18n.setMessages('chs', {[key]: originalName, [secondKey]: secondName});
    I18n.setLanguage('chs');
  }
  expect(lunar.getJieQiTable()[originalName]).toBe(modified);
  expect(table[secondName]).toBeUndefined();
});
