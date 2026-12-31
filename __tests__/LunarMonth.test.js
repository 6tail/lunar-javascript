var {LunarMonth, I18n} = require('../lunar');

test('test1', () => {
  const month = LunarMonth.fromYm(2023, 1);
  expect(month.getIndex()).toBe(1);
  expect(month.getGanZhi()).toBe('甲寅');
});

test('test2', () => {
  const month = LunarMonth.fromYm(2023, -2);
  expect(month.getIndex()).toBe(3);
  expect(month.getGanZhi()).toBe('乙卯');
});

test('test3', () => {
  const month = LunarMonth.fromYm(2023, 3);
  expect(month.getIndex()).toBe(4);
  expect(month.getGanZhi()).toBe('丙辰');
});

test('test4', () => {
  const month = LunarMonth.fromYm(2024, 1);
  expect(month.getIndex()).toBe(1);
  expect(month.getGanZhi()).toBe('丙寅');
});

test('test5', () => {
  const month = LunarMonth.fromYm(2023, 12);
  expect(month.getIndex()).toBe(13);
  expect(month.getGanZhi()).toBe('乙丑');
});

test('test6', () => {
  const month = LunarMonth.fromYm(2022, 1);
  expect(month.getIndex()).toBe(1);
  expect(month.getGanZhi()).toBe('壬寅');
});

test('方位描述', () => {
  let month = LunarMonth.fromYm(2024, 1);
  expect(month.getPositionXiDesc()).toBe('西南');
  expect(month.getPositionYangGuiDesc()).toBe('正西');
  expect(month.getPositionYinGuiDesc()).toBe('西北');
  expect(month.getPositionFuDesc()).toBe('西北');
  expect(month.getPositionFuDesc(1)).toBe('正东');
  expect(month.getPositionCaiDesc()).toBe('西南');

  // 闰月
  month = LunarMonth.fromYm(2023, -2);
  expect(month.getPositionXiDesc()).toBe('西北');
  expect(month.getPositionCaiDesc()).toBe('东北');
});

test('切换语言后的太岁方位', () => {
  const positions = () => [1, 3, 4].map(m => LunarMonth.fromYm(2023, m)).map(month => month.getPositionTaiSui() + ' ' + month.getPositionTaiSuiDesc());
  expect(positions()).toStrictEqual(['艮 东北', '坤 西南', '巽 东南']);
  try {
    I18n.setLanguage('en');
    expect(positions()).toStrictEqual(['Gen Northeast', 'Kun Southwest', 'Xun Southeast']);
  } finally {
    I18n.setLanguage('chs');
  }
});
