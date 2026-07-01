<template>
  <div class="layout">
    <aside class="sidebar">
      <div class="brand">尊乐香肠</div>
      <el-menu
        :default-active="$route.path"
        background-color="#27303d"
        text-color="#c8d0db"
        active-text-color="#ffffff"
        router
      >
        <el-menu-item v-for="item in menus" :key="item.path" :index="item.path">
          <i :class="item.icon"></i>
          <span slot="title">{{ item.name }}</span>
        </el-menu-item>
      </el-menu>
    </aside>
    <section class="main">
      <header class="header">
        <div class="header-left">
          <span class="system-name">尊乐香肠</span>
          <i class="el-icon-back back-icon" @click="goBack"></i>
        </div>
        <el-dropdown>
          <span class="user-name">{{ user.userName }}<i class="el-icon-arrow-down el-icon--right"></i></span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item @click.native="doLogout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </header>
      <main class="content">
        <router-view />
      </main>
    </section>
  </div>
</template>

<script>
import { logout } from '../api/zunle'

export default {
  name: 'MainLayout',
  data() {
    return {
      user: JSON.parse(window.sessionStorage.getItem('zunle-user') || '{}')
    }
  },
  computed: {
    menus() {
      if (this.user.roleCode === 'PROMOTER') {
        return [
          { path: '/fill', name: '表单填写', icon: 'el-icon-edit-outline' },
          { path: '/my-report', name: '我的表单', icon: 'el-icon-user' }
        ]
      }
      if (this.user.roleCode === 'MAIN_ADMIN') {
        return [
          { path: '/accounts', name: '账号管理', icon: 'el-icon-user' },
          { path: '/products', name: '商品规格管理', icon: 'el-icon-goods' },
          { path: '/manage', name: '表单查看', icon: 'el-icon-document' }
        ]
      }
      return [{ path: '/manage', name: '表单查看', icon: 'el-icon-document' }]
    }
  },
  methods: {
    goBack() {
      this.$router.back()
    },
    async doLogout() {
      try {
        await logout()
      } catch (error) {
        // Local logout should still complete when the server session has expired.
      } finally {
        window.sessionStorage.removeItem('zunle-user')
        if (this.$route.path !== '/login') {
          this.$router.replace('/login')
        }
      }
    }
  }
}
</script>

<style scoped>
.layout {
  height: 100%;
  display: flex;
}

.sidebar {
  width: 230px;
  background: #27303d;
  color: #fff;
}

.brand {
  height: 78px;
  line-height: 78px;
  font-size: 30px;
  text-align: center;
  background: #fff;
  color: #333;
}

.main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.header {
  height: 78px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 28px;
}

.system-name {
  font-size: 28px;
  color: #333;
}

.back-icon {
  font-size: 28px;
  color: #6a7890;
  cursor: pointer;
}

.user-name {
  cursor: pointer;
  color: #6a7890;
  font-size: 24px;
}

.content {
  flex: 1;
  min-height: 0;
  padding: 28px;
  overflow: auto;
}

@media (max-width: 768px) {
  .layout {
    flex-direction: column;
    height: 100%;
  }

  .sidebar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 30;
    width: 100%;
    height: calc(62px + env(safe-area-inset-bottom));
    padding-bottom: env(safe-area-inset-bottom);
    box-shadow: 0 -2px 12px rgba(39, 48, 61, 0.18);
  }

  .brand {
    display: none;
  }

  .sidebar .el-menu {
    display: flex;
    width: 100%;
    height: 62px;
    border-right: 0;
  }

  .sidebar .el-menu-item {
    flex: 1;
    min-width: 0;
    height: 62px;
    line-height: 1.2;
    padding: 0 !important;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 12px;
  }

  .sidebar .el-menu-item i {
    margin-right: 0;
    margin-bottom: 4px;
    font-size: 21px;
  }

  .sidebar .el-menu-item span {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .main {
    width: 100%;
    height: 100%;
  }

  .header {
    height: 56px;
    flex-shrink: 0;
    padding: 0 12px;
    box-shadow: 0 1px 8px rgba(38, 51, 77, 0.08);
  }

  .header-left {
    gap: 12px;
    min-width: 0;
  }

  .system-name {
    font-size: 18px;
    white-space: nowrap;
  }

  .back-icon {
    font-size: 22px;
  }

  .user-name {
    display: inline-flex;
    align-items: center;
    max-width: 118px;
    color: #6a7890;
    font-size: 14px;
  }

  .user-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .content {
    padding: 14px 12px calc(76px + env(safe-area-inset-bottom));
  }
}
</style>
