<template>
  <div class="login-wrap">
    <div class="login-box pd20">
      <!--      <div class="te-ct">-->
      <!--        <img class="bo-r10" src="../../assets/image/logo.png" alt="" />-->
      <!--      </div>-->
      <div class="te-ct pd-b20 cl999999 fs16">阅读世界, 表达自己</div>
      <el-form ref="ruleFormRef" :model="ruleForm" :rules="rules">
        <el-form-item prop="name">
          <el-input v-model="ruleForm.name" :prefix-icon="User" clearable placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="ruleForm.password"
            :prefix-icon="Tools"
            clearable
            placeholder="请输入密码"
            type="password"
            @keyup.enter="clickLoginBtn"
            show-password
          />
        </el-form-item>
        <el-button class="wd100 login-btn" type="primary" @click="clickLoginBtn">登录</el-button>
      </el-form>
    </div>
    <div class="bottom-info">copyright© 2024 蓝色巨塔</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { User, Tools } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { login } from '@/api/Login.js'

const router = useRouter()
const ruleFormRef = ref(null)
const ruleForm = ref({
  name: '',
  password: '',
  isAuto: false
})
const rules = {
  name: [{ required: true, message: '用户名不能为空', trigger: 'blur' }],
  password: [{ required: true, message: '密码不能为空', trigger: 'blur' }]
}
onMounted(() => {
  localStorage.clear()
})
//点击登录
const clickLoginBtn = () => {
  ruleFormRef.value.validate(valid => {
    if (valid) {
      login(ruleForm.value).then(res => {
        if (res.code === 200) {
          console.log('登录成功')
          window.localStorage.setItem('CourseAccessToken', res.data.accessToken)
          window.localStorage.setItem('CourseRefreshToken', res.data.refreshToken)
          router.push('/Welcome/WaitingUser')
        } else {
        }
      })
    } else {
      return false
    }
  })
}
</script>

<style lang="scss" scoped>
.login-wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  width: 100%;
  height: 100%;
  background: url('../../assets/image/loginBg.png') no-repeat;
  background-size: 100% 100%;

  .login-box {
    width: 400px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
  }

  .bottom-info {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    text-align: center;
    padding: 10px;
    color: #999999;
  }
  .login-btn {
    background: #022b51;
    border: 1px solid #494646;
    letter-spacing: 5px;
  }
}
</style>
