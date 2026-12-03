<template>
  <div class="dis-fl ju-sb">
    <div class="pd-t20 pd-l20">
      <!--      <el-icon class="cl999999 cu-pt">-->
      <!--        <Fold/>-->
      <!--      </el-icon>-->
    </div>
    <div class="pd-t20 dis-fl">
      <div class="pd-r20 mg-t5">
        <el-icon class="cl999999">
          <Search />
        </el-icon>
      </div>
      <div class="pd-r20">
        <el-icon class="cl999999 mg-t5">
          <Bell />
        </el-icon>
      </div>
      <div class="pd-r10">
        <el-avatar class="cl999999" size="small" src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png" />
      </div>
      <div class="cl666666">管理员</div>
      <div class="pd-l30 cu-pt cl666666" @click="clickLogout">退出</div>
    </div>
  </div>
</template>

<script setup>
import { Bell, Search } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'

const router = useRouter()
// 点击退出
const clickLogout = () => {
  ElMessageBox.confirm('确定退出当前系统 ?', '', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    router.push('/')
  })
}
</script>

<style lang="scss" scoped>
.el-header {
  background: #ffffff;
  border-bottom: 1px solid #ebeef5;
  padding: 0;
}
</style>
