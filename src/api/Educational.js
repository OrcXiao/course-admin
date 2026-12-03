import http from './index.js'

//课程一级目录
export const CourseCatalog = data => {
  return http({
    method: 'get',
    url: '/course/catalog',
    params: data
  })
}
/*
 * 教师管理
 * */
//教师列表
export const TeacherList = data => {
  return http({
    method: 'get',
    url: '/admin/teacher/list',
    params: data
  })
}
//添加老师
export const TeacherAdd = data => {
  return http({
    method: 'post',
    url: '/admin/teacher/add',
    data: data
  })
}
//更新老师信息
export const TeacherUpdate = data => {
  return http({
    method: 'post',
    url: '/admin/teacher/update',
    data: data
  })
}
//更新老师状态
export const TeacherUpdateStatus = data => {
  return http({
    method: 'post',
    url: '/admin/teacher/update_status',
    data: data
  })
}
//删除老师
export const TeacherDelete = data => {
  return http({
    method: 'post',
    url: '/admin/teacher/delete?uid=' + data.uid,
    data: {}
  })
}
/*
 * 班级管理
 * */
//班级列表
export const ClassroomList = data => {
  return http({
    method: 'get',
    url: '/admin/classroom/list',
    params: data
  })
}
//添加班级
export const ClassroomCreate = data => {
  return http({
    method: 'post',
    url: '/admin/classroom/create',
    data: data
  })
}
//编辑班级
export const ClassroomUpdate = data => {
  return http({
    method: 'post',
    url: '/admin/classroom/update',
    data: data
  })
}
//删除班级
export const ClassroomDelete = data => {
  return http({
    method: 'post',
    url: '/admin/classroom/delete?classroomId=' + data.classroomId,
    data: {}
  })
}
/*
 * 学生管理
 * */
//学生列表
export const StudentList = data => {
  return http({
    method: 'get',
    url: '/admin/student/list',
    params: data
  })
}
//更新学生信息
export const StudentUpdate = data => {
  return http({
    method: 'post',
    url: '/admin/student/update',
    data: data
  })
}
//更新学生状态
export const StudentUpdateStatus = data => {
  return http({
    method: 'post',
    url: '/admin/student/update_status',
    data: data
  })
}
//添加学生信息
export const StudentAdd = data => {
  return http({
    method: 'post',
    url: '/admin/student/add',
    data: data
  })
}
//导出数据
export const StudentDownload = data => {
  return http({
    method: 'get',
    url: '/admin/student/download',
    params: data,
    responseType: 'blob'
  })
}
//导入数据
export const StudentImport = data => {
  return http({
    method: 'post',
    url: '/admin/student/import',
    data: data,
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}
