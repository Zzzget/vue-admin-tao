interface memu {
  title: string;
  route?: string;
  child?: Array<memu>;
}
export const memu: Array<memu> = [
  {
    title: '任务管理',
    child: [
      {
        title: '任务列表',
        route: '/home/tasklist'
      }
    ]
  },
  {
    title: '团队管理',
    child: [
      {
        title: '团队列表',
        route: '/home/teamlist'
      }
    ]
  },
  {
    title: '新闻管理',
    child: [
      {
        title: '添加新闻',
        route: '/home/editNews'
      },
      {
        title: '新闻列表',
        route: '/home/newslist'
      }
    ]
  },
  {
    title: '问卷管理',
    child: [
      {
        title: '编辑题目',
        route: '/home/editQnr'
      },
      {
        title: '题目列表',
        route: '/home/qnrList'
      }
    ]
  }
];
