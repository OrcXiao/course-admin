<template>
  <cm-table ref="tableRef" :api="TeacherList" :columns="columns" :form-config="formConfig" :form-model="formModel">
    <!--    按钮-->
    <template #renderHandleButtons>
      <el-button :icon="Plus" type="primary" @click="clickHandle('add', null)"> 添加教师 </el-button>
    </template>
    <!--    渲染状态-->
    <template #renderStatus="{ row }">
      <span v-if="row.status === 'NORMAL'" class="incumbency-status">在职</span>
      <span v-else-if="row.status === 'RESIGN'" class="dimension-status">离职</span>
      <span v-else>--</span>
    </template>
    <!--    渲染操作列-->
    <template #renderOperation="{ row }">
      <el-link v-if="row.status === 'NORMAL'" class="cu-pt mg-r20" type="primary" @click="changeStatus(row)">离职</el-link>
      <el-link v-else-if="row.status === 'RESIGN'" class="cu-pt mg-r20" type="primary" @click="changeStatus(row)">在职</el-link>
      <el-link class="cu-pt mg-r20" type="primary" @click="clickHandle('edit', row)">编辑</el-link>
      <el-link class="cu-pt mg-r20" type="primary" @click="clickRemove(row)">删除</el-link>
    </template>
  </cm-table>

  <TeacherHandleDialog ref="TeacherHandleDialogRef" @refresh="getTableData"></TeacherHandleDialog>
</template>
<script setup>
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { TeacherList, TeacherUpdateStatus, TeacherDelete } from '@/api/Educational.js'
import { formConfig, columns } from './const.js'
import TeacherHandleDialog from './TeacherHandleDialog.vue'
//表格实例
const tableRef = ref(null)
//弹框实例
const TeacherHandleDialogRef = ref(null)
//查询表单对象
const formModel = ref({
  name: '',
  status: ''
})
//点击添加/编辑
const clickHandle = (type, data) => {
  TeacherHandleDialogRef.value.initData(type, data)
}
//点击在职/离职
const changeStatus = row => {
  ElMessageBox.confirm(`确定要将${row.name}设为${row.status === 'NORMAL' ? '离职' : '在职'}状态 ?`, '变更状态', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      TeacherUpdateStatus({ teacherUid: row.uid, status: row.status === 'NORMAL' ? 'RESIGN' : 'NORMAL' }).then(res => {
        if (res.code === 200) {
          ElMessage.success('操作成功')
          getTableData()
        }
      })
    })
    .catch(() => {})
}
//点击删除
const clickRemove = row => {
  ElMessageBox.confirm(`确定要删除${row.name}吗 ?（信息不可恢复）`, '删除教师', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'error'
  }).then(() => {
    TeacherDelete({ uid: row.uid })
      .then(res => {
        if (res.code === 200) {
          ElMessage.success('删除成功')
          getTableData()
        }
      })
      .catch(() => {})
  })
}
//获取表格数据
const getTableData = (type = 'init') => {
  tableRef.value.refresh(type)
}
</script>

<style lang="scss" scoped>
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
