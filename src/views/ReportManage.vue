<template>
  <div class="page-with-actions">
    <div class="page-title">表单查看</div>
    <div class="zunle-card filter-card">
      <el-form inline>
        <el-form-item label="开始时间：">
          <el-date-picker v-model="query.startDate" value-format="yyyy-MM-dd" type="date" />
        </el-form-item>
        <el-form-item label="结束时间：">
          <el-date-picker v-model="query.endDate" value-format="yyyy-MM-dd" type="date" />
        </el-form-item>
        <el-form-item label="区域：">
          <el-select v-model="regionSelectValue" clearable @change="handleRegionChange">
            <el-option v-for="item in regionOptions" :key="item.value" :value="item.value" :label="item.label" />
          </el-select>
        </el-form-item>
        <el-form-item label="门店：">
          <el-select v-model="query.storeId" clearable>
            <el-option v-for="item in stores" :key="item.value" :value="item.value" :label="item.label" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadData">查询</el-button>
          <el-button @click="doExport">导出</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div v-for="section in data.sections" :key="section.reportType" class="zunle-section">
      <div class="zunle-section__title">{{ section.title }}</div>
      <el-table class="desktop-table" :data="section.items" border>
        <el-table-column prop="productName" label="商品名称" />
        <el-table-column prop="productSpec" label="规格" />
        <el-table-column prop="quantity" label="数量" />
      </el-table>
      <div class="mobile-list">
        <div v-if="!section.items || section.items.length === 0" class="mobile-empty">暂无数据</div>
        <div v-for="item in section.items" :key="`${section.reportType}-${item.productId}`" class="mobile-record">
          <div class="mobile-record__title">{{ item.productName }}</div>
          <div class="mobile-record__sub">{{ item.productSpec }}</div>
          <div class="mobile-record__row">
            <span class="mobile-record__label">数量</span>
            <span class="mobile-record__value">{{ item.quantity }}</span>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import { exportReport, getManageReport, getRegions, getStores } from '../api/zunle'

const ALL_REGION_VALUE = '__ALL__'
const ALL_REGION_OPTION = { value: ALL_REGION_VALUE, label: '全选' }

export default {
  name: 'ReportManage',
  data() {
    return {
      user: JSON.parse(window.sessionStorage.getItem('zunle-user') || '{}'),
      query: {
        startDate: '',
        endDate: '',
        regionId: '',
        storeId: ''
      },
      regionSelectValue: '',
      regions: [],
      stores: [],
      data: {
        sections: []
      }
    }
  },
  computed: {
    isMainAdmin() {
      return this.user.roleCode === 'MAIN_ADMIN'
    },
    regionOptions() {
      return this.isMainAdmin ? [ALL_REGION_OPTION, ...this.regions] : this.regions
    }
  },
  mounted() {
    const today = new Date()
    const current = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    this.query.startDate = current
    this.query.endDate = current
    this.loadRegions()
    this.loadData()
  },
  methods: {
    async loadRegions() {
      const res = await getRegions()
      this.regions = res.data || []
      if (this.isMainAdmin) {
        this.regionSelectValue = ALL_REGION_VALUE
        this.query.regionId = ''
        this.loadStores()
      } else if (this.regions.length === 1) {
        this.regionSelectValue = this.regions[0].value
        this.query.regionId = this.regions[0].value
        this.loadStores()
      }
    },
    async handleRegionChange(value) {
      const nextValue = value || (this.isMainAdmin ? ALL_REGION_VALUE : '')
      this.regionSelectValue = nextValue
      this.query.regionId = nextValue === ALL_REGION_VALUE ? '' : nextValue
      this.query.storeId = ''
      await this.loadStores()
    },
    async loadStores() {
      const res = await getStores(this.query.regionId)
      this.stores = res.data || []
    },
    async loadData() {
      const res = await getManageReport(this.query)
      this.data = res.data || { sections: [] }
    },
    doExport() {
      exportReport(this.query)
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
</style>
