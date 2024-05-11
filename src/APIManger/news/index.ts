import request from '@/uits/axios';

// 获取调查问卷列表
export const getNewsListServe = () => {
  return request('/news/getNewsList', 'get');
};
