<template>
  <div class="login-page">
    <div class="login-panel">
      <div class="login-form">
        <el-form :model="form" ref="form">
          <el-form-item>
            <el-input v-model="form.account" placeholder="请输入您的账号"></el-input>
          </el-form-item>
          <el-form-item>
            <el-input v-model="form.password" placeholder="请输入您的密码" show-password @keyup.enter.native="submit"></el-input>
          </el-form-item>
          <el-button type="primary" class="submit-btn" :loading="loading" @click="submit">登录</el-button>
        </el-form>
      </div>
      <div class="login-banner" aria-label="Johnsonville 尊乐香肠"></div>
    </div>
  </div>
</template>

<script>
import { login } from '../api/zunle'

export default {
  name: 'LoginPage',
  data() {
    return {
      loading: false,
      form: {
        account: '',
        password: ''
      }
    }
  },
  methods: {
    async submit() {
      if (!this.form.account || !this.form.password) {
        this.$message.error('请输入账号和密码')
        return
      }
      this.loading = true
      try {
        const res = await login(this.form)
        window.sessionStorage.setItem('zunle-user', JSON.stringify(res.data))
        if (res.data.roleCode === 'PROMOTER') {
          this.$router.replace('/fill')
        } else if (res.data.roleCode === 'MAIN_ADMIN') {
          this.$router.replace('/accounts')
        } else {
          this.$router.replace('/manage')
        }
      } catch (error) {
        if (!error.messageShown) {
          this.$message.error(error.message || '登录失败')
        }
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100%;
  background: #eef1f6;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-panel {
  width: 1180px;
  height: 560px;
  max-width: calc(100vw - 40px);
  display: grid;
  grid-template-columns: 0.84fr 1.16fr;
  background: #fff;
  overflow: hidden;
}

.login-form {
  padding: 136px 48px;
}

.login-form > .sub-title {
  display: none !important;
}

.submit-btn {
  width: 100%;
  height: 52px;
  font-size: 24px;
}

.login-banner {
  min-width: 0;
  background: #fff url('../static/logo.png') center/contain no-repeat;
}

@media (max-width: 768px) {
  .login-page {
    min-height: 100%;
    height: auto;
    padding: 16px;
    align-items: center;
  }

  .login-panel {
    width: 100%;
    min-height: 0;
    height: auto;
    max-width: 430px;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
  }

  .login-form {
    order: 2;
    width: 100%;
    padding: 24px 22px 30px;
  }

  .submit-btn {
    height: 46px;
    font-size: 18px;
  }

  .login-banner {
    order: 1;
    display: block;
    width: 100%;
    height: 210px;
    background-size: contain;
    background-position: center;
  }
}

@media (max-width: 480px) {
  .login-page {
    padding: 12px;
  }

  .login-banner {
    height: 180px;
  }

  .login-form {
    padding: 20px 18px 26px;
  }
}
</style>
