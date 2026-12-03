import http from './index.js'
/*
 * 待入营用户
 * */
//待入营用户查询
export const candidateUserSearchList = data => {
  return http({
    method: 'get',
    url: '/class/candidate_user/search',
    params: data
  })
}
//根据订单号发送激活课程短信
export const sendSMS = data => {
  return http({
    method: 'post',
    url: '/third_party_order/send-sms',
    data: data
  })
}
//下载用户数据
export const download = data => {
  return http({
    method: 'get',
    url: '/class/candidate_user/download',
    params: data,
    responseType: 'blob'
  })
}
//电话外呼
export const callVoice = data => {
  return http({
    method: 'post',
    url: '/class/call_voice',
    data: data
  })
}
//查询外呼结果
export const queryCallResult = data => {
  return http({
    method: 'get',
    url: '/class/query_call_result',
    params: data
  })
}
//批量电话外呼/催加短信
export const batchJobPOST = data => {
  return http({
    method: 'post',
    url: '/class/batch_job',
    data: data
  })
}
//查询批量电话外呼/催加短信状态
export const queryBatchJobPOST = data => {
  return http({
    method: 'get',
    url: '/class/query_batch_job',
    params: data
  })
}
/*
 * 小助手管理
 * */
//列出所有小助手
export const assistantList = data => {
  return http({
    method: 'get',
    url: '/assistant/list',
    params: data
  })
}
// 创建小助手
export const assistantCreate = data => {
  return http({
    method: 'post',
    url: '/assistant/create',
    data: data
  })
}
// 编辑小助手
export const assistantUpdate = data => {
  return http({
    method: 'post',
    url: '/assistant/update',
    data: data
  })
}
// 启用/删除小助手
export const assistantUpdateStatus = data => {
  return http({
    method: 'post',
    url: '/assistant/update_status',
    data: data
  })
}
//文件上传
export const fileUpload = (data, query) => {
  return http({
    method: 'post',
    url: '/file/upload?scene=' + query,
    data: data,
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}
