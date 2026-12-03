// 查询表单配置
export const formConfig = {
  forms: [
    {
      type: 'input',
      label: '教师姓名',
      prop: 'name'
    },
    {
      type: 'select',
      label: '状态',
      prop: 'status',
      options: [
        {
          label: '在职',
          value: 'NORMAL'
        },
        {
          label: '离职',
          value: 'RESIGN'
        }
      ]
    }
  ]
}
export const columns = [
  {
    label: '教师姓名',
    prop: 'name'
  },
  {
    label: '英文名',
    prop: 'enName'
  },
  {
    label: '手机号',
    prop: 'phone',
    width: '150px'
  },
  {
    label: '所属学阶',
    prop: 'courseTypeName'
  },
  {
    label: '所属阶段',
    prop: 'courseStage'
  },
  {
    label: '带班数量',
    prop: 'classroomNum'
  },
  {
    label: '学生数量',
    prop: 'studentNum'
  },
  {
    label: '在职状态',
    slotName: 'renderStatus'
  },
  {
    label: '操作',
    width: '170px',
    slotName: 'renderOperation'
  }
]

export const tableData = [
  {
    name: '111',
    status: true
  },
  {
    name: '222',
    status: false
  }
]
