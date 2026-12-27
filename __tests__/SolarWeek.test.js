var {SolarWeek,SolarUtil,Solar} = require('../lunar');

test('testFromMonday', () => {
  const start = 1;
  const week = SolarWeek.fromYmd(2019, 5, 1, start);
  expect(week.toString()).toBe('2019.5.1');
  expect(week.toFullString()).toBe('2019年5月第1周');
  expect(SolarUtil.getWeeksOfMonth(week.getYear(), week.getMonth(), start)).toBe(5);
  expect(week.getFirstDay().toString()).toBe('2019-04-29');
  expect(week.getFirstDayInMonth().toString()).toBe('2019-05-01');
});

test('testFromSunday', () => {
  const start = 0;
  const week = SolarWeek.fromYmd(2019, 5, 1, start);
  expect(week.toString()).toBe('2019.5.1');
  expect(week.toFullString()).toBe('2019年5月第1周');
  expect(SolarUtil.getWeeksOfMonth(week.getYear(), week.getMonth(), start)).toBe(5);
  expect(week.getFirstDay().toString()).toBe('2019-04-28');
  expect(week.getFirstDayInMonth().toString()).toBe('2019-05-01');
});

test('test1', () => {
  const start = 0;
  const week = SolarWeek.fromYmd(2022, 5, 1, start);
  expect(week.getIndex()).toBe(1);
});

test('test2', () => {
  const start = 2;
  const week = SolarWeek.fromYmd(2021, 5, 4, start);
  expect(week.getIndex()).toBe(2);
});

test('test3', () => {
  const start = 0;
  const week = SolarWeek.fromYmd(2022, 3, 6, start);
  expect(week.getIndexInYear()).toBe(11);
});

test('test4', () => {
  expect(Solar.fromYmd(1129, 11, 17).getWeek()).toBe(0);
});

test('test5', () => {
  expect(Solar.fromYmd(1129, 11, 1).getWeek()).toBe(5);
});

test('test6', () => {
  expect(Solar.fromYmd(8, 11, 1).getWeek()).toBe(4);
});

test('test7', () => {
  expect(Solar.fromYmd(1582, 9, 30).getWeek()).toBe(0);
});

test('test8', () => {
  expect(Solar.fromYmd(1582, 1, 1).getWeek()).toBe(1);
});

test('test9', () => {
  expect(Solar.fromYmd(1500, 2, 29).getWeek()).toBe(6);
});

test('test10', () => {
  expect(Solar.fromYmd(9865, 7, 26).getWeek()).toBe(3);
});

test('test11', () => {
  expect(Solar.fromYmd(1961, 9, 30).getWeek()).toBe(6);
  expect(Solar.fromYmdHms(1961, 9, 30, 23, 59, 59).getWeek()).toBe(6);
});

test('test12', () => {
  expect(Solar.fromYmdHms(2021, 9, 15, 0, 0, 0).getWeek()).toBe(3);
  expect(Solar.fromYmdHms(2021, 9, 15, 23, 59, 59).getWeek()).toBe(3);
});

test('testWeeksOfMonthWhenMonthStartsBeforeFirstDay', () => {
  // 月初的星期小于每周第一天时，跨月的第一周也要算成一周，否则会少算一周
  // 2023-01-01 是周日，以周一为一周第一天，1月共6周
  const start = 1;
  expect(Solar.fromYmd(2023, 1, 1).getWeek()).toBe(0);
  expect(SolarUtil.getWeeksOfMonth(2023, 1, start)).toBe(6);
  expect(SolarWeek.fromYmd(2023, 1, 31, start).getIndex()).toBe(6);

  // 2023-10-01 是周日，同理
  expect(SolarUtil.getWeeksOfMonth(2023, 10, start)).toBe(6);
  expect(SolarWeek.fromYmd(2023, 10, 31, start).getIndex()).toBe(6);

  // 2019-01-01 是周二，以周三为一周第一天，同理
  expect(SolarUtil.getWeeksOfMonth(2019, 1, 3)).toBe(6);
  expect(SolarWeek.fromYmd(2019, 1, 31, 3).getIndex()).toBe(6);
});

test('testWeeksOfMonthEqualsLastDayIndex', () => {
  // 一个月的周数，应当等于当月最后一天所在的周序号
  for (let year = 2023; year <= 2026; year++) {
    for (let month = 1; month <= 12; month++) {
      const days = SolarUtil.getDaysOfMonth(year, month);
      for (let start = 0; start < 7; start++) {
        expect(SolarUtil.getWeeksOfMonth(year, month, start))
            .toBe(SolarWeek.fromYmd(year, month, days, start).getIndex());
      }
    }
  }
});

test('1582年10月的周序号按实际天数计算', () => {
  for (let start = 0; start < 7; start++) {
    const last = SolarWeek.fromYmd(1582, 10, 31, start);
    expect(last.getIndex()).toBe(SolarUtil.getWeeksOfMonth(1582, 10, start));
    expect(SolarWeek.fromYmd(1582, 11, 1, start).next(-1, true).toString()).toBe(last.toString());
  }
});

test('testNextSeparateMonthRoundTrip', () => {
  // next(n, true) 跨月后，再用 next(-n, true) 应当回到原来的那一周
  for (let start = 0; start < 7; start++) {
    for (let month = 1; month <= 12; month++) {
      const week = SolarWeek.fromYmd(2019, month, 1, start);
      for (const n of [1, 2, -1, -2]) {
        expect(week.next(n, true).next(-n, true).toString()).toBe(week.toString());
      }
    }
  }
});
