import request from '@/uits/axios';

// 获取调查问卷列表
export const getNewsListServe = () => {
  return request('/news/getNewsList', 'get');
};

// 新增新闻接口
export const addNewsServe = (data: any) => {
  // const { show_img, title, content, home_banner, home_recommend } = submitData;
  return request('/news/addNews', 'post', data);
};
