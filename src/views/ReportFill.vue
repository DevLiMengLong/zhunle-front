<template>
  <div class="page-with-actions">
    <div class="page-title">表单填写</div>
    <div class="zunle-card filter-card">
      <el-form inline>
        <el-form-item label="表单日期选择：">
          <el-date-picker
            v-model="reportDate"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择日期"
            @change="loadDaily"
          />
        </el-form-item>
        <el-form-item class="top-form-actions">
          <el-button @click="$router.back()">返回</el-button>
          <el-button type="primary" :disabled="editable === false" @click="submit">保存</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div v-for="section in sections" :key="section.reportType" class="zunle-section">
      <div class="zunle-section__title">{{ section.title }}表单</div>
      <el-table class="desktop-table" :data="section.items" border>
        <el-table-column prop="productName" label="商品名称" />
        <el-table-column prop="productSpec" label="规格" />
        <el-table-column label="数量" width="260">
          <template slot-scope="{ row }">
            <el-input-number
              v-model="row.quantity"
              :min="0"
              :disabled="editable === false"
              controls-position="right"
            />
          </template>
        </el-table-column>
      </el-table>
      <div class="mobile-list">
        <div v-if="!section.items || section.items.length === 0" class="mobile-empty">暂无商品</div>
        <div v-for="item in section.items" :key="`${section.reportType}-${item.productId}`" class="mobile-record">
          <div class="mobile-record__title">{{ item.productName }}</div>
          <div class="mobile-record__sub">{{ item.productSpec }}</div>
          <div class="mobile-record__row">
            <span class="mobile-record__label">数量</span>
            <el-input-number
              v-model="item.quantity"
              :min="0"
              :disabled="editable === false"
              controls-position="right"
            />
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import { getDailyReport, saveReport } from '../api/zunle'

export default {
  name: 'ReportFill',
  data() {
    const today = new Date()
    const reportDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    return {
      reportDate,
      editable: true,
      sections: []
    }
  },
  mounted() {
    this.loadDaily()
  },
  methods: {
    async loadDaily() {
      const res = await getDailyReport(this.reportDate)
      this.sections = res.data.sections || []
      this.editable = res.data.editable !== false
    },
    async submit() {
      const items = []
      this.sections.forEach(section => {
        section.items.forEach(item => {
          items.push({
            productId: item.productId,
            reportType: section.reportType,
            quantity: item.quantity
          })
        })
      })
      await saveReport({
        reportDate: this.reportDate,
        items
      })
      this.$message.success('保存成功')
      this.loadDaily()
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

.top-form-actions {
  margin-left: 12px;
}
</style>
