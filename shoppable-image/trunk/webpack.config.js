const defaultConfigs = require('@wordpress/scripts/config/webpack.config')

const { getWebpackEntryPoints } = require('@wordpress/scripts/utils/config')

module.exports = {
  ...defaultConfigs,
  entry: {
    ...getWebpackEntryPoints(),
    admin: "./src/admin/index.js"
  }
}