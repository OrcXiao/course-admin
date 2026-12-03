<template>
  <el-dialog v-model="isShowDialog" :title="dialogTitle" width="500">
    <el-form v-if="isShowDialog" :model="form" label-width="100">
      <el-form-item label="昵称 :">
        <el-input placeholder="请输入昵称" v-model="form.name" autocomplete="off"/>
      </el-form-item>

      <el-form-item>
        <div class="cle8380d">
          <div>头像、二维码只能上传一张图片 !</div>
          <div>图片格式 : jpg、jpeg、png</div>
          <div>图片大小不超过10M</div>
        </div>
      </el-form-item>


      <el-form-item label="头像 :">
        <el-upload
            :on-change="handleAvatarFileUpload"
            v-model:file-list="avatarFileList"
            :auto-upload="false"
            action="#"
            :limit="1"
            list-type="picture-card"
        >
          <el-icon>
            <Plus/>
          </el-icon>
        </el-upload>
      </el-form-item>

      <el-form-item label="二维码 :">
        <el-upload
            :on-change="handleQrCodeFileUpload"
            v-model:file-list="qrcodeFileList"
            action="#"
            :auto-upload="false"
            :limit="1"
            list-type="picture-card">
          <el-icon>
            <Plus/>
          </el-icon>
        </el-upload>
      </el-form-item>

    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="isShowDialog = false">取消</el-button>
        <el-button type="primary" @click="submitHandle">
          确认
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import {ref, defineExpose, defineEmits} from 'vue'
import {Plus} from '@element-plus/icons-vue'
import {fileUpload, assistantCreate, assistantUpdate} from '@/api/Welcome.js'
import {ElMessageBox, ElMessage} from 'element-plus'

const isShowDialog = ref(false)
const dialogTitle = ref('')
const form = ref({
  assistantId: '',
  name: '',
  avatarObj: {},
  qrcodeObj: {},
})
//头像文件列表
const avatarFileList = ref([])
//二维码文件列表
const qrcodeFileList = ref([])
//呼叫父组件方法
const emit = defineEmits(['getTableData'])
//头像上传
const handleAvatarFileUpload = (file) => {
  if (!fileVerify(file)) return
  let formData = new FormData()
  formData.append('file', file.raw)
  fileUpload(formData, 'USER_AVATAR').then(res => {
    if (res.code === 200) {
      form.value.avatarObj = res.data
      avatarFileList.value = [{
        name: res.data.fileId,
        url: res.data.url
      }]
    }
  })
}

//二维码上传
const handleQrCodeFileUpload = (file) => {
  if (!fileVerify(file)) return
  let formData = new FormData()
  formData.append('file', file.raw)
  fileUpload(formData, 'TMS_ASSISTANT_QRCODE').then(res => {
    if (res.code === 200) {
      form.value.qrcodeObj = res.data
      qrcodeFileList.value = [{
        name: res.data.fileId,
        url: res.data.url
      }]
    }
  })
}
//文件格式/大小校验
const fileVerify = (file) => {
  let index = file.name.lastIndexOf('.')
  let fileType = file.name.substring(index + 1)
  if (!['jpg', 'jpeg', 'png'].includes(fileType)) {
    ElMessageBox.alert('文件格式不正确, 请上传jpg, jpeg, png格式的图片 !', '提示', {
      confirmButtonText: '确定',
      type: 'warning'
    })
    return false
  }
  if (file.size > 1024 * 1024 * 10) {
    ElMessageBox.alert('文件大小超过10M', '提示', {
      confirmButtonText: '确定',
      type: 'warning'
    })
    return false
  }
  return true
}

//点击提交
const submitHandle = () => {
  if (!form.value.name) {
    ElMessage.warning('请输入昵称')
    return
  }
  if (!form.value.avatarObj.fileId) {
    ElMessage.warning('请上传头像')
    return
  }
  if (!form.value.qrcodeObj.fileId) {
    ElMessage.warning('请上传二维码')
    return
  }
  let params = {
    "nickname": form.value.name,
    "avatarFileId": form.value.avatarObj.fileId,
    "qrcodeFileId": form.value.qrcodeObj.fileId,
  }
  if (form.value.assistantId) {
    params.assistantId = form.value.assistantId
    assistantUpdate(params).then(res => {
      console.log(res)
      if (res.code === 200) {
        ElMessage.success('小助手编辑成功')
        isShowDialog.value = false
        emit('getTableData')
      }
    })

  } else {
    assistantCreate(params).then(res => {
      console.log(res)
      if (res.code === 200) {
        ElMessage.success('小助手创建成功')
        isShowDialog.value = false
        emit('getTableData')
      }
    })
  }
}

//对外暴露方法
defineExpose({
  initDialog(data) {
    isShowDialog.value = true

    if (data.handleType === 'edit') {
      dialogTitle.value = '编辑小助手'
      let obj = data.itemData
      form.value.assistantId = obj.assistantId
      form.value.name = obj.name
      form.value.avatarObj = {
        fileId: obj.avatarFileId,
        assistantQrcode: obj.avatar
      }
      avatarFileList.value = [{
        name: obj.avatarFileId,
        url: obj.avatar
      }]
      form.value.qrcodeObj = {
        fileId: obj.assistantQrcodeFileId,
        assistantQrcode: obj.assistantQrcode
      }
      qrcodeFileList.value = [{
        name: obj.assistantQrcodeFileId,
        url: obj.assistantQrcode
      }]

    } else {
      dialogTitle.value = '新建小助手'
      delete form.value.assistantId
      form.value.name = ''
      form.value.avatarObj = {}
      form.value.qrcodeObj = {}
      avatarFileList.value = []
      qrcodeFileList.value = []
    }
  }
})
</script>

<style lang="scss">
.el-upload-list__item-preview {
  display: none !important;
}
</style>