import {createRouter, createWebHashHistory} from 'vue-router'
import routes from "./routers";
import {ElMessage} from "element-plus";

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  let CourseAccessToken = localStorage.getItem('CourseAccessToken')
  let CourseRefreshToken = localStorage.getItem('CourseRefreshToken')
  if (to.path === '/') {
    next()
  } else {
    if (!CourseAccessToken || !CourseRefreshToken) {
      ElMessage.warning('请重新登录, 获取token')
      next({path: '/'})
    } else {
      next()
    }
  }
})
export default router
