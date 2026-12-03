<template>
  <el-dialog v-model="isShowDialog" title="学生信息" width="500" @close="close">
    <el-form ref="formRef" :model="formData" :rules="rules" class="pd-t10" label-width="120px">
      <el-form-item label="学生姓名 :" prop="name">
        <el-input v-model="formData.name" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="英文名 :" prop="enName">
        <el-input v-model="formData.enName" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="出生年月日 :" prop="birthday">
        <el-date-picker v-model="formData.birthday" class="wd100" format="YYYY-MM-DD" placeholder="请选择" type="date" value-format="YYYY-MM-DD" />
      </el-form-item>
      <el-form-item label="正课天数 :" prop="balanceDays">
        <el-input v-model="formData.balanceDays" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="定阶水平 :" prop="initLevelScore">
        <el-input v-model="formData.initLevelScore" placeholder="请输入" />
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
      <el-form-item label="所属班级 :" prop="classRoomId">
        <el-select filterable v-model="formData.classRoomId" placeholder="请选择">
          <el-option v-for="item in classroomOptions" :key="item.id" :label="item.name" :value="item.id"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="所属老师 :">
        {{ currentHandleType === 'add' ? '--' : formData.teacherName || '--' }}
      </el-form-item>
      <el-form-item label="家长微信 :" prop="parentWechat">
        <el-input v-model="formData.parentWechat" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="联系电话 :" prop="contactPhone">
        <el-input v-model="formData.contactPhone" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="激活手机号 :" prop="registryPhone">
        <el-input v-model="formData.registryPhone" placeholder="请输入" />
      </el-form-item>
      <el-form-item label="用户来源 :" prop="registryChannel">
        <el-select v-model="formData.registryChannel" placeholder="请选择">
          <el-option v-for="item in UserSourceOptions" :key="item.value" :label="item.label" :value="item.value"></el-option>
        </el-select>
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
import { CourseCatalog, ClassroomList, StudentAdd, StudentUpdate } from '@/api/Educational.js'
import { UserSourceOptions } from './const.js'
import { isPhone, isPositiveInteger } from '@/units/index.js'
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
//所属阶段候选项
const classroomOptions = ref([])
//定义emit
const emit = defineEmits(['refresh'])
const validateContactPhone = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('联系电话不能为空'))
  } else if (!isPhone(value)) {
    callback(new Error('手机号码格式错误'))
  } else {
    callback()
  }
}
const validateRegistryPhone = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('激活手机手机号不能为空'))
  } else if (!isPhone(value)) {
    callback(new Error('手机号码格式错误'))
  } else {
    callback()
  }
}
const validateBalanceDays = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('正课天数不能为空'))
  } else if (!isPositiveInteger(value)) {
    callback(new Error('请输入正整数'))
  } else {
    callback()
  }
}
const validateInitLevelScore = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('定阶水平不能为空'))
  } else if (!isPositiveInteger(value)) {
    callback(new Error('请输入正整数'))
  } else {
    callback()
  }
}
// 教师表单
const formInitData = {
  name: '',
  enName: '',
  birthday: '',
  balanceDays: '',
  initLevelScore: '',
  courseType: '',
  courseStage: '',
  classRoomId: '',
  parentWechat: '',
  contactPhone: '',
  registryPhone: '',
  registryChannel: ''
}
// 教师表单初始化
const formData = ref({ ...formInitData })
// 教师表单验证规则
const rules = {
  name: [{ required: true, message: '学生姓名不能为空', trigger: 'blur' }],
  enName: [{ required: true, message: '英文名不能为空', trigger: 'blur' }],
  birthday: [{ required: true, message: '出生年月不能为空', trigger: 'change' }],
  balanceDays: [{ required: true, validator: validateBalanceDays, trigger: 'blur' }],
  initLevelScore: [{ required: true, validator: validateInitLevelScore, trigger: 'blur' }],
  courseType: [{ required: true, message: '所属学阶不能为空', trigger: 'change' }],
  courseStage: [{ required: true, message: '所属阶段不能为空', trigger: 'change' }],
  classRoomId: [{ required: true, message: '所属班级不能为空', trigger: 'change' }],
  parentWechat: [{ required: true, message: '家长微信不能为空', trigger: 'blur' }],
  contactPhone: [{ required: true, validator: validateContactPhone, trigger: 'blur' }],
  registryPhone: [{ required: true, validator: validateRegistryPhone, trigger: 'blur' }],
  registryChannel: [{ required: true, message: '用户来源不能为空', trigger: 'change' }]
}
// 初始化数据
const initData = async (type, data) => {
  await getSelectData()
  await getClassroomList()
  currentHandleType.value = type
  if (type === 'add') {
    emptyData()
  } else if (type === 'edit') {
    formData.value = { ...data }
    formData.value.classRoomId = data.classroomId
    if (data.registryPhone.includes('-')) {
      formData.value.registryPhone = data.registryPhone.split('-')[1] || ''
    } else {
      formData.value.registryPhone = data.registryPhone
    }
    initCourseStageOptions()
  }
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
  initCourseStageOptions()
}
//编辑初始化数据
const initCourseStageOptions = () => {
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
        StudentAdd(params).then(res => {
          if (res.code === 200) {
            ElMessage.success('添加成功')
            emit('refresh', currentHandleType.value === 'add' ? 'init' : 'current')
            close()
          }
        })
      } else if (currentHandleType.value === 'edit') {
        // 编辑
        StudentUpdate(params).then(res => {
          if (res.code === 200) {
            ElMessage.success('编辑成功')
            emit('refresh', currentHandleType.value === 'add' ? 'init' : 'current')
            close()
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
