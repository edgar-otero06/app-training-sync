import path from 'node:path'
import { ModuleFederationPluginOptions } from '@rspack/core'
import { defineConfig, loadEnv } from '@rsbuild/core'
import { pluginSass } from '@rsbuild/plugin-sass'
import { pluginVue } from '@rsbuild/plugin-vue'
import { prefixEnvironment, proyect_name, proyect_port } from './config'
import { name } from './package.json'
import { sentryWebpackPlugin } from '@sentry/webpack-plugin'
import TablerIconsResolverPlugin from './src/plugins/tabler-icons-resolver'

const isProduction = process.env.VUE_APP_ENVIROMENT === 'production'
const isRSDoctorEnabled = process.env.RSDOCTOR === 'true'
const publicPath = process.env.VUE_APP_DOMAIN
const { publicVars } = loadEnv({ prefixes: ['VUE_APP_'] })

const moduleFederationOptions: ModuleFederationPluginOptions = {
  name: proyect_name,
  filename: 'remoteEntry.js',
  remotes: {
    app_alegra_commons: `app_alegra_commons@https://${prefixEnvironment}alegra-commons.alegra.com/remoteEntry.js?v=[('0' + (new Date().getMonth()+1)).slice(-2)+('0'+new Date().getDate()).slice(-2)+new Date().getHours()]`,
  },
  exposes: {
    './microfront': './src/micro/mount',
  },
  shared: {
    'lodash-es': { singleton: true, requiredVersion: '4.17.21' },
    pinia: { singleton: true, requiredVersion: '2.0.14' },
    vue: { singleton: true, requiredVersion: '3.4.21' },
    'vue-router': { singleton: true, requiredVersion: '4.3.0' },
  },
  runtimePlugins: [path.resolve(__dirname, './src/plugins/evaluate-expression-plugin.ts')],
}

export default defineConfig({
  plugins: [
    pluginSass({
      rewriteUrls: false,
    }),
    pluginVue(),
  ],
  html: {
    title: name,
    template: 'public/index.html',
  },
  server: {
    host: 'dev.alegra.com',
    port: proyect_port,
  },
  output: {
    distPath: {
      js: 'template-assets/js',
      jsAsync: 'template-assets/js',
      css: 'template-assets/css',
      cssAsync: 'template-assets/css',
      image: 'template-assets/img',
      font: 'template-assets/fonts',
    },
  },
  source: {
    define: publicVars,
  },
  tools: {
    rspack: {
      output: {
        publicPath: publicPath ? publicPath : 'auto',
      },
      plugins: [
        new TablerIconsResolverPlugin(),
        sentryWebpackPlugin({
          org: process.env.VUE_APP_SENTRY_ORG,
          project: process.env.VUE_APP_SENTRY_PROJECT,
          authToken: process.env.VUE_APP_SENTRY_AUTH_TOKEN,
          moduleMetadata: ({ release }) => ({
            dsn: process.env.VUE_APP_SENTRY_DSN,
            environment: process.env.VUE_APP_ENVIROMENT?.toUpperCase() || 'TESTING',
            release,
          }),
          sourcemaps: {
            filesToDeleteAfterUpload: isProduction
              ? ['dist/**/*.js.map', 'dist/**/*.css.map']
              : undefined,
          },
        }),
      ],
      devtool: isRSDoctorEnabled ? undefined : 'source-map',
    },
  },
  moduleFederation: {
    options: moduleFederationOptions,
  },
})
