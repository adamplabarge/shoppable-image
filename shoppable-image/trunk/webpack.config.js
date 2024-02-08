const path = require('path')
const defaults = require('@wordpress/scripts/config/webpack.config')
const { getWebpackEntryPoints } = require('@wordpress/scripts/utils/config')

module.exports = {
  ...defaults,
  entry: {
    ...getWebpackEntryPoints(),
    admin: "./src/admin/index.js",
  },
  output: {
    filename: '[name].js',
    path: path.resolve( process.cwd(), 'build' ),
  },  
  module: {
    ...defaults.module,
    rules: [
      ...defaults.module.rules,
      {
        test: /\.tsx?$/,
        use: [
          {
            loader: 'ts-loader',
            options: {
              configFile: 'tsconfig.json',
              transpileOnly: true,
            }
          }
        ]        
      }
    ]
  },
  resolve: {
    extensions: [ '.ts', '.tsx', ...(defaults.resolve ? defaults.resolve.extensions || ['.js', '.jsx'] : [])],
    alias: {
      ...(defaults.resolve.alias && defaults.resolve.alias),
      components: path.resolve(__dirname, 'src/components/'),
      common: path.resolve(__dirname, 'src/common/'),
      hooks: path.resolve(__dirname, 'src/hooks')
    }
  }
}