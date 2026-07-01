import Vue from 'vue'
import Router from 'vue-router'
import Login from '../views/Login.vue'
import MainLayout from '../layout/MainLayout.vue'
import ReportFill from '../views/ReportFill.vue'
import MyReport from '../views/MyReport.vue'
import ReportManage from '../views/ReportManage.vue'
import AccountManage from '../views/AccountManage.vue'
import ProductManage from '../views/ProductManage.vue'

Vue.use(Router)

const router = new Router({
  routes: [
    {
      path: '/login',
      component: Login
    },
    {
      path: '/',
      component: MainLayout,
      redirect: '/fill',
      children: [
        { path: 'fill', component: ReportFill, meta: { roles: ['PROMOTER'] } },
        { path: 'my-report', component: MyReport, meta: { roles: ['PROMOTER'] } },
        { path: 'manage', component: ReportManage, meta: { roles: ['MAIN_ADMIN', 'REGION_ADMIN'] } },
        { path: 'accounts', component: AccountManage, meta: { roles: ['MAIN_ADMIN'] } },
        { path: 'products', component: ProductManage, meta: { roles: ['MAIN_ADMIN'] } }
      ]
    }
  ]
})

router.beforeEach((to, from, next) => {
  if (to.path === '/login') {
    next()
    return
  }
  const user = JSON.parse(window.sessionStorage.getItem('zunle-user') || 'null')
  if (!user) {
    next('/login')
    return
  }
  const allowRoles = to.meta.roles || []
  if (allowRoles.length && !allowRoles.includes(user.roleCode)) {
    if (user.roleCode === 'PROMOTER') {
      next('/fill')
    } else if (user.roleCode === 'MAIN_ADMIN') {
      next('/accounts')
    } else {
      next('/manage')
    }
    return
  }
  next()
})

export default router
