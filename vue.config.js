module.exports = {
  devServer: {
    port: 8088,
    proxy: {
      '/api': {
        target: 'http://localhost:8090',
        changeOrigin: true
      }
    }
  }
}
