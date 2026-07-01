<template>
  <div class="page-with-actions">
    <div class="page-title">我的表单</div>
    <div class="zunle-card filter-card">
      <el-form inline>
        <el-form-item label="开始时间：">
          <el-date-picker v-model="query.startDate" value-format="yyyy-MM-dd" type="date" />
        </el-form-item>
        <el-form-item label="结束时间：">
          <el-date-picker v-model="query.endDate" value-format="yyyy-MM-dd" type="date" />
        </el-form-item>
        <el-form-item class="filter-actions">
          <div class="filter-actions__buttons">
            <el-button type="primary" @click="loadData">查询</el-button>
            <el-button @click="$router.back()">返回</el-button>
            <el-button type="primary" @click="doExport">导出</el-button>
            <el-button type="primary" @click="openShare">分享</el-button>
          </div>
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

    <el-dialog title="分享内容" :visible.sync="shareVisible" width="720px" custom-class="share-dialog">
      <el-input type="textarea" :rows="10" v-model="shareText" readonly />
      <span slot="footer">
        <el-button type="primary" @click="copyShareText">复制</el-button>
        <el-button @click="shareVisible = false">关闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { exportReport, getMyReport, getShareText } from '../api/zunle'

export default {
  name: 'MyReport',
  data() {
    const today = new Date()
    const current = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    return {
      query: {
        startDate: current,
        endDate: current
      },
      data: {
        sections: []
      },
      shareVisible: false,
      shareText: ''
    }
  },
  mounted() {
    this.loadData()
  },
  methods: {
    async loadData() {
      const res = await getMyReport(this.query)
      this.data = res.data || { sections: [] }
    },
    doExport() {
      exportReport(this.query)
    },
    async openShare() {
      if (this.query.startDate !== this.query.endDate) {
        this.$message.warning('分享仅支持单天')
        return
      }
      const res = await getShareText(this.query.startDate)
      this.shareText = res.data
      this.shareVisible = true
    },
    async copyShareText() {
      if (!this.shareText) {
        this.$message.warning('暂无可复制内容')
        return
      }
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(this.shareText)
        } else {
          this.copyByTextarea(this.shareText)
        }
        this.$message.success('复制成功')
      } catch (error) {
        try {
          this.copyByTextarea(this.shareText)
          this.$message.success('复制成功')
        } catch (fallbackError) {
          this.$message.error('复制失败，请手动复制')
        }
      }
    },
    copyByTextarea(text) {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.setAttribute('readonly', 'readonly')
      textarea.style.position = 'fixed'
      textarea.style.left = '-9999px'
      textarea.style.top = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      const copied = document.execCommand('copy')
      document.body.removeChild(textarea)
      if (!copied) {
        throw new Error('copy failed')
      }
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

.filter-actions__buttons {
  display: inline-flex;
  gap: 10px;
  white-space: nowrap;
}

.filter-actions__buttons .el-button + .el-button {
  margin-left: 0;
}

@media (max-width: 768px) {
  .filter-actions__buttons {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    width: 100%;
    white-space: normal;
  }
}
</style>
