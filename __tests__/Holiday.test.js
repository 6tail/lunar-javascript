const {HolidayUtil} = require('../lunar');

test('test1', () => {
  expect(HolidayUtil.getHoliday('2020-01-01') + '').toBe('2020-01-01 元旦节 2020-01-01');
  // 将2020-01-01修改为春节
  HolidayUtil.fix('202001011120200101');
  expect(HolidayUtil.getHoliday('2020-01-01') + '').toBe('2020-01-01 春节 2020-01-01');

  // 追加2099-01-01为元旦节
  HolidayUtil.fix('209901010120990101');
  expect(HolidayUtil.getHoliday('2099-01-01') + '').toBe('2099-01-01 元旦节 2099-01-01');

  // 将2020-01-01修改为春节，并追加2099-01-01为元旦节
  HolidayUtil.fix('202001011120200101209901010120990101');
  expect(HolidayUtil.getHoliday('2020-01-01') + '').toBe('2020-01-01 春节 2020-01-01');
  expect(HolidayUtil.getHoliday('2099-01-01') + '').toBe('2099-01-01 元旦节 2099-01-01');

  // 更改节假日名称
  let names =   HolidayUtil.NAMES;
  names[0] = '元旦';
  names[1] = '大年初一';

  HolidayUtil.fix(names, '');
  expect(HolidayUtil.getHoliday('2020-01-01') + '').toBe('2020-01-01 大年初一 2020-01-01');
  expect(HolidayUtil.getHoliday('2099-01-01') + '').toBe('2099-01-01 元旦 2099-01-01');

  // 追加节假日名称和数据
  names = [];
  for (let i = 0, j =   HolidayUtil.NAMES.length; i < j; i++) {
    names[i] =   HolidayUtil.NAMES[i];
  }
  names[9] = '我的生日';
  names[10] = '结婚纪念日';
  names[11] = '她的生日';

  HolidayUtil.fix(names, '20210529912021052920211111:12021111120211201;120211201');
  expect(HolidayUtil.getHoliday('2021-05-29') + '').toBe('2021-05-29 我的生日 2021-05-29');
  expect(HolidayUtil.getHoliday('2021-11-11') + '').toBe('2021-11-11 结婚纪念日 2021-11-11');
  expect(HolidayUtil.getHoliday('2021-12-01') + '').toBe('2021-12-01 她的生日 2021-12-01');
  expect(HolidayUtil.getHolidays(2021, 5).map(h => h.getDay())).toContain('2021-05-29');
  const days = HolidayUtil.getHolidays(2021).map(h => h.getDay());
  expect(days).toContain('2021-11-11');
  expect(days).toEqual(days.slice().sort());
});

test('同名假期按日期修改和删除', () => {
  jest.resetModules();
  const {HolidayUtil} = require('../lunar');
  const names = HolidayUtil.NAMES.concat(['休息日', '休息日']);
  HolidayUtil.fix(names, '20990501912099050220990502:120990502');
  HolidayUtil.fix('20990502:020990503');
  const holiday = HolidayUtil.getHoliday('2099-05-02');
  expect(holiday.isWork()).toBe(true);
  expect(holiday.getTarget()).toBe('2099-05-03');
  HolidayUtil.fix('20990502~000000000');
  expect(HolidayUtil.getHoliday('2099-05-02')).toBe(null);
  expect(HolidayUtil.getHoliday('2099-05-01').getTarget()).toBe('2099-05-02');
});

test('同一批次内先追加再修改同一天的假期', () => {
  jest.resetModules();
  const {HolidayUtil} = require('../lunar');
  HolidayUtil.fix('209905010120990501209905010020990502');
  const holidays = HolidayUtil.getHolidays(2099, 5);
  expect(holidays).toHaveLength(1);
  expect(holidays[0].isWork()).toBe(true);
  expect(holidays[0].getTarget()).toBe('2099-05-02');
});

test('国庆调休与假期之间有中秋节', () => {
  const holidays = HolidayUtil.getHolidaysByTarget(2026, 10, 1);
  expect(holidays.map(h => h.getDay())).toEqual([
    '2026-09-20', '2026-10-01', '2026-10-02', '2026-10-03', '2026-10-04',
    '2026-10-05', '2026-10-06', '2026-10-07', '2026-10-10'
  ]);
  expect(holidays.filter(h => h.isWork()).map(h => h.getDay())).toEqual(['2026-09-20', '2026-10-10']);
});

test('中秋节前后的国庆假期都属于同一个节日', () => {
  expect(HolidayUtil.getHolidaysByTarget('2017-10-01').map(h => h.getDay())).toEqual([
    '2017-09-30', '2017-10-01', '2017-10-02', '2017-10-03',
    '2017-10-05', '2017-10-06', '2017-10-07', '2017-10-08'
  ]);
});

test('test2', () => {
  expect(HolidayUtil.getHoliday('2016-10-04').getTarget()).toBe('2016-10-01');
});

test('2013年清明节和国庆节调休上班', () => {
  const qingming = HolidayUtil.getHoliday('2013-04-07');
  expect(qingming.isWork()).toBe(true);
  expect(qingming.getTarget()).toBe('2013-04-04');

  const nationalDay = HolidayUtil.getHoliday('2013-10-12');
  expect(nationalDay.isWork()).toBe(true);
  expect(nationalDay.getTarget()).toBe('2013-10-01');
});

test('testRemove', () => {
  let holiday = HolidayUtil.getHoliday('2010-01-01');
  expect(holiday.getName()).toBe('元旦');

  HolidayUtil.fix('20100101~000000000000000000000000000');
  holiday = HolidayUtil.getHoliday('2010-01-01');
  expect(holiday).toBe(null);
});

test('test2025', () => {
  let names =   HolidayUtil.NAMES;
  names[0] = '元旦节';

  HolidayUtil.fix(names, '');
  const holiday = HolidayUtil.getHoliday(2025, 1, 1);
  expect(holiday.getName()).toBe('元旦节');
});

test('2012年劳动节和国庆节调休', () => {
  // 国办发明电〔2011〕45号：4月28日、9月29日上班，5月2日、10月8日为普通工作日
  expect(HolidayUtil.getHoliday(2012, 5, 2)).toBe(null);
  expect(HolidayUtil.getHoliday(2012, 10, 8)).toBe(null);
  expect(HolidayUtil.getHolidaysByTarget(2012, 5, 1).map(holiday => holiday.getDay())).toStrictEqual(['2012-04-28', '2012-04-29', '2012-04-30', '2012-05-01']);
  expect(HolidayUtil.getHoliday(2012, 9, 29).isWork()).toBe(true);
  expect(HolidayUtil.getHoliday(2012, 10, 7).isWork()).toBe(false);
});
