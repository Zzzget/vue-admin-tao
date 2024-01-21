type timeType = 'year' | 'month' | 'date' | 'hours' | 'minute' | 'second';

type throttleFn = () => void;

type debounceFn = <T>(...arg: Array<any>) => T;
