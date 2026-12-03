<template>
  <el-dialog v-model="isShowDialog" title="电话外呼" width="500" @close="close">
    <el-form :model="formData" class="pd-t20" label-width="100px">
      <el-form-item label="外呼类型 :">
        <el-select v-model="formData.scene">
          <el-option v-for="item in callTypeOptions" :key="item.label" :label="item.label" :value="item.value"></el-option>
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="submitForm">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, defineExpose } from 'vue'
import { callTypeOptions } from './const.js'
import { callVoice, queryCallResult } from '@/api/Welcome.js'
import { ElMessage } from 'element-plus'
// 外呼弹窗显示状态
const isShowDialog = ref(false)
// 外呼提交按钮加载状态
const submitLoading = ref(false)
//定时器
const timer = ref(null)
//呼叫状态
const callStatus = ref(0) // 0: 呼叫中, 1: 呼叫成功, 2: 呼叫失败
// 教师表单
const formInitData = {
  scene: 'ACTIVE_CLASS',
  code: ''
}
// 教师表单初始化
const formData = ref({ ...formInitData })
const initData = data => {
  formData.value.code = data.code
  isShowDialog.value = true
}
// 点击提交
const submitForm = () => {
  callStatus.value = 0
  submitLoading.value = true
  let params = {
    scene: formData.value.scene,
    code: formData.value.code
  }
  callVoice(params)
    .then(res => {
      if (res.code === 200) {
        if (res.data.callResult === 'OK') {
          startSetInterval()
        } else {
          submitLoading.value = false
          ElMessage.error('呼叫失败')
        }
      }
    })
    .catch(err => {
      submitLoading.value = false
      ElMessage.error('呼叫失败')
    })
}
//轮询查询外呼结果
const startSetInterval = () => {
  timer.value = setInterval(() => {
    if (callStatus.value !== 0) {
      clearInterval(timer.value)
      timer.value = null
    } else {
      queryCallResultFun()
    }
  }, 3000)
}

const queryCallResultFun = () => {
  queryCallResult({ code: formData.value.code })
    .then(res => {
      if (res.code === 200) {
        callStatus.value = res.data.status
        //0: 呼叫中, 1: 呼叫成功, 2: 呼叫失败
        if (res.data.status === 0) {
          ElMessage.info('正在呼叫中...')
        } else {
          submitLoading.value = false
          if (res.data.status === 1) {
            isShowDialog.value = false
            ElMessage.success('呼叫成功')
          } else {
            ElMessage.error(res.data.msg || '呼叫失败')
          }
        }
      }
    })
    .catch(() => {
      clearInterval(timer.value)
      timer.value = null
      submitLoading.value = false
      ElMessage.error('查询外呼结果失败')
    })
}
//点击关闭
const close = () => {
  timer.value && clearInterval(timer.value)
  timer.value = null
  submitLoading.value = false
  isShowDialog.value = false
}
defineExpose({
  initData
})
</script>

<style lang="scss" scoped></style>
