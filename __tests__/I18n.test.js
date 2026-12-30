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

test('切换语言后，已有农历对象按当前语言查询节气', () => {
  const lunar = Solar.fromYmd(2026, 4, 5).getLunar();
  const table = lunar.getJieQiTable();
  const list = lunar.getJieQiList();
  const qingMing = table['清明'];
  const lang = I18n.getLanguage();
  try {
    I18n.setLanguage('en');
    const name = I18n.getMessage('jq.qingMing');
    expect(lunar.getJieQiList()).toBe(list);
    expect(list).toContain(name);
    expect(lunar.getJieQi()).toBe(name);
    expect(lunar.getCurrentJieQi().isJie()).toBe(true);
    expect(lunar.getPrevJieQi(true).getName()).toBe(name);
    expect(lunar.getNextJieQi(true).getName()).toBe(I18n.getMessage('jq.guYu'));
    expect(lunar.getJieQiTable()).toBe(table);
    expect(table[name]).toBe(qingMing);
    expect(table['清明']).toBeUndefined();
    expect(Object.keys(table)).toEqual(list);

    I18n.setLanguage('chs');
    expect(lunar.getCurrentJieQi().getName()).toBe('清明');
    expect(lunar.getJieQiList()).toBe(list);
    expect(lunar.getJieQiTable()).toBe(table);
    expect(list).toContain('清明');
    expect(table['清明']).toBe(qingMing);
    expect(table[name]).toBeUndefined();
    expect(Object.keys(table)).toEqual(list);
  } finally {
    I18n.setLanguage(lang);
  }
});
