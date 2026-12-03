import componentLayout from '../layout/index.vue'

const routes = [
  {
    path: '/',
    name: 'Login',
    component: () => import(/* webpackChunkName: "about" */ '../views/Login/index.vue')
  },
  {
    path: '/Welcome',
    name: 'Welcome',
    meta: {
      title: '迎新管理'
    },
    component: componentLayout,
    children: [
      {
        path: '/Welcome/WaitingUser',
        name: 'WaitingUser',
        meta: {
          title: '待入营用户'
        },
        component: () => import('../views/Welcome/WaitingUser/index.vue'),
      },
      {
        path: '/Welcome/HelperManage',
        name: 'HelperManage',
        meta: {
          title: '小助手管理'
        },
        component: () => import('../views/Welcome/HelperManage/index.vue'),
      },
    ]
  },
  {
    path: '/Educational',
    name: 'Educational',
    meta: {
      title: '教务管理'
    },
    component: componentLayout,
    children: [
      {
        path: '/Educational/Teacher',
        name: 'Teacher',
        meta: {
          title: '教师管理'
        },
        component: () => import('../views/Educational/Teacher/index.vue'),
      },
      {
        path: '/Educational/Class',
        name: 'Class',
        meta: {
          title: '班级管理'
        },
        component: () => import('../views/Educational/Class/index.vue'),
      },
      {
        path: '/Educational/Student',
        name: 'Student',
        meta: {
          title: '学生管理'
        },
        component: () => import('../views/Educational/Student/index.vue'),
      },
    ]
  },
]

export default routes