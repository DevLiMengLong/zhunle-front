import http from './http'

const SALT = 'ZUNLE@2026'

function encodePassword(password) {
  return window.btoa(`${SALT}:${password}`)
}

export function login(data) {
  return http.post('/zunle/auth/login', {
    account: data.account,
    saltedPassword: encodePassword(data.password)
  })
}

export function currentUser() {
  return http.get('/zunle/auth/current-user')
}

export function logout() {
  return http.post('/zunle/auth/logout')
}

export function getRegions() {
  return http.get('/zunle/base/regions')
}

export function getStores(regionId) {
  return http.get('/zunle/base/stores', { params: { regionId } })
}

export function getProducts() {
  return http.get('/zunle/base/products')
}

export function getAccounts(params) {
  return http.get('/zunle/accounts', { params })
}

export function createAccount(data) {
  return http.post('/zunle/accounts', {
    ...data,
    saltedPassword: encodePassword(data.password)
  })
}

export function deleteAccount(id) {
  return http.delete(`/zunle/accounts/${id}`)
}

export function getProductList(params) {
  return http.get('/zunle/products', { params })
}

export function createProduct(data) {
  return http.post('/zunle/products', data)
}

export function updateProduct(id, data) {
  return http.put(`/zunle/products/${id}`, data)
}

export function updateProductEnabled(id, enabled) {
  return http.put(`/zunle/products/${id}/enabled`, null, { params: { enabled } })
}

export function deleteProduct(id) {
  return http.delete(`/zunle/products/${id}`)
}

export function getDailyReport(reportDate) {
  return http.get('/zunle/reports/daily', { params: { reportDate } })
}

export function saveReport(data) {
  return http.post('/zunle/reports/save', data)
}

export function getMyReport(params) {
  return http.get('/zunle/reports/my', { params })
}

export function getManageReport(params) {
  return http.get('/zunle/reports/manage', { params })
}

export function getShareText(reportDate) {
  return http.get('/zunle/reports/share-text', { params: { reportDate } })
}

export function exportReport(params) {
  const query = new URLSearchParams(params).toString()
  window.open(`/api/ems-demo/zunle/export/report?${query}`, '_blank')
}
