// 查询表单配置
export const formConfig = {
  forms: [
    {
      type: 'input',
      label: '带班教师',
      prop: 'teacherName'
    },
    {
      type: 'input',
      label: '班级名称',
      prop: 'classroomName'
    }
  ]
}
export const columns = [
  {
    label: '带班教师',
    prop: 'teacherName'
  },
  {
    label: '班级名称',
    prop: 'name'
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
    label: '开课日期',
    prop: 'startDate'
  },
  {
    label: '在班学生',
    prop: 'studentNum'
  },
  {
    label: '操作',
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
