<template>
  <cm-table ref="tableRef" :api="ClassroomList" :columns="columns" :form-config="formConfig" :form-model="formModel">
    <!--    按钮-->
    <template #renderHandleButtons>
      <el-button :icon="Plus" type="primary" @click="clickHandle('add', null)"> 添加班级 </el-button>
    </template>

    <!--    渲染操作列-->
    <template #renderOperation="{ row }">
      <el-link class="cu-pt mg-r20" type="primary" @click="clickHandle('edit', row)">编辑</el-link>
      <el-link class="cu-pt mg-r20" type="primary" @click="clickRemove(row)">删除</el-link>
    </template>
  </cm-table>
  <ClassHandleDialog ref="ClassHandleDialogRef" @refresh="getTableData"></ClassHandleDialog>
</template>
<script setup>
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ClassroomList, ClassroomDelete } from '@/api/Educational.js'
import { formConfig, columns } from './const.js'
import ClassHandleDialog from './ClassHandleDialog.vue'
//表格实例
const tableRef = ref(null)
//弹框实例
const ClassHandleDialogRef = ref(null)
//查询表单对象
const formModel = ref({
  teacherName: '',
  classroomName: ''
})
//点击添加/编辑
const clickHandle = (type, data) => {
  ClassHandleDialogRef.value.initData(type, data)
}
//点击删除
const clickRemove = row => {
  if (row.studentNum > 0) {
    ElMessage.warning('该班级还存在在班学生，请将学生移入其他班级后再试')
    return
  }
  ElMessageBox.confirm('确定要删除该班级吗？（信息不可恢复）', '删除班级', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'error'
  }).then(() => {
    ClassroomDelete({ classroomId: row.id })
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
