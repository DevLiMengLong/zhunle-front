<template>
  <div>
    <div class="page-title">账号管理</div>
    <div class="zunle-card filter-card">
      <el-form inline>
        <el-form-item label="区域选择：">
          <el-select v-model="query.regionId" clearable @change="loadStores">
            <el-option v-for="item in regions" :key="item.value" :value="item.value" :label="item.label" />
          </el-select>
        </el-form-item>
        <el-form-item label="门店选择：">
          <el-select v-model="query.storeId" clearable>
            <el-option v-for="item in stores" :key="item.value" :value="item.value" :label="item.label" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadData">查询</el-button>
        </el-form-item>
        <el-form-item class="float-right">
          <el-button type="primary" @click="dialogVisible = true">新增账号</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="zunle-card table-card">
      <el-table class="desktop-table" :data="tableData" border>
        <el-table-column prop="account" label="账号" />
        <el-table-column prop="userName" label="姓名" />
        <el-table-column prop="roleName" label="角色" />
        <el-table-column prop="regionName" label="区域" />
        <el-table-column prop="storeName" label="门店" />
        <el-table-column label="操作" width="120">
          <template slot-scope="{ row }">
            <el-button type="danger" size="mini" @click="remove(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="mobile-list account-list">
        <div v-if="!tableData || tableData.length === 0" class="mobile-empty">暂无账号</div>
        <div v-for="row in tableData" :key="row.id || row.account" class="mobile-record">
          <div class="mobile-record__title">{{ row.userName }}</div>
          <div class="mobile-record__sub">{{ row.account }}</div>
          <div class="mobile-record__row">
            <span class="mobile-record__label">角色</span>
            <span class="mobile-record__value">{{ row.roleName }}</span>
          </div>
          <div class="mobile-record__row">
            <span class="mobile-record__label">区域</span>
            <span class="mobile-record__value">{{ row.regionName }}</span>
          </div>
          <div class="mobile-record__row">
            <span class="mobile-record__label">门店</span>
            <span class="mobile-record__value">{{ row.storeName }}</span>
          </div>
          <div class="mobile-record__actions">
            <el-button type="danger" size="mini" @click="remove(row)">删除</el-button>
          </div>
        </div>
      </div>
    </div>

    <el-dialog title="添加用户" :visible.sync="dialogVisible" width="640px" custom-class="account-dialog">
      <el-form :model="form" label-width="90px">
        <el-form-item label="姓名：">
          <el-input v-model="form.userName" />
        </el-form-item>
        <el-form-item label="账号：">
          <el-input v-model="form.account" />
        </el-form-item>
        <el-form-item label="密码：">
          <el-input v-model="form.password" show-password />
        </el-form-item>
        <el-form-item label="区域：">
          <el-select v-model="form.regionId" @change="loadFormStores">
            <el-option v-for="item in regions" :key="item.value" :value="item.value" :label="item.label" />
          </el-select>
        </el-form-item>
        <el-form-item label="门店：">
          <el-select v-model="form.storeId">
            <el-option v-for="item in formStores" :key="item.value" :value="item.value" :label="item.label" />
          </el-select>
        </el-form-item>
        <el-form-item label="角色：">
          <el-select v-model="form.roleCode">
            <el-option label="主账号" value="MAIN_ADMIN" />
            <el-option label="区域管理员" value="REGION_ADMIN" />
            <el-option label="促销员" value="PROMOTER" />
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer">
        <el-button @click="dialogVisible = false">关闭</el-button>
        <el-button type="primary" @click="submit">确认</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { createAccount, deleteAccount, getAccounts, getRegions, getStores } from '../api/zunle'

export default {
  name: 'AccountManage',
  data() {
    return {
      query: {
        regionId: '',
        storeId: ''
      },
      tableData: [],
      regions: [],
      stores: [],
      formStores: [],
      dialogVisible: false,
      form: {
        userName: '',
        account: '',
        password: '',
        regionId: '',
        storeId: '',
        roleCode: 'PROMOTER'
      }
    }
  },
  mounted() {
    this.loadRegions()
    this.loadData()
  },
  methods: {
    async loadRegions() {
      const res = await getRegions()
      this.regions = res.data || []
    },
    async loadStores() {
      const res = await getStores(this.query.regionId)
      this.stores = res.data || []
    },
    async loadFormStores() {
      const res = await getStores(this.form.regionId)
      this.formStores = res.data || []
    },
    async loadData() {
      const res = await getAccounts(this.query)
      this.tableData = res.data || []
    },
    async submit() {
      await createAccount(this.form)
      this.$message.success('新增成功')
      this.dialogVisible = false
      this.form = {
        userName: '',
        account: '',
        password: '',
        regionId: '',
        storeId: '',
        roleCode: 'PROMOTER'
      }
      this.loadData()
    },
    async remove(row) {
      await this.$confirm(`确认删除账号 ${row.account} 吗？`, '提示', { type: 'warning' })
      await deleteAccount(row.id)
      this.$message.success('删除成功')
      this.loadData()
    }
  }
}
</script>

<style scoped>
.page-title {
  font-size: 30px;
  color: #556476;
  margin-bottom: 18px;
}

.filter-card {
  padding: 20px 24px 4px;
}

.table-card {
  margin-top: 20px;
  padding: 20px;
}

.float-right {
  float: right;
}

@media (max-width: 768px) {
  .table-card {
    margin-top: 14px;
    padding: 10px;
  }

  .account-list {
    background: #f7f9fc;
  }

  .float-right {
    float: none;
  }

  .float-right .el-button {
    width: 100%;
  }
}
</style>
