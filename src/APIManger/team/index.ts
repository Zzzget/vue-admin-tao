import request from '@/uits/axios';

// 获取团队列表
export const getTeamListServe = (submitData: { limit: number; page: number }) => {
  const { limit, page } = submitData;
  return request('/team/getTeamList', 'get', {
    limit,
    page
  });
};

// 删除团队成员
export const deleteTeamMemberServe = (submitData: { usur_id: number; team_id: number }) => {
  const { usur_id, team_id } = submitData;
  return request('/team/deleteTeamMember', 'post', {
    usur_id,
    team_id
  });
};
