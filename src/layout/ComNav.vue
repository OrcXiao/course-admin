<template>
  <el-aside width="200px">
    <div class="logo-wrap">蓝色巨塔管理系统</div>
    <el-menu :default-active="defaultActive" :unique-opened="false" router>
      <el-sub-menu index="/Welcome">
        <template #title>
          <el-icon>
            <Odometer />
          </el-icon>
          <span>迎新管理</span>
        </template>
        <el-menu-item index="/Welcome/WaitingUser">待入营用户</el-menu-item>
        <el-menu-item index="/Welcome/HelperManage">小助手管理</el-menu-item>
      </el-sub-menu>
      <el-sub-menu index="/Educational">
        <template #title>
          <el-icon>
            <ChatLineRound />
          </el-icon>
          <span>教务管理</span>
        </template>
        <el-menu-item index="/Educational/Teacher">教师管理</el-menu-item>
        <el-menu-item index="/Educational/Class">班级管理</el-menu-item>
        <el-menu-item index="/Educational/Student">学生管理</el-menu-item>
      </el-sub-menu>
    </el-menu>
  </el-aside>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Odometer, ChatLineRound } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const defaultActive = ref('')
onMounted(() => {
  defaultActive.value = router.currentRoute.value.path
})
</script>

<style lang="scss" scoped>
.el-aside {
  //background: #001529;
  background: linear-gradient(90deg, #001529 0%, #0c2e5e 100%);
  .logo-wrap {
    height: 60px;
    line-height: 60px;
    text-align: center;
    color: white;
    background: #000a15;
  }
}

:deep(.el-menu) {
  border-right: none;
  background: transparent;

  .el-sub-menu__title {
    color: #fff;
  }

  .el-sub-menu__title:hover {
    background: #213d5b;
  }

  .el-menu-item-group__title {
    padding: 0 !important;
  }

  .el-menu-item {
    color: #fff;
  }

  .el-menu-item:hover {
    background: #213d5b;
  }
  .el-menu-item.is-active {
    background: #1677ff;
  }
}
</style>
