import request from '@/uits/axios';

export const getUserInfoServe = () => {
  return request('/userInfo/getUserList', 'get');
};

export const getTaskListServe = () => {
  return request('/task/getTaskList', 'get');
};

export const getTaskFrequencyTypesServe = () => {
  return request('/task/getTaskFrequencyTypes', 'get');
};

export const updateTaskServe = (
  // start_date,
  // end_date,
  task_id: number,
  instruction?: string,
  purpose?: string,
  frequency_id_list?: Array<number>,
  members_id_list?: Array<number>
) => {
  console.log(frequency_id_list);

  return request('/task/getUpdateTask', 'post', {
    task_id,
    instruction,
    purpose,
    frequency_id_list,
    members_id_list
  });
};
