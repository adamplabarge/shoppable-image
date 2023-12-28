const defaultConfigs = require('@wordpress/scripts/config/webpack.config')
const path = require('path')

const { getWebpackEntryPoints } = require('@wordpress/scripts/utils/config')

module.exports = {
  ...defaultConfigs,
  entry: {
    ...getWebpackEntryPoints(),
    admin: "./src/admin/index.js"
  },
  resolve: {
    ...defaultConfigs.resolve,
    alias: {
      ...defaultConfigs.resolve.alias,
      components: path.resolve(__dirname, 'src/components/')
    }
  }
}