<template>
  <div>
    <div>
      <el-button title="点击刷新列表" @click="getAssistantList">
        <el-icon>
          <Refresh />
        </el-icon>
      </el-button>
      <el-button @click="clickHelperHandle('add')" type="primary">新建小助手</el-button>
      <span v-if="list.length" class="cl666666 pd-l40">小助手数量为: {{ list.length }}</span>
    </div>
    <div v-loading="loading" class="helper-wrap pd-t20">
      <div class="helper-item" v-for="item in list" :key="item.assistantId" :class="item.assistantStatus">
        <div class="dis-fl ju-sa">
          <el-text @click="clickHelperHandle('edit', item)" class="cu-pt pd10" type="primary">编辑</el-text>
          <el-text @click="clickRemove(item)" class="cu-pt pd10" type="danger">删除</el-text>
        </div>
        <div class="cover-wrap">
          <img v-if="item.avatar" class="wd100 hg100" :src="item.avatar" alt="" />
          <el-icon v-else class="icon-cover">
            <Avatar />
          </el-icon>
        </div>
        <div class="te-ct fs22 pd10">{{ item.name }}</div>
        <div class="pd-b20 te-ct dis-fl ju-ct">
          <div class="cl0061b2 ft-b" v-if="item.assistantStatus === 'ACTIVE'">
            <el-icon class="avatar-icon">
              <Avatar />
            </el-icon>
            接待小助手
          </div>
          <el-button v-else @click="clickSetHelper(item)">设置为接待小助手</el-button>
        </div>
      </div>
      <div v-if="isNullData" class="wd100 dis-fl ju-ct">
        <el-empty description="暂无数据"></el-empty>
      </div>
    </div>

    <HelperHandleDialog ref="HelperHandleDialogRef" @getTableData="getAssistantList"></HelperHandleDialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Refresh, Avatar } from '@element-plus/icons-vue'
import HelperHandleDialog from './HelperHandleDialog.vue'
import { assistantList, assistantUpdateStatus } from '@/api/Welcome.js'
// 弹框实例
const HelperHandleDialogRef = ref(null)
//列表
const list = ref([])
//加载状态
const loading = ref(false)
//是否有数据
const isNullData = ref(false)
//生命周期
onMounted(() => {
  getAssistantList()
})
//列出小助手列表
const getAssistantList = () => {
  loading.value = true
  isNullData.value = false
  assistantList()
    .then(res => {
      if (res.code === 200) {
        list.value = res.data
        isNullData.value = res.data.length === 0
      }
    })
    .finally(() => {
      loading.value = false
    })
}
// 点击新建小助手
const clickHelperHandle = (type = 'add', data = {}) => {
  let obj = {}
  obj.handleType = type
  obj.itemData = data
  HelperHandleDialogRef.value.initDialog(obj)
}
// 点击删除
const clickRemove = item => {
  if (item.assistantStatus === 'ACTIVE') {
    ElMessage.error('当前小助手为接待小助手，不能删除')
    return
  }
  ElMessageBox.confirm('确定要删除该小助手吗 ?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      assistantUpdateStatus({ assistantId: item.assistantId, status: 'DELETED' }).then(res => {
        if (res.code === 200) {
          ElMessage.success('小助手删除成功')
          getAssistantList()
        }
      })
    })
    .catch(() => {})
}
// 点击设置为接待小助手
const clickSetHelper = item => {
  ElMessageBox.confirm(`确定要将${item.name}设为接待小助手吗 ?`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      assistantUpdateStatus({ assistantId: item.assistantId, status: 'ACTIVE' }).then(res => {
        if (res.code === 200) {
          ElMessage.success('小助手激活成功')
          getAssistantList()
        }
      })
    })
    .catch(() => {})
}
</script>

<style scoped lang="scss">
.helper-wrap {
  display: flex;
  flex-wrap: wrap;
  justify-items: start;

  .helper-item {
    box-sizing: border-box;
    width: 200px;
    margin: 0 20px 20px 0;
    border: 1px solid #e8e8e8;
    border-radius: 6px;
    box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
    overflow: hidden;

    .cover-wrap {
      width: 90%;
      height: 150px;
      margin: 0 auto;
      border: 1px solid #e8e8e8;
      .icon-cover {
        font-size: 100px;
        color: #999999;
        margin-left: 35px;
        margin-top: 25px;
      }
    }
    .avatar-icon {
      position: relative;
      top: 2px;
    }
  }

  .ACTIVE {
    border: 7px solid #1681cb;
  }

  .helper-item:hover {
    box-shadow: 0 0 20px 0 rgba(0, 0, 0, 0.3);
  }
}
</style>
