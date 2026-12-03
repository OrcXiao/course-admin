// 查询表单配置
export const formConfig = {
  forms: [
    {
      type: 'input',
      label: '手机号码',
      prop: 'phone'
    },
    {
      type: 'input',
      label: '订单号',
      prop: 'orderId'
    },
    {
      type: 'select',
      label: '激活状态',
      prop: 'status',
      options: [
        {
          label: '未使用',
          value: 'ACTIVE'
        },
        {
          label: '已使用',
          value: 'USED'
        },
        {
          label: '已过期',
          value: 'EXPIRED'
        },
        {
          label: '已失效',
          value: 'INVALID'
        }
      ]
    }
  ]
}
//表格表头配置
export const columns = [
  {
    label: '用户ID',
    minWidth: 180,
    prop: 'uid'
  },
  {
    label: '平台订单号',
    minWidth: 200,
    prop: 'orderId'
  },
  {
    label: '激活码',
    minWidth: 80,
    prop: 'code'
  },
  {
    label: '来源渠道',
    minWidth: 80,
    prop: 'channel'
  },
  {
    label: '手机号码',
    prop: 'phone',
    minWidth: 150
  },
  {
    label: '创建时间',
    minWidth: 170,
    prop: 'enterTime'
  },
  {
    label: '激活状态',
    prop: 'status',
    minWidth: 80,
    slotName: 'renderStatus'
  },
  {
    label: '短信催加次数',
    prop: 'smsCount',
    minWidth: 120
  },
  {
    label: '短信催加',
    slotName: 'renderSMSExpanding'
  },
  {
    label: '电话外呼',
    minWidth: 100,
    slotName: 'renderOutboundCalls'
  }
]
//节点状态
export const statusObj = {
  ACTIVE: {
    label: '未使用'
  },
  USED: {
    label: '已使用'
  },
  EXPIRED: {
    label: '已过期'
  },
  INVALID: {
    label: '已失效'
  }
}
//呼叫类型
export const callTypeOptions = [
  {
    label: '领取课程',
    value: 'ACTIVE_CLASS'
  },
  {
    label: '添加好友',
    value: 'ADD_FRIEND'
  },
  {
    label: '催资料',
    value: 'HAND_IN_INFO'
  }
]
