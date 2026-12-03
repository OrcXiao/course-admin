<template>
  <el-dialog v-model="isShowDialog" title="导入数据" width="500">
    <el-form>
      <el-form-item label="附件上传 :">
        <el-upload
          v-model:file-list="fileList"
          :auto-upload="false"
          :limit="1"
          :on-change="changeFileUpload"
          :on-remove="changeFileUpload"
          action="#"
        >
          <el-button :disabled="fileList.length > 0" type="primary">
            <el-icon><Upload /></el-icon>上传文件
          </el-button>
          <template #tip>
            <div class="fs14 pd-t10">仅支持相同格式、模版的文件 <span class="cl409eff cu-pt" @click="templateDownload">模板下载</span></div>
          </template>
        </el-upload>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emptyData">取消</el-button>
        <el-button type="primary" @click="submit"> 确定 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref, defineExpose } from 'vue'
import { ElMessage } from 'element-plus'
import { Upload } from '@element-plus/icons-vue'
import { StudentImport } from '@/api/Educational.js'
// 弹窗是否显示
const isShowDialog = ref(false)
// 文件列表
let fileList = ref([])
// 初始化
const initData = () => {
  fileList.value = []
  isShowDialog.value = true
}
// 上传文件/删除文件
const changeFileUpload = (file, files) => {
  fileList.value = files
}
// 提交
const submit = () => {
  if (fileList.value.length === 0) {
    ElMessage.warning('请上传文件')
    return
  }
  let formData = new FormData()
  formData.append('file', fileList.value[0].raw)
  StudentImport(formData).then(res => {
    if (res.code === 200) {
      ElMessage.success('导入成功')
      fileList.value = []
      isShowDialog.value = false
    }
  })
}
const emptyData = () => {
  fileList.value = []
  isShowDialog.value = false
}
//点击模板下载
const templateDownload = () => {
  ElMessage.success('模板下载中.....')
  window.open('https://bluetower-tms.oss-cn-chengdu.aliyuncs.com/prod/excels/%E5%AD%A6%E7%94%9F%E5%AF%BC%E5%85%A5%E6%A8%A1%E7%89%88.xlsx')
}
defineExpose({ initData })
</script>
<style lang="scss" scoped></style>
