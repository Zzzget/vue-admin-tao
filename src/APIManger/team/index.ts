import request from '@/uits/axios';

// 获取团队列表
export const getTeamListServe = (submitData: { limit: number; page: number }) => {
  const { limit, page } = submitData
  return request('/team/getTeamList', 'get', {
    limit,
    page
  });
};