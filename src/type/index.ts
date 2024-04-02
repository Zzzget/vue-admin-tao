export type FromData<T> = {
  task_id?: number;
  instruction?: string;
  purpose?: string;
  equipment?: string;
  frequency_list?: Array<T>;
  id?: number;
  problem?: string;
  father_id?: number | Array<string>;
  option?: Array<string>;
};
