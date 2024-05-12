import request from '@/uits/axios';

// 获取调查问卷列表
export const getQnrListServe = () => {
  return request('/qnr/getQNRList', 'get');
};

// 删除题目
export const deleteQnrServe = (qnr_id: number) => {
  return request('/qnr/deleteQNR', 'delete', { qnr_id });
};

// 添加题目
export const addQnrServe = (problem: string, option: Array<string>, fatherId: Array<string>) => {
  return request('/qnr/addQnr', 'post', { problem, option, fatherId });
};

// 编辑问卷
export const editQnrServe = () => {};
