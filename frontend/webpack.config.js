const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
const path = require('path');
const webpack = require('webpack');

module.exports = {
  mode: 'development', // Make sure you are in development mode
  entry: './src/index.js', // Entry point to your app
  output: {
    path: path.resolve(__dirname, 'dist'), // Output directory
    filename: 'bundle.js', // Output bundle name
  },
  devtool: 'source-map', // Enable source maps for easier debugging
  resolve: {
    extensions: ['.js', '.jsx'], // Resolve these file extensions
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/, // Babel to transpile JS and JSX files
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'],
            plugins: [
              'react-refresh/babel', // Enable React Fast Refresh
            ],
          },
        },
      },
      {
        test: /\.css$/, // Rule to process CSS files
        use: ['style-loader', 'css-loader'], // Inject styles into JS and handle CSS imports
      },
    ],
  },
  devServer: {
    static: {
      directory: path.join(__dirname, 'public'), // Change contentBase to static
    },
    compress: true,
    port: 3000, // Port for your dev server
    hot: true, // Enable Hot Module Replacement
    open: true, // Automatically open the browser
  },
  plugins: [
    new webpack.HotModuleReplacementPlugin(), // Regular HMR plugin
    new ReactRefreshWebpackPlugin(), // React Fast Refresh plugin
  ],
};
