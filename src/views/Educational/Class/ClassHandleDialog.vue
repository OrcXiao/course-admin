<template>
  <el-dialog v-model="isShowDialog" title="班级信息" width="500" @close="close">
    <el-form ref="formRef" :model="formData" :rules="rules" class="pd-t10" label-width="100px">
      <el-form-item label="班级名称 :" prop="classroomName">
        <el-input v-model="formData.classroomName" placeholder="请输入" />
      </el-form-item>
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
      <el-form-item label="带班老师 :" prop="teacherUid">
        <el-select filterable v-model="formData.teacherUid" placeholder="请选择">
          <el-option v-for="item in teacherNameOptions" :key="item.uid" :label="`${item.name}---${item.enName}---${item.phone}`" :value="item.uid">
            <div class="dis-fl ju-sb">
              <div>{{ item.name }}</div>
              <div>{{ item.enName }}</div>
              <div>{{ item.phone }}</div>
            </div>
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="开课日期 :" prop="startDate">
        <el-date-picker v-model="formData.startDate" class="wd100" format="YYYY-MM-DD" placeholder="请选择" type="date" value-format="YYYY-MM-DD" />
      </el-form-item>
      <el-form-item label="在班学生 :">
        {{ currentHandleType === 'add' ? '--' : formData.studentNum }}
      </el-form-item>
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
import { ref, defineExpose, defineEmits } from 'vue'
import { ElMessage } from 'element-plus'
import { CourseCatalog, TeacherList, ClassroomCreate, ClassroomUpdate } from '@/api/Educational.js'
// 弹窗是否显示
const isShowDialog = ref(false)
// 表单对象
const formRef = ref(null)
//当前操作类型
const currentHandleType = ref('')
//所属学阶候选项
const courseTypeOptions = ref([])
//所属阶段候选项
const courseStageOptions = ref([])
//带班老师候选项
const teacherNameOptions = ref([])
//定义emit
const emit = defineEmits(['refresh'])
// 教师表单
const formInitData = {
  classroomName: '',
  courseType: '',
  courseStage: '',
  studentNum: '',
  teacherUid: '',
  startDate: ''
}
// 教师表单初始化
const formData = ref({ ...formInitData })
// 教师表单验证规则
const rules = {
  classroomName: [{ required: true, message: '班级名称不能为空', trigger: 'blur' }],
  courseType: [{ required: true, message: '所属学阶不能为空', trigger: 'change' }],
  courseStage: [{ required: true, message: '所属阶段不能为空', trigger: 'change' }],
  teacherUid: [{ required: true, message: '带班老师不能为空', trigger: 'change' }],
  startDate: [{ required: true, message: '开课日期不能为空', trigger: 'change' }]
}
// 初始化数据
const initData = async (type, data) => {
  await getTeacherList()
  await getSelectData()
  if (type === 'add') {
    emptyData()
  } else if (type === 'edit') {
    formData.value = { ...data }
    formData.value.classroomName = data.name
  }
  currentHandleType.value = type
  isShowDialog.value = true
  formRef.value?.resetFields()
}
// 获取下拉数据
const getSelectData = async () => {
  await CourseCatalog().then(res => {
    if (res.code === 200) {
      courseTypeOptions.value = res.data?.catalogs || []
    }
  })
}
//获取老师列表
const getTeacherList = async () => {
  await TeacherList({ page: 1, size: 10000, status: 'NORMAL' }).then(res => {
    if (res.code === 200) {
      teacherNameOptions.value = res.data?.items || []
    }
  })
}
// 学阶改变
const changeCourse = () => {
  courseStageOptions.value = []
  formData.value.courseStage = ''
  courseTypeOptions.value.find(item => {
    if (item.courseType === formData.value.courseType) {
      courseStageOptions.value = item?.stages || []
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
// 提交表单
const submitForm = async formEl => {
  if (!formEl) return
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      let params = { ...formData.value }
      if (currentHandleType.value === 'add') {
        // 添加
        ClassroomCreate(params).then(res => {
          if (res.code === 200) {
            ElMessage.success('添加成功')
            close()
            emit('refresh', currentHandleType.value === 'add' ? 'init' : 'current')
          }
        })
      } else {
        // 编辑
        params.classroomId = formData.value.id
        ClassroomUpdate(params).then(res => {
          if (res.code === 200) {
            ElMessage.success('编辑成功')
            close()
            emit('refresh', currentHandleType.value === 'add' ? 'init' : 'current')
          }
        })
      }
    }
  })
}
defineExpose({
  initData
})
</script>

<style lang="scss" scoped></style>
