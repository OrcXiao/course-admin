<template>
  <el-dialog v-model="isShowDialog" title="升阶" width="400">
    <div class="cl999999 fs14 pd-b20">请为该学生选择升阶阶段及班级</div>
    <el-form ref="formRef" :model="formData" :rules="rules" label-width="100px">
      <el-form-item label="所属学阶 :" prop="courseType">
        <el-select v-model="formData.courseType" placeholder="请选择" @change="changeCourse">
          <el-option v-for="item in courseTypeOptions" :key="item.courseType" :label="item.courseTypeName" :value="item.courseType"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="所属阶段 :" prop="courseStage">
        <el-select v-model="formData.courseStage" placeholder="请选择">
          <el-option v-for="item in courseStageOptions" :key="item.courseStage" :label="item.courseStage" :value="item.courseStage"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="所属班级 :" prop="classroomName">
        <el-select v-model="formData.classroomName" placeholder="请选择">
          <el-option v-for="item in classroomOptions" :key="item.id" :label="item.name" :value="item.id"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="所属老师 :">--</el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取消</el-button>
        <el-button type="primary" @click="submitForm(formRef)">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref, defineExpose } from 'vue'
import { ElMessage } from 'element-plus'
import { CourseCatalog, ClassroomList, StudentUpdate } from '@/api/Educational.js'
//所属学阶候选项
const courseTypeOptions = ref([])
//所属阶段候选项
const courseStageOptions = ref([])
//所属阶段候选项
const classroomOptions = ref([])
// 表单对象
const formRef = ref(null)
// 弹窗是否显示
const isShowDialog = ref(false)
// 教师表单
const formInitData = {
  courseType: '',
  courseStage: '',
  classroomName: '',
  classRoomId: '',
  studentUid: ''
}
// 教师表单初始化
const formData = ref({ ...formInitData })
// 教师表单验证规则
const rules = {
  courseType: [{ required: true, message: '所属学阶不能为空', trigger: 'blur' }],
  courseStage: [{ required: true, message: '所属阶段不能为空', trigger: 'blur' }],
  classroomName: [{ required: true, message: '所属班级不能为空', trigger: 'blur' }]
}
const initData = async row => {
  console.log(row)
  let { courseType, courseStage, classroomName, classRoomId, studentUid } = row
  formData.value = { courseType, courseStage, classroomName, classRoomId, studentUid }
  await getSelectData()
  await changeCourse()
  await getClassroomList()
  isShowDialog.value = true
}
// 获取下拉数据
const getSelectData = async () => {
  await CourseCatalog().then(res => {
    if (res.code === 200) {
      courseTypeOptions.value = res.data?.catalogs || []
    }
  })
}
// 学阶改变
const changeCourse = async () => {
  courseStageOptions.value = []
  courseTypeOptions.value.find(item => {
    if (item.courseType === formData.value.courseType) {
      courseStageOptions.value = item?.stages || []
    }
  })
}
//获取班级列表
const getClassroomList = async () => {
  await ClassroomList({ page: 1, size: 10000 }).then(res => {
    if (res.code === 200) {
      classroomOptions.value = res.data.items || []
    }
  })
}
// 提交表单
const submitForm = async formEl => {
  if (!formEl) return
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      let params = { ...formData.value }
      StudentUpdate(params).then(res => {
        if (res.code === 200) {
          ElMessage.success('升阶成功')
          isShowDialog.value = false
        }
      })
    }
  })
}
// 关闭弹窗
const close = () => {
  isShowDialog.value = false
  emptyData()
}
// 数据清空
const emptyData = () => {
  formData.value = { ...formInitData }
  formRef.value?.resetFields()
  formRef.value?.clearValidate()
}
defineExpose({
  initData
})
</script>
<style lang="scss" scoped></style>
