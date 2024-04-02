// 各种常用功能的方法

/**
 * 解决对象使用动态key值出现的报错
 * @param key
 * @param object
 * @returns
 */
export function isValidKey(
  key: string | number | symbol,
  object: object
): key is keyof typeof object {
  return key in object;
}

/**
 * 数据过滤方法
 * 传入不同的参数会调用不同的方法
 * @param {}
 */

function filterDataOverload() {
  const callMap = new Map();
  function Overload(this: Window, ...arg: Array<String>) {
    const key = arg.map(item => typeof item).join(',');
    const fn = callMap.get(key);
    if (fn) return fn.apply(Window, arg);
  }

  Overload.addCtor = function (...arg: Array<String | Function>) {
    const fn = arg.pop();
    if (fn !== 'function') return;
    const key = arg.join(',');
    callMap.set(key, fn);
  };
  return Overload;
}

export const filterData = filterDataOverload();
filterData.addCtor(
  'Array',
  'number',
  (data: Array<Object>, conditionOption: PropertyKey, conditionVal: number): Object => {
    return data.filter((item: Object): Boolean => {
      let a: Boolean = true;
      if (isValidKey(conditionOption, item)) {
        a = item[conditionOption] === conditionVal;
      }
      return a;
    });
  }
);

/**
 * 返回各种格式的时间例如 2023/12/10,2023-12-10......
 * @param time 时间戳
 * @param Delimiter 分隔符
 * @param rangeStart 返回时间的开始单位
 * @param rangeEnd 返回时间的结束单位
 * @returns 时间 2023/12/10,2023-12-10......
 */

export function calculateDate(
  time: Date,
  Delimiter: string,
  rangeStart: timeType = 'year',
  rangeEnd: timeType = 'second'
): string {
  let timeStamp = time || new Date();

  const timeObj: Object = {
    year: timeStamp.getFullYear().toString(),
    month: timeStamp.getMonth().toString().padStart(2, '0'),
    date: timeStamp.getDate().toString().padStart(2, '0'),
    hours: timeStamp.getHours().toString().padStart(2, '0'),
    minute: timeStamp.getMinutes().toString().padStart(2, '0'),
    second: timeStamp.getSeconds().toString().padStart(2, '0')
  };
  const timeArr: Array<PropertyKey> = ['year', 'month', 'date', 'hours', 'minute', 'second'];
  let tiemDate_1: Array<string> = [];
  let tiemDate_2: Array<string> = [];
  console.log(timeArr.indexOf(rangeEnd));

  for (let i = timeArr.indexOf(rangeStart); i <= timeArr.indexOf(rangeEnd); i++) {
    let key = timeArr[i];
    if (isValidKey(key, timeObj) && i <= 2) {
      tiemDate_1.push(timeObj[key]);
    }
    if (isValidKey(key, timeObj) && i > 2) {
      tiemDate_2.push(timeObj[key]);
    }
  }
  let date = tiemDate_1.join(Delimiter) + ' ' + tiemDate_2.join(':');
  return timeArr.indexOf(rangeEnd) <= 2 ? date.trim() : date;
}

// 节流
export function throttle(fn: throttleFn, interval: number): throttleFn {
  let time = 0;
  function _thtottle() {
    const thisTime = new Date().getTime();
    const elapsedTime = thisTime - time;
    if (elapsedTime - interval >= 0) {
      fn.bind(Window);
    }
  }
  return _thtottle;
}

// 防抖
export function debounce(fn: debounceFn, time: number) {
  let timeout: NodeJS.Timeout;
  return function (this: Window, ...arg: Array<any>) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      fn.apply(this, arg);
    }, time);
  };
}
