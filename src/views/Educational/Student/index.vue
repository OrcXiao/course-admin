<template>
  <cm-table ref="tableRef" :api="StudentList" :columns="columns" :form-config="formConfig" :form-model="formModel">
    <!--    按钮-->
    <template #renderHandleButtons>
      <el-button :icon="Plus" type="primary" @click="clickHandle('add', null)"> 添加学生 </el-button>
      <el-button @click="clickExport"> 导出数据 </el-button>
      <el-button @click="clickImport"> 导入数据 </el-button>
    </template>

    <!--    渲染状态-->
    <template #rendersStatus="{ row }">
      <span v-if="row.status === 'NORMAL'" class="incumbency-status">在学</span>
      <span v-if="row.status === 'STOP_LEARNING'" class="dimension-status">停学</span>
      <span v-if="row.status === 'QUIT'" class="dimension-status">退学</span>
    </template>

    <!--    渲染用户来源-->
    <template #renderRegistryChannel="{ row }">
      <span>{{ renderRegistryChannelComputed(row) }}</span>
    </template>

    <!--    渲染操作列-->
    <template #renderOperation="{ row }">
      <el-link class="cu-pt mg-r20" type="primary" @click="clickHandle('QUIT', row)">退费</el-link>
      <el-link v-if="row.status === 'NORMAL'" class="cu-pt mg-r20" type="primary" @click="clickHandle('STOP_LEARNING', row)">延期</el-link>
      <el-link v-if="row.status === 'STOP_LEARNING'" class="cu-pt mg-r20" type="primary" @click="clickHandle('NORMAL', row)">恢复</el-link>
      <el-link class="cu-pt mg-r20" type="primary" @click="clickHandle('Renewal', row)">续费</el-link>
      <el-link class="cu-pt mg-r20" type="primary" @click="clickHandle('LevelUp', row)">升阶</el-link>
      <el-link class="cu-pt mg-r20" type="primary" @click="clickHandle('edit', row)">编辑</el-link>
      <el-link class="cu-pt mg-r20" type="primary" @click="clickHandle('DELETED', row)">删除</el-link>
    </template>
  </cm-table>
  <!--  新增/编辑弹框-->
  <StudentHandleDialog ref="StudentHandleDialogRef" @refresh="getTableData"></StudentHandleDialog>
  <!-- 升阶弹框 -->
  <LevelUpDialog ref="LevelUpDialogRef"></LevelUpDialog>
  <!--导入数据弹框 -->
  <ImportDataDialog ref="ImportDataDialogRef"></ImportDataDialog>
</template>
<script setup>
import { ref, computed } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { StudentList, StudentUpdateStatus, StudentUpdate, StudentDownload } from '@/api/Educational.js'
import { formConfig, columns, UserSourceOptions } from './const.js'
import StudentHandleDialog from './StudentHandleDialog.vue'
import LevelUpDialog from './LevelUpDialog.vue'
import ImportDataDialog from './ImportDataDialog.vue'
//弹框实例
const StudentHandleDialogRef = ref(null)
const LevelUpDialogRef = ref(null)
const ImportDataDialogRef = ref(null)
//表格实例
const tableRef = ref(null)
//查询表单对象
const formModel = ref({
  name: '',
  status: ''
})
let renderRegistryChannelComputed = computed(() => {
  return row => {
    return UserSourceOptions.find(item => item.value === row.registryChannel)?.label || '--'
  }
})
//点击添加/编辑
const clickHandle = (type, data) => {
  if (['add', 'edit'].includes(type)) {
    //新增or编辑
    StudentHandleDialogRef.value.initData(type, data)
  } else if (['QUIT', 'STOP_LEARNING', 'NORMAL', 'DELETED'].includes(type)) {
    //退费/延期/恢复
    //提示标题
    let confirmTitle = ''
    //提示文本
    let confirmHintText = ''
    switch (type) {
      case 'QUIT':
        confirmTitle = '退费'
        confirmHintText = `确定要给该学生退费吗？（正课天数${data.balanceDays}天）`
        break
      case 'STOP_LEARNING':
        confirmTitle = '延期'
        confirmHintText = `确定要将该学生状态置为延期吗？`
        break
      case 'NORMAL':
        confirmTitle = '恢复'
        confirmHintText = `确定要将该学生状态恢复为在学吗？`
        break
      case 'DELETED':
        confirmTitle = '删除'
        confirmHintText = `确定要删除该学生吗？`
        break
    }
    ElMessageBox.confirm(confirmHintText, confirmTitle, {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
      .then(() => {
        StudentUpdateStatus({ studentUid: data.studentUid, status: type }).then(res => {
          if (res.code === 200) {
            getTableData()
            ElMessage.success(confirmTitle + '成功')
          }
        })
      })
      .catch(() => {})
  } else if (type === 'Renewal') {
    //续费
    ElMessageBox.prompt('确定该学生续费吗？', '续费', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      autofocus: false,
      type: 'warning',
      inputPlaceholder: '请输入续费课时 (天)'
    })
      .then(({ value }) => {
        let reg = /^[0-9]*[1-9][0-9]*$/
        if (!reg.test(value)) {
          ElMessage.error('请输入正整数')
          return
        }
        StudentUpdate({ studentUid: data.studentUid, addBenefitDays: value }).then(res => {
          if (res.code === 200) {
            getTableData()
            ElMessage.success('续费成功')
          }
        })
      })
      .catch(() => {})
  } else if (type === 'LevelUp') {
    //升阶
    LevelUpDialogRef.value.initData(data)
  }
}
//点击导出数据
const clickExport = () => {
  if (tableRef.value.returnTableData().total.value === 0) {
    ElMessage.warning('当前数据为空, 无法导出')
    return
  }
  StudentDownload().then(res => {
    const link = document.createElement('a')
    const blob = new Blob([res.data], { type: 'application/vnd.ms-excel' })
    const reader = new FileReader()
    reader.readAsText(blob)
    reader.onload = e => {
      const name = '学生数据.xls'
      const url = window.URL.createObjectURL(blob)
      link.href = url
      link.download = name
      link.click()
      window.URL.revokeObjectURL(url)
    }
  })
}
//点击导入数据
const clickImport = () => {
  ImportDataDialogRef.value.initData()
}
//获取表格数据
const getTableData = (type = 'init') => {
  tableRef.value.refresh(type)
}
</script>
<style>
.incumbency-status:before {
  content: '';
  display: inline-block;
  width: 10px;
  height: 10px;
  background-color: #00a854;
  border-radius: 50%;
  margin-right: 5px;
}

.dimension-status:before {
  content: '';
  display: inline-block;
  width: 10px;
  height: 10px;
  background-color: red;
  border-radius: 50%;
  margin-right: 5px;
}
</style>
