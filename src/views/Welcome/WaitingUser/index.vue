<template>
  <cm-table ref="tableRef" :api="candidateUserSearchList" :columns="tableColumns" :form-config="formConfig" :form-model="formModel">
    <template #renderHandleButtons>
      <el-button type="primary" @click="clickDownloadUserData">下载用户数据</el-button>
      <el-button @click="clickOutboundCalls">一键外呼</el-button>
      <el-button @click="clickUrging">一键催加</el-button>
    </template>
    <template #renderStatus="{ text }">
      <span>{{ statusObj[text]?.label }}</span>
    </template>
    <template #renderSMSExpanding="{ row }">
      <div v-if="row.orderId" class="width60 cl409eff te-ct cu-pt" @click="clickSend(row)">发送</div>
    </template>
    <template #renderOutboundCalls="{ row }">
      <div v-if="row.phone" class="width60 cl409eff te-ct cu-pt" @click="clickOutboundCallsBtn(row)">呼叫</div>
      <span v-else>--</span>
    </template>
  </cm-table>
  <!--  外呼-->
  <OutboundCallsDialog ref="OutboundCallsDialogRef"></OutboundCallsDialog>
  <!--  一键外呼-->
  <OneOutboundCallsDialog ref="OneOutboundCallsDialogRef"></OneOutboundCallsDialog>
  <!--  一键催加-->
  <OneUrgingDialog ref="OneUrgingDialogRef"></OneUrgingDialog>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { formConfig, columns, statusObj } from './const.js'
import { candidateUserSearchList, sendSMS, download } from '@/api/Welcome.js'
import { ElMessage, ElMessageBox } from 'element-plus'
import OutboundCallsDialog from './OutboundCallsDialog.vue'
import OneOutboundCallsDialog from './OneOutboundCallsDialog.vue'
import OneUrgingDialog from './OneUrgingDialog.vue'
//表格实例
const tableRef = ref(null)
//外呼弹窗
const OutboundCallsDialogRef = ref(null)
//一键外呼弹窗
const OneOutboundCallsDialogRef = ref(null)
//一键催加弹窗
const OneUrgingDialogRef = ref(null)
//表格列数据
const tableColumns = reactive(columns)
//查询表单对象
let formModel = reactive({
  phone: '',
  status: ''
})
//下载用户数据
const clickDownloadUserData = () => {
  if (tableRef.value.returnTableData().total.value === 0) {
    ElMessage.warning('当前用户数据为空, 无法下载')
    return
  }
  let params = {
    phone: formModel.phone,
    status: formModel.status
  }
  download(params).then(res => {
    const link = document.createElement('a')
    const blob = new Blob([res.data], { type: 'application/vnd.ms-excel' })
    const reader = new FileReader()
    reader.readAsText(blob)
    reader.onload = e => {
      const name = '用户数据.xls'
      const url = window.URL.createObjectURL(blob)
      link.href = url
      link.download = name
      link.click()
      window.URL.revokeObjectURL(url)
    }
  })
}
//点击发送
const clickSend = row => {
  ElMessageBox.confirm('确定要短信催加吗 ?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      let params = {}
      params.orderId = row.orderId
      params.code = row.code
      sendSMS(params).then(res => {
        if (res.code === 200) {
          ElMessage.success('短信催加成功')
          tableRef.value.refresh()
        }
      })
    })
    .catch(() => {})
}
//点击呼叫
const clickOutboundCallsBtn = row => {
  OutboundCallsDialogRef.value.initData(row)
}
//点击一键外呼
const clickOutboundCalls = () => {
  OneOutboundCallsDialogRef.value.initData()
}
//点击一键催加
const clickUrging = () => {
  OneUrgingDialogRef.value.initData()
}
</script>

<style lang="scss" scoped></style>
