<template>
  <el-dialog v-model="isShowDialog" title="一键催加" width="500" @close="close">
    <el-form ref="formRef" :model="formData" :rules="rules" class="pd-t20" label-width="100px">
      <el-form-item label="催加范围 :" prop="timeRange">
        <el-date-picker
          v-model="formData.timeRange"
          :disabled-date="disabledDate"
          end-placeholder="结束日期"
          range-separator="至"
          start-placeholder="开始日期"
          type="daterange"
          value-format="YYYY-MM-DD"
        />
      </el-form-item>
      <el-form-item label="催加进程 :">
        <div class="dis-fl">
          <div v-if="!currentStatus" class="dis-fl ai-ct">
            <div class="rot bk00a854"></div>
            <div class="mg-l5">空闲</div>
          </div>
          <div v-else class="dis-fl ai-ct">
            <div class="rot bke8380d"></div>
            <div class="mg-l5">占用中</div>
          </div>
          <div class="cl0061b2 mg-l20 cu-pt" @click="queryBatchJobPOSTFun('refresh')">刷新</div>
        </div>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="submitForm(formRef)">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, defineExpose } from 'vue'
import { batchJobPOST, queryBatchJobPOST } from '@/api/Welcome.js'
import { ElMessage } from 'element-plus'
// 表单对象
const formRef = ref(null)
// 外呼弹窗显示状态
const isShowDialog = ref(false)
// 外呼提交按钮加载状态
const submitLoading = ref(false)
// 当前状态
const currentStatus = ref(0)
// 表单
const formInitData = {
  timeRange: ''
}
const disabledDate = time => {
  return time.getTime() > Date.now()
}
// 教师表单初始化
const formData = ref({ ...formInitData })
// 教师表单验证规则
const rules = {
  timeRange: [{ required: false, type: 'array', message: '催加范围不能为空', trigger: 'change' }]
}
// 初始化数据
const initData = () => {
  queryBatchJobPOSTFun()
  isShowDialog.value = true
}
//查询外呼任务
const queryBatchJobPOSTFun = type => {
  queryBatchJobPOST().then(res => {
    if (res.code === 200) {
      currentStatus.value = res.data?.sendMessageJobs
      if (type === 'refresh') {
        ElMessage.success('进程已经刷新')
      }
    }
  })
}
// 点击提交
const submitForm = async formEl => {
  if (!formEl) return
  await formEl.validate(async valid => {
    if (valid) {
      if (currentStatus.value) {
        ElMessage.warning('进程占用中，上个任务结束后才能创建新任务')
        return
      }

      let params = {
        jobType: 1
      }
      params.from = formData.value.timeRange[0]
      params.to = formData.value.timeRange[1]
      batchJobPOST(params).then(res => {
        if (res.code === 200) {
          ElMessage.success('任务创建成功')
          close()
        }
      })
    }
  })
}
//点击关闭
const close = () => {
  submitLoading.value = false
  isShowDialog.value = false
  formData.value = { ...formInitData }
  formRef.value.resetFields()
}
defineExpose({
  initData
})
</script>

<style lang="scss" scoped>
.rot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #00a854;
}
</style>
