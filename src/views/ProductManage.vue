<template>
  <div>
    <div class="page-title">商品规格管理</div>
    <div class="zunle-card filter-card">
      <el-form inline>
        <el-form-item label="商品名称：">
          <el-input v-model="query.productName" clearable />
        </el-form-item>
        <el-form-item label="规格：">
          <el-input v-model="query.productSpec" clearable />
        </el-form-item>
        <el-form-item label="状态：">
          <el-select v-model="query.enabled" clearable>
            <el-option label="启用" :value="1" />
            <el-option label="停用" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadData">查询</el-button>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
        <el-form-item class="float-right">
          <el-button type="primary" @click="openCreate">新增商品</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="zunle-card table-card">
      <el-table class="desktop-table" :data="tableData" border>
        <el-table-column prop="productName" label="商品名称" min-width="180" />
        <el-table-column prop="productSpec" label="规格" min-width="120" />
        <el-table-column prop="saleUnit" label="销量/库存单位" width="130" />
        <el-table-column prop="sampleUnit" label="试吃单位" width="100" />
        <el-table-column prop="sort" label="排序" width="80" />
        <el-table-column label="状态" width="90">
          <template slot-scope="{ row }">
            <el-tag :type="row.enabled === 1 ? 'success' : 'info'">{{ row.enabled === 1 ? '启用' : '停用' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="250">
          <template slot-scope="{ row }">
            <el-button size="mini" @click="openEdit(row)">编辑</el-button>
            <el-button :type="row.enabled === 1 ? 'warning' : 'success'" size="mini" @click="toggleEnabled(row)">
              {{ row.enabled === 1 ? '停用' : '启用' }}
            </el-button>
            <el-button type="danger" size="mini" @click="remove(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="mobile-list product-list">
        <div v-if="!tableData || tableData.length === 0" class="mobile-empty">暂无商品</div>
        <div v-for="row in tableData" :key="row.id" class="mobile-record">
          <div class="mobile-record__title">{{ row.productName }}</div>
          <div class="mobile-record__sub">{{ row.productSpec }}</div>
          <div class="mobile-record__row">
            <span class="mobile-record__label">状态</span>
            <span class="mobile-record__value">{{ row.enabled === 1 ? '启用' : '停用' }}</span>
          </div>
          <div class="mobile-record__row">
            <span class="mobile-record__label">单位</span>
            <span class="mobile-record__value">销量/库存 {{ row.saleUnit }}，试吃 {{ row.sampleUnit }}</span>
          </div>
          <div class="mobile-record__row">
            <span class="mobile-record__label">排序</span>
            <span class="mobile-record__value">{{ row.sort }}</span>
          </div>
          <div class="mobile-record__actions">
            <el-button size="mini" @click="openEdit(row)">编辑</el-button>
            <el-button :type="row.enabled === 1 ? 'warning' : 'success'" size="mini" @click="toggleEnabled(row)">
              {{ row.enabled === 1 ? '停用' : '启用' }}
            </el-button>
            <el-button type="danger" size="mini" @click="remove(row)">删除</el-button>
          </div>
        </div>
      </div>
    </div>

    <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="640px" custom-class="product-dialog">
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="商品名称：" prop="productName">
          <el-input v-model="form.productName" />
        </el-form-item>
        <el-form-item label="规格：" prop="productSpec">
          <el-input v-model="form.productSpec" />
        </el-form-item>
        <el-form-item label="销量/库存单位：" prop="saleUnit">
          <el-input v-model="form.saleUnit" />
        </el-form-item>
        <el-form-item label="试吃单位：" prop="sampleUnit">
          <el-input v-model="form.sampleUnit" />
        </el-form-item>
        <el-form-item label="排序：" prop="sort">
          <el-input-number v-model="form.sort" :min="0" :step="1" controls-position="right" />
        </el-form-item>
        <el-form-item label="状态：" prop="enabled">
          <el-radio-group v-model="form.enabled">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">停用</el-radio>
          </el-radio-group>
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
import { createProduct, deleteProduct, getProductList, updateProduct, updateProductEnabled } from '../api/zunle'

const emptyForm = () => ({
  id: '',
  productName: '',
  productSpec: '',
  saleUnit: '盒',
  sampleUnit: '袋',
  sort: 0,
  enabled: 1
})

export default {
  name: 'ProductManage',
  data() {
    return {
      query: {
        productName: '',
        productSpec: '',
        enabled: ''
      },
      tableData: [],
      dialogVisible: false,
      form: emptyForm(),
      rules: {
        productName: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
        productSpec: [{ required: true, message: '请输入规格', trigger: 'blur' }],
        saleUnit: [{ required: true, message: '请输入销量/库存单位', trigger: 'blur' }],
        sampleUnit: [{ required: true, message: '请输入试吃单位', trigger: 'blur' }],
        sort: [{ required: true, message: '请输入排序', trigger: 'change' }],
        enabled: [{ required: true, message: '请选择状态', trigger: 'change' }]
      }
    }
  },
  computed: {
    dialogTitle() {
      return this.form.id ? '编辑商品' : '新增商品'
    }
  },
  mounted() {
    this.loadData()
  },
  methods: {
    async loadData() {
      const params = {
        productName: this.query.productName,
        productSpec: this.query.productSpec
      }
      if (this.query.enabled !== '') {
        params.enabled = this.query.enabled
      }
      const res = await getProductList(params)
      this.tableData = res.data || []
    },
    resetQuery() {
      this.query = {
        productName: '',
        productSpec: '',
        enabled: ''
      }
      this.loadData()
    },
    openCreate() {
      this.form = emptyForm()
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs.form && this.$refs.form.clearValidate()
      })
    },
    openEdit(row) {
      this.form = { ...row }
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs.form && this.$refs.form.clearValidate()
      })
    },
    async submit() {
      await this.$refs.form.validate()
      const payload = {
        productName: this.form.productName,
        productSpec: this.form.productSpec,
        saleUnit: this.form.saleUnit,
        sampleUnit: this.form.sampleUnit,
        sort: this.form.sort,
        enabled: this.form.enabled
      }
      if (this.form.id) {
        await updateProduct(this.form.id, payload)
        this.$message.success('修改成功')
      } else {
        await createProduct(payload)
        this.$message.success('新增成功')
      }
      this.dialogVisible = false
      this.loadData()
    },
    async toggleEnabled(row) {
      const nextEnabled = row.enabled === 1 ? 0 : 1
      const action = nextEnabled === 1 ? '启用' : '停用'
      await this.$confirm(`确认${action}商品 ${row.productName} ${row.productSpec} 吗？`, '提示', { type: 'warning' })
      await updateProductEnabled(row.id, nextEnabled)
      this.$message.success(`${action}成功`)
      this.loadData()
    },
    async remove(row) {
      await this.$confirm(`删除商品 ${row.productName} ${row.productSpec} 后，商品主数据将被物理删除；历史表单仍展示已保存的快照信息。确认删除吗？`, '删除提示', { type: 'warning' })
      await deleteProduct(row.id)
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

.product-dialog .el-input,
.product-dialog .el-input-number {
  width: 100%;
}

@media (max-width: 768px) {
  .table-card {
    margin-top: 14px;
    padding: 10px;
  }

  .product-list {
    background: #f7f9fc;
  }

  .float-right {
    float: none;
  }

  .float-right .el-button {
    width: 100%;
  }

  .mobile-record__actions {
    flex-wrap: wrap;
    gap: 8px;
  }
}
</style>
