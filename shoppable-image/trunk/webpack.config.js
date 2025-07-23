const path = require('path');
const defaults = require('@wordpress/scripts/config/webpack.config');
const { getWebpackEntryPoints } = require('@wordpress/scripts/utils/config');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const fs = require('fs');

function getBlockEntries() {
  const srcDir = path.resolve(process.cwd(), 'src');
  const entries = {};

  fs.readdirSync(srcDir, { withFileTypes: true }).forEach((dirent) => {
    if (dirent.isDirectory()) {
      const folder = dirent.name;
      const blockPathTsx = path.join(srcDir, folder, 'index.tsx');
      const blockPathTs = path.join(srcDir, folder, 'index.ts');
      const blockPathJs = path.join(srcDir, folder, 'index.js');
      const scriptJs = path.join(srcDir, folder, 'script.js');

      if (fs.existsSync(blockPathTsx)) {
        entries[`${folder}/index`] = blockPathTsx;
      } else if (fs.existsSync(blockPathTs)) {
        entries[`${folder}/index`] = blockPathTs;
      } else if (fs.existsSync(blockPathJs)) {
        entries[`${folder}/index`] = blockPathJs;
      }

      // Add script.js as separate entry if it exists
      if (fs.existsSync(scriptJs)) {
        entries[`${folder}/script`] = scriptJs;
      }
    }
  });

  return entries;
}


module.exports = {
  ...defaults,
  entry: {
    ...getWebpackEntryPoints(), // keep any entries detected by default
    ...getBlockEntries(),       // add all blocks in src/* folders
    admin: './src/admin/index.js', // your existing admin entry
  },
  output: {
    filename: '[name].js',
    path: path.resolve(process.cwd(), 'build'),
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
            },
          },
        ],
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: [
      '.ts',
      '.tsx',
      ...(defaults.resolve ? defaults.resolve.extensions || ['.js', '.jsx'] : []),
    ],
    alias: {
      ...(defaults.resolve.alias || {}),
      components: path.resolve(__dirname, 'src/components/'),
      common: path.resolve(__dirname, 'src/common/'),
      hooks: path.resolve(__dirname, 'src/hooks/'),
    },
  },
  plugins: [
    ...(defaults.plugins || []),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: 'src/**/block.json',
          to({ context, absoluteFilename }) {
            const match = absoluteFilename.match(/src\/(.*?)\/block\.json$/);
            if (match) {
              return `build/${match[1]}/block.json`;
            }
            // fallback
            return 'build/block.json';
          },
        },
      ],
    }),
  ],
};
