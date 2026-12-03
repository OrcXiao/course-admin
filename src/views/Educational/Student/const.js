// 查询表单配置
export const formConfig = {
  forms: [
    {
      type: 'input',
      label: '学生姓名',
      prop: 'studentName'
    },
    {
      type: 'select',
      label: '状态',
      prop: 'status',
      options: [
        {
          label: '在学',
          value: 'NORMAL'
        },
        {
          label: '停学',
          value: 'STOP_LEARNING'
        }
      ]
    }
  ]
}
export const columns = [
  {
    label: '学生姓名',
    prop: 'name'
  },
  {
    label: '英文名',
    prop: 'enName'
  },
  {
    label: '出生年月',
    prop: 'birthday',
    width: 120
  },
  {
    label: '正课天数',
    prop: 'balanceDays'
  },
  {
    label: '定阶水平',
    prop: 'initLevelScore'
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
    label: '所属班级',
    prop: 'classroomName'
  },
  {
    label: '所属老师',
    prop: 'teacherName'
  },
  {
    label: '家长微信',
    prop: 'parentWechat',
    width: 180
  },
  {
    label: '联系电话',
    prop: 'contactPhone',
    width: 150
  },
  {
    label: '激活手机号',
    prop: 'registryPhone',
    width: 150
  },
  {
    label: '用户来源',
    slotName: 'renderRegistryChannel'
  },
  {
    label: '学生状态',
    prop: 'status',
    slotName: 'rendersStatus'
  },
  {
    label: '操作',
    slotName: 'renderOperation',
    fixed: 'right',
    width: 330
  }
]

export const UserSourceOptions = [
  {
    label: '抖音',
    value: 'DOUYIN'
  },
  {
    label: '微信视频号',
    value: 'WECHAT_VIDEO'
  },
  {
    label: '转介绍',
    value: 'INTRODUCING'
  },
  {
    label: '其他',
    value: 'OTHER'
  }
]
