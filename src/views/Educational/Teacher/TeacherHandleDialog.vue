<template>
  <el-dialog v-model="isShowDialog" title="教师信息" width="500" @close="close">
    <el-form ref="formRef" :model="formData" :rules="rules" class="pd-t10" label-width="100px">
      <el-form-item label="教师姓名 :" prop="name">
        <el-input v-model="formData.name" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="英文名 :" prop="enName">
        <el-input v-model="formData.enName" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="手机号 :" prop="phone">
        <el-input v-model="formData.phone" maxlength="11" placeholder="请输入" />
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
      <el-form-item label="带班数量 :">
        {{ currentHandleType === 'add' ? '--' : formData.classroomNum }}
      </el-form-item>
      <el-form-item label="学生数量 :">
        {{ currentHandleType === 'add' ? '--' : formData.studentNum }}
      </el-form-item>
      <el-form-item label="在职状态 :">{{ statusComputed(formData.status) }}</el-form-item>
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
import { ref, defineExpose, defineEmits, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { CourseCatalog, TeacherAdd, TeacherUpdate } from '@/api/Educational.js'
import { isPhone } from '@/units/index.js'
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
//定义emit
const emit = defineEmits(['refresh'])
const validatePhone = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('手机号码不能为空'))
  } else if (!isPhone(value)) {
    callback(new Error('手机号码格式错误'))
  } else {
    callback()
  }
}
const statusComputed = computed(status => {
  return status => {
    let statusObj = {
      NORMAL: '在职',
      RESIGN: '离职'
    }
    return statusObj[status] || '--'
  }
})

// 教师表单
const formInitData = {
  name: '',
  enName: '',
  phone: '',
  courseType: '',
  courseStage: '',
  classroomNum: '',
  studentNum: '',
  status: ''
}
// 教师表单初始化
const formData = ref({ ...formInitData })
// 教师表单验证规则
const rules = {
  name: [{ required: true, message: '教师姓名不能为空', trigger: 'blur' }],
  enName: [{ required: true, message: '英文名不能为空', trigger: 'blur' }],
  phone: [{ required: true, validator: validatePhone, trigger: 'blur' }],
  courseType: [{ required: true, message: '所属学阶不能为空', trigger: 'blur' }],
  courseStage: [{ required: true, message: '所属阶段不能为空', trigger: 'blur' }]
}
// 初始化数据
const initData = async (type, data) => {
  await getSelectData()
  if (type === 'add') {
    emptyData()
  } else if (type === 'edit') {
    let { name, enName, phone, courseStage, courseType, uid, classroomNum, studentNum, status } = data
    formData.value = { name, enName, phone, uid, courseType, classroomNum, studentNum, status }
    formData.value.courseStage = +courseStage
    initCourseTypeOptions()
  }
  currentHandleType.value = type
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
const changeCourse = () => {
  courseStageOptions.value = []
  formData.value.courseStage = ''
  initCourseTypeOptions()
}
// 初始化所属阶段
const initCourseTypeOptions = () => {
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
}
// 提交表单
const submitForm = async formEl => {
  if (!formEl) return
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      let params = { ...formData.value }
      if (currentHandleType.value === 'add') {
        // 添加
        TeacherAdd(params).then(res => {
          if (res.code === 200) {
            ElMessage.success('添加成功')
            close()
            emit('refresh', currentHandleType.value === 'add' ? 'init' : 'current')
          }
        })
      } else if (currentHandleType.value === 'edit') {
        //编辑
        params.teacherUid = params.uid
        TeacherUpdate(params).then(res => {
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
